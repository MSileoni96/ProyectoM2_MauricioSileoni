
function validarID(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Id no válido" });
  }

  next();
}

// Comprueba que no se pasen parámetros vacíos, string vacío o un tipo diferente a string
function validarNombre(name) {

  if (!name) {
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
  if (!email) {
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

// Si existe bio se comprueba su validez
function validarBio(bio) {

  if (typeof bio !== "string" || !bio.trim()) {
    return { status: 400, error: "Bio no valida" };
  }
  const bioLimpia = bio ? bio.trim() : null;

  return bioLimpia;
}

// Junta las validaciones de nombre, email, bio para solo pasar una funcion
function authorValid(req, res, next) {
  const { name, email, bio } = req.body || {};

  const nameValid = validarNombre(name);

  if (nameValid.error) {
    return res.status(nameValid.status).json({ error: nameValid.error });
  };

  const emailValid = validarEmail(email);

  if (emailValid.error) {
    return res.status(emailValid.status).json({ error: emailValid.error });
  };

  // Si existe bio se comprueba su validez
  let bioValid;
  if (bio !== undefined && bio !== null) {
    bioValid = validarBio(bio)

    if (bioValid.error) {
      return res.status(bioValid.status).json({ error: bioValid.error });
    };
  };

  req.body = {
    name: nameValid,
    email: emailValid,
    bio: bioValid ?? null
  }
  return next();
};


module.exports = { authorValid, validarID };
