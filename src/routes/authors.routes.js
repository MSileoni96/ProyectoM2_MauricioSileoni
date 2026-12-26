const express = require("express");
const router = express.Router();
const { validarID } = require("../middlewares/global.validator.js")
const { authorValid } = require("../middlewares/authors.validator.js");
const { getAuthors, getAuthorById, createAuthor, updateAuthor, deleteAuthor } = require('../service/authors.service.js');


// GET
router.get('/', async (req, res) => {
  const authors = await getAuthors();
  res.status(200).json(authors);
});

// Comprueba la id válida y busca coincidencia con autores
router.get("/:id", validarID, async (req, res) => {
  const id = Number(req.params.id);

  const author = await getAuthorById(id);

  if (!author) {
    return res.status(404).json({ error: "Autor no encontrado" });
  }

  return res.status(200).json(author);
});

// POST
router.post("/", authorValid, async (req, res) => {
  const { name, email, bio } = req.body;
  const authorCreated = await createAuthor(name, email, bio);
  return res.status(201).json(authorCreated);
});

// PUT
router.put("/:id", validarID, authorValid, async (req, res) => {
  const id = Number(req.params.id);
  const { name, email, bio } = req.body;

  const authorModificated = await updateAuthor(name, email, bio, id);

  if (!authorModificated) {
    return res.status(404).json({ error: "Autor no encontrado" });
  }

  return res.status(200).json(authorModificated);
});

// DELETE

// Obtenemos Id y busca coincidencia en el array. Si se encuentra el autor se elimina mediante splice.
router.delete("/:id", validarID, async (req, res) => {
  const id = Number(req.params.id);

  const deletedAuthor = await deleteAuthor(id);

  if (deletedAuthor === 0) {
    return res.status(404).json({ error: "Autor no encontrado" });
  }

  return res.status(200).json({ message: "Autor eliminado correctamente" });
});

module.exports = router;