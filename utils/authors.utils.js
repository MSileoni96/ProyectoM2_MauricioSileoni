const authors = require("../routes/ejemplos/ejemplo.authors");

function validarID(id) {
  if (!Number.isInteger(id) || id <= 0) {
    return { status: 400, error: "Id no valido" };
  };
  return id;
}

// Comprueba que no se pasen parámetros vacíos, string vacío o un tipo diferente a string
function validarNombre(name) {

  if(!name) {
     return { status: 400, error: "Nombre requerido" }
  }

  if (typeof name !== "string" || !name.trim()) {
    return { status: 400, error: "Nombre no válido" }
  };

  // Limpia el nombre por si se pasa "NOMBRE   ".
  const nombreLimpio = name.trim();

  // Debe al menos tener 3 caracteres
  if (nombreLimpio.length < 3 || nombreLimpio.length > 100) {
    return { status: 400, error: "El nombre debe tener entre 3 y 100 caracteres" };
  }

  // Comprueba que solo tenga letras validas
  if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/.test(nombreLimpio)) {
    return { status: 400, error: "El nombre solo puede contener letras" };
  }
  return nombreLimpio;
}

function validarEmail(email) {
  if(!email){
    return { status: 400, error: "Email requerido" };
  }

  if (typeof email !== "string" || !email.trim()) {
    return { status: 400, error: "Email no valido" };
  };

  // Limpia email por si se pasa "ANA@example.com".
  const emailLimpio = email.trim().toLowerCase();

  if (emailLimpio.length > 150) {
    return { status: 400, error: "El email debe tener menos de 150 caracteres" };
  }

  // Valida el formato del email
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailLimpio)) {
    return { status: 400, error: "El email debe tener un formato valido" };
  }
  return emailLimpio;
}


function emailRepetido(email, id) {
  // Obtengo el email repetido para despues dar el error
  const emailLimpio = email.trim().toLowerCase();

  const emailRepetida = authors.find(b => b.email === emailLimpio && b.id !== id);

  if (emailRepetida) {
    return { status: 409, error: "El email ya está registrado" };
  }
}

// Si existe bio se comprueba su validez
function validarBio(bio) {

  if (typeof bio !== "string" || !bio.trim()) {
    return { status: 400, error: "Bio no valida" };
  }
  const bioLimpia = bio ? bio.trim() : null;

  return bioLimpia;
}

// Comprueba la conincidencia de autors en el array
function validaExistencia(id, ruta, recurso) {
  const authorExiste = ruta.find(b => b.id === id);

  if (!authorExiste) {
    return { status: 404, error: `${recurso} no encontrado` };
  };

  return authorExiste;
};

module.exports = { validarNombre, validarEmail, validarBio, validarID, emailRepetido, validaExistencia };
