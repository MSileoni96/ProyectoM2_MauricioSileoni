const express = require("express");
const router = express.Router();
const { validarID } = require("../middlewares/global.validator.js")
const {
  getPosts,
  getPostsById,
  getPostById,
  getPostsOfAuthor,
  createPost,
  postExist,
  updatePost,
  postUpdateExist,
  deletePost
} = require("../service/posts.service.js")
const { getAuthorById } = require("../service/authors.service.js")
const { getCommentsOfPosts } = require("../service/comments.service.js")
const { postValid, postUpdateValid } = require("../middlewares/posts.validator.js")

// GET
router.get('/', async (req, res) => {
  const allPosts = await getPosts();
  res.status(200).json(allPosts);
});

router.get("/:id", validarID, async (req, res) => {
  const id = Number(req.params.id);

  const post = await getPostsById(id);

  if (!post) {
    return res.status(404).json({ error: "Post no encontrado" });
  };

  return res.status(200).json(post);
})

// Trae todos los posts de un author especifico
router.get("/authors/:id", validarID, async (req, res) => {
  const id = Number(req.params.id);

  const author = await getAuthorById(id);

  if (!author) {
    return res.status(404).json({ error: "Autor no encontrado" });
  }

  const posts = await getPostsOfAuthor(id);

  return res.status(200).json(posts);
});

// Obtener los comentarios de cada post
router.get("/comments/:id", validarID, async (req, res) => {
  const id = Number(req.params.id);

  const post = await getPostsById(id);

  if (!post) {
    return res.status(404).json({ error: "Post no encontrado" });
  }

  const commentsOfPosts = await getCommentsOfPosts(id);

  return res.status(200).json(commentsOfPosts);
});

// POST
router.post("/", postValid, async (req, res) => {
  const { title, content, author_id, published } = req.body;

  const post = await postExist(title, content, author_id);

  if (post) {
    return res.status(409).json({ error: "Post ya creado" });
  }

  const postCreated = await createPost(title, content, author_id, published)
  return res.status(201).json(postCreated);
});

// PUT
router.put("/:id", validarID, postUpdateValid, async (req, res) => {
  const id = Number(req.params.id);
  const { title, content, published } = req.body;

  // Obtiene el post espeficico, publicado o no.
  const originalPost = await getPostById(id);

  if (!originalPost) {
    return res.status(404).json({ error: "Post no encontrado" });
  }

  const post = await postUpdateExist(title, content, originalPost.author_id, id)
  if (post) {
    return res.status(409).json({ error: "Post ya creado" });
  }

  // Permite modificar el estado de la publicacion. Si no se pasa queda igual
  const publishedFinal = published ?? originalPost.published;

  const postModificated = await updatePost(title, content, publishedFinal, id)

  return res.status(200).json(postModificated);
})

// DELETE
router.delete("/:id", validarID, async (req, res) => {
  const id = Number(req.params.id);

  const deletedPost = await deletePost(id);

  if (deletedPost === 0) {
    return res.status(404).json({ error: "Post no encontrado" });
  }

  return res.status(200).json("Post eliminado correctamente");
});

module.exports = router;