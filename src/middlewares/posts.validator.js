// Comprueba tipo de titulo y caracteres maximos
function validarTitulo(title) {

  if (!title) {
    return { status: 400, error: "Titulo requerido" };
  }

  if (typeof title !== "string" || !title.trim()) {
    return { status: 400, error: "Titulo no válido" };
  };

  const titleLimpio = title.trim();

  if (titleLimpio.length > 200) {
    return { status: 400, error: "Max 200 caracteres" };
  };
  return titleLimpio;
};

// Comprueba que el contenido del post sea un formato valido
function validarContenido(content) {
  if (!content) {
    return { status: 400, error: "Contenido requerido" };
  }

  if (typeof content !== "string" || !content.trim()) {
    return { status: 400, error: "Contenido no válido" };
  }

  const contentLimpio = content.trim();
  return contentLimpio;
}

// Verifica tipo de published
function validarPublished(published) {

  if (typeof published !== "boolean") {
    return { status: 400, error: "Tipo esperado: True o False" };
  };
  return published;
}

// La funcion junta las anteriores validaciones para crear el post
function postValid(req, res, next) {
  const { title, content, author_id, published } = req.body || {};

const idValid = Number(author_id);

  if (!Number.isInteger(idValid) || idValid <= 0) {
    return res.status(400).json({ error: "Autor: Id no válido" });
  }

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

  req.body = {
    title: titleValid,
    content: contentValid,
    author_id: idValid,
    published: publishedValid ?? false
  }
  return next();
};

function postUpdateValid(req, res, next) {
  const { title, content, published } = req.body || {};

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

  req.body = {
    title: titleValid,
    content: contentValid,
    published: publishedValid ?? undefined
  }
  return next();
};

module.exports = { postValid, postUpdateValid }