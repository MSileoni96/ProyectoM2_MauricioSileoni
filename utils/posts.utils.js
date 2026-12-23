  const posts = require("../routes/ejemplos/ejemplo.post.js");
  const authors = require("../routes/ejemplos/ejemplo.authors.js");

// Comprueba tipo de titulo y caracteres maximos
function validarTitulo(title) {

  if(!title) {
    return {status:400, error: "Titulo requerido" };
  }
    
  if (typeof title !== "string" || !title.trim()) {
    return {status:400, error: "Titulo no válido" };
  };

  const titleLimpio = title.trim();

  if (titleLimpio.length > 200) {
    return { status: 400, error: "Max 200 caracteres" };
  };
  return titleLimpio;
};

// Comprueba que el contenido del post sea un formato valido
function validarContenido(content) {
  if(!content) {
    return {status:400, error: "Contenido requerido" };
  }

    if (typeof content !== "string" || !content.trim()) {
    return {status:400, error: "Contenido no válido" };
  }

  const contentLimpio = content.trim();
  return contentLimpio;
}

// Verifica tipo de published
function validarPublished(published) {

    if (typeof published !== "boolean") {
      return { status:400, error: "Tipo esperado: True o False" };
    };
    return published;
}

  module.exports = { validarTitulo, validarContenido, validarPublished }