const express = require("express");
const router = express.Router();
const { validarNombre, validarEmail, validarBio, validarID, emailRepetido, validaExistencia } = require("../utils/authors.utils.js");

const authors = require("./ejemplos/ejemplo.authors.js");
let nextId = authors.length + 1;

// GET
router.get("/", (req, res) => {
  res.status(200).json(authors);
});

// Comprueba la id válida y busca coincidencia con autores
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);

  const idValid = validarID(id);

  if (idValid.error) {
    return res.status(idValid.status).json({ error: idValid.error });
  };

  const author = validaExistencia(idValid, authors, "Autor");

  if (author.error) {
    return res.status(author.status).json({ error: author.error });
  };

  return res.status(200).json(author);
});

// POST
router.post("/", (req, res) => {
  const { name, email, bio } = req.body || {};

  const nameValid = validarNombre(name);

  if (nameValid.error) {
    return res.status(nameValid.status).json({ error: nameValid.error });
  };

  const emailValid = validarEmail(email);

  if (emailValid.error) {
    return res.status(emailValid.status).json({ error: emailValid.error });
  };

  if (emailRepetido(emailValid)) {
    return res.status(409).json({ error: "El email ya está registrado" });
  };

  // Si existe bio se comprueba su validez
  let bioValid;
  if (bio) {
    bioValid = validarBio(bio)

    if (bioValid.error) {
      return res.status(bioValid.status).json({ error: bioValid.error });
    };
  };
  
  const newAuthor = {
    id: nextId,
    name: nameValid,
    email: emailValid,
    bio: bioValid || null
  };

  nextId++;
  authors.push(newAuthor);
  return res.status(201).json(newAuthor);
});

// PUT
router.put("/:id", (req, res) => {
  const { name, email, bio } = req.body || {};
  const id = Number(req.params.id);

  const idValid = validarID(id);

  if (idValid.error) {
    return res.status(idValid.status).json({ error: idValid.error });
  };

  const author = validaExistencia(idValid, authors, "Autor")

  if (author.error) {
    return res.status(author.status).json({ error: author.error });
  };

  const nameValid = validarNombre(name);

  if (nameValid.error) {
    return res.status(nameValid.status).json({ error: nameValid.error });
  };

  const emailValid = validarEmail(email);

  if (emailValid.error) {
    return res.status(emailValid.status).json({ error: emailValid.error });
  };

  if (emailRepetido(emailValid, id)) {
    return res.status(409).json({ error: "El email ya está registrado" });
  };

  // Si existe bio se comprueba su validez
  let bioValid;
  if (bio) {
    bioValid = validarBio(bio);

    if (bioValid.error) {
      return res.status(bioValid.status).json({ error: bioValid.error });
    };
  };

  const authorIndex = authors.findIndex(b => b.id === idValid);

  authors[authorIndex] = {
    id: idValid,
    name: nameValid,
    email: emailValid,
    bio: bioValid || null
  };

  return res.status(200).json("Autor modificado correctamente");
});

// DELETE

// Obtenemos Id y busca coincidencia en el array. Si se encuentra el autor se elimina mediante splice.
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);

  const idValid = validarID(id);

  if (idValid.error) {
    return res.status(idValid.status).json({ error: idValid.error });
  };

  const author = validaExistencia(idValid, authors, "Autor")

  if (author.error) {
    return res.status(author.status).json({ error: author.error });
  };

  const authorIndex = authors.findIndex(b => b.id === idValid);
  authors.splice(authorIndex, 1);

  res.status(200).json("Autor eliminado correctamente");
});


module.exports = router;