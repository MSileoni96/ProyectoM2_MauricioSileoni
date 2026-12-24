const express = require("express");
const router = express.Router();
const comments = require("../routes/ejemplos/ejemplo.comments.js")
const { validarID, validaExistencia } = require("../utils/authors.utils.js");
const { validarTitulo, validarContenido, validarPublished } = require("../utils/posts.utils.js")

const posts = require("./ejemplos/ejemplo.post.js");
const authors = require("./ejemplos/ejemplo.authors.js");

let nextId = posts.length + 1;

// GET
router.get("/", (req, res) => {
  return res.status(200).json(posts);
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);

  const idValid = validarID(id);

  if (idValid.error) {
    return res.status(idValid.status).json({ error: idValid.error });
  };

  const post = validaExistencia(idValid, posts, "Post")

  if (post.error) {
    return res.status(post.status).json({ error: post.error });
  };

  return res.status(200).json(post);
})

// Valida ID y revisa que el autor exista. 
router.get("/authors/:authorID", (req, res) => {
  const id = Number(req.params.authorID);

  const idValid = validarID(id);

  if (idValid.error) {
    return res.status(idValid.status).json({ error: idValid.error });
  };

  const author = validaExistencia(idValid, authors, "Autor");

  if (author.error) {
    return res.status(author.status).json({ error: author.error });
  };

  const postsFilter = [];

  // Si autor existe recorre posts y guarda las coincidencias en un nuevo array.
  for (const idPost of posts) {

    if (idPost.author_id === idValid) {
      postsFilter.push(idPost);
    };
  };

  return res.status(200).json(postsFilter);
});

// Obtener los comentarios de cada post
router.get("/comments/:postID", (req, res) => {
  const id = Number(req.params.postID);

  const idValid = validarID(id);

  if (idValid.error) {
    return res.status(idValid.status).json({ error: idValid.error });
  };

  const post = validaExistencia(idValid, posts, "Post");

  if (post.error) {
    return res.status(post.status).json({ error: post.error });
  };

  const commentFilter = [];

  for (const idComment of comments) {
    if (idComment.post_id === idValid) {
      commentFilter.push(idComment);
    };
  };

  return res.status(200).json(commentFilter);
});

// POST
router.post("/", (req, res) => {
  const { title, content, author_id, published } = req.body || {};


  const id = Number(author_id);
  // Valida el id del autor
  const idValid = validarID(id);

  if (idValid.error) {
    return res.status(idValid.status).json({ error: idValid.error });
  };

  const author = validaExistencia(idValid, authors, "Autor");

  if (author.error) {
    return res.status(author.status).json({ error: author.error });
  };

  // Valida titulo
  const titleValid = validarTitulo(title);

  if (titleValid.error) {
    return res.status(titleValid.status).json({ error: titleValid.error });
  };

  const contentValid = validarContenido(content);

  if (contentValid.error) {
    return res.status(contentValid.status).json({ error: contentValid.error });
  };

  // Si hay parametro de published, lo valida
  let publishedValid;

  if (published !== undefined) {
    publishedValid = validarPublished(published)

    if (publishedValid.error) {
      return res.status(publishedValid.status).json({ error: publishedValid.error })
    };
  };

  const newPost = {
    id: nextId,
    title: titleValid,
    content: contentValid,
    author_id: idValid,
    published: publishedValid || false
  };

  // Rechaza la creacion si ya existe un post igual
  for (const post of posts) {
    if (
      newPost.title === post.title &&
      newPost.content === post.content &&
      newPost.author_id === post.author_id) {
      return res.status(409).json({ error: "Post ya creado" });
    }
  }

  nextId++;
  posts.push(newPost);
  return res.status(201).json(newPost);
});

// PUT
router.put("/:id", (req, res) => {
  const { title, content, author_id, published } = req.body || {};

  // Valida el id que se pasa como parametro
  const index = Number(req.params.id);

  const indexValid = validarID(index);

  if (indexValid.error) {
    return res.status(indexValid.status).json({ error: indexValid.error });
  };

  // Busca coincidencias dentro de posts
  
  const post = validaExistencia(indexValid, posts, "Post");

  if (post.error) {
    return res.status(post.status).json({ error: post.error });
  };
  
  // Valida el id del autor
  const id = Number(author_id);
  
  const idValid = validarID(id);
  
  if (idValid.error) {
    return res.status(idValid.status).json({ error: idValid.error });
  };

  const author = validaExistencia(idValid, authors, "Autor");

  if (author.error) {
    return res.status(author.status).json({ error: author.error });
  };

  // Valida titulo
  const titleValid = validarTitulo(title);
  
  if (titleValid.error) {
    return res.status(titleValid.status).json({ error: titleValid.error });
  };
  
  const contentValid = validarContenido(content);
  
  if (contentValid.error) {
    return res.status(contentValid.status).json({ error: contentValid.error });
  };
  
  // Si hay parametro de published, lo valida
  let publishedValid;
  
  if (published !== undefined) {
    publishedValid = validarPublished(published)

    if (publishedValid.error) {
      return res.status(publishedValid.status).json({ error: publishedValid.error })
    };
  };
  
  const postsIndex = posts.findIndex(b => b.id === indexValid);
  // Rechaza la modificación si ya existe un post igual a menos que sea el mismo post
  for (const post of posts) {
    if (
      post.id !== indexValid &&
      post.title === titleValid &&
      post.content === contentValid &&
      post.author_id === idValid
    ) {
      return res.status(409).json({ error: "Post ya creado" });
    };
  };
  
  posts[postsIndex] = {
    id: indexValid,
    title: titleValid,
    content: contentValid,
    author_id: idValid,
    published: publishedValid

  };

  return res.status(200).json("Post modificado correctamente");
})

// DELETE
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);

  const idValid = validarID(id);

  if (idValid.error) {
    return res.status(idValid.status).json({ error: idValid.error });
  }

  const post = validaExistencia(idValid, posts, "Post")

  if (post.error) {
    return res.status(post.status).json({ error: post.error });
  };
  
  const postIndex = posts.findIndex(b => b.id === idValid);
  posts.splice(postIndex, 1);

  return res.status(200).json("Post eliminado correctamente");
});

module.exports = router;