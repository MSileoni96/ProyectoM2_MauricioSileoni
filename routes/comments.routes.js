const express = require("express");
const router = express.Router();
const { validarID, validaExistencia } = require("../utils/authors.utils.js")
const { validarContenido } = require("../utils/posts.utils.js")

const comments = require("./ejemplos/ejemplo.comments.js");
const authors = require("./ejemplos/ejemplo.authors.js");
const posts = require("../routes/ejemplos/ejemplo.post.js")

let nextId = comments.length + 1;

// GET
router.get("/", (req, res) => {
  return res.status(200).json(comments);
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);

  const idValid = validarID(id);

  if (idValid.error) {
    return res.status(idValid.status).json({ error: idValid.error});
  };
  
  const comment = validaExistencia(idValid, comments, "Comentario")

  if (comment.error) {
    return res.status(comment.status).json({ error: comment.error });
  };


  return res.status(200).json(comment);

})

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

  const commentFilter = [];

  for (const idComment of comments) {

    if (idComment.author_id === idValid) {
      commentFilter.push(idComment);
    };
  };

  return res.status(200).json(commentFilter);
});

//POST
router.post("/", (req, res) => {
  const { content, author_id, post_id} = req.body || {};
// Valida que author_id sea un id valida
  const authorId = Number(author_id);

  const authorValid = validarID(authorId);

  if (authorValid.error) {
    return res.status(authorValid.status).json({ error: "Autor: " + authorValid.error });
  };

// Si author_id es valida busca si existe el autor.
  const author = validaExistencia(authorValid, authors, "Autor");

   if (author.error) {
    return res.status(author.status).json({ error: author.error });
  };

  // Valida que post_id sea un id valida
  const postId = Number(post_id);

  const postValid = validarID(postId);

  if (postValid.error) {
    return res.status(postValid.status).json({ error: "Post: " + postValid.error });
  };

  // Si post_id es valida busca si existe el post.
  const post = validaExistencia(postValid, posts, "Post");

  if (post.error) {
    return res.status(post.status).json({ error: post.error });
  }

  // Valida contenido
  const contentValid = validarContenido(content);

  if (contentValid.error) {
    return res.status(contentValid.status).json({ error: contentValid.error})
  }

    const newComment = {
    id: nextId,
    author_id: authorValid,
    post_id: postValid,
    content: contentValid
  };

  nextId++;
  comments.push(newComment);
  return res.status(201).json(newComment);
})

// PUT
router.put("/:id", (req, res) => {
  const { content } = req.body || {};

  // Validar ID
  const id = Number(req.params.id);
  const idValid = validarID(id);

  if (idValid.error) {
    return res.status(400).json({ error: idValid.error });
  }

  // Comprobar que el comentario exista
  const commentValid = validaExistencia(idValid, comments, "Comentario");

  if (commentValid.error) {
    return res.status(404).json({ error: commentValid.error });
  }

  // Validar contenido
  const contentValid = validarContenido(content);

  if (contentValid.error) {
    return res.status(400).json({ error: contentValid.error });
  }

  // Buscar posición del comentario
  const commentIndex = comments.findIndex(c => c.id === idValid);

  // Actualizar contenido
  comments[commentIndex].content = contentValid;

  return res.status(200).json("Comentario modificado correctamente");
});

// DELETE
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);

  const idValid = validarID(id);

  if (idValid.error) {
    return res.status(idValid.status).json({ error: idValid.error });
  }

  const comment = validaExistencia(idValid, comments, "Comentario")

  if (comment.error) {
    return res.status(comment.status).json({ error: comment.error });
  };
  
  const commentIndex = comments.findIndex(b => b.id === idValid);
  comments.splice(commentIndex, 1);

  return res.status(200).json("Comentario eliminado correctamente");
});

module.exports = router;