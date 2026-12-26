const pool = require('../db/config.js');

// Obtiene los comentarios de cada post
async function getCommentsOfPosts(id) {
  const result = await pool.query(`
    SELECT 
    p.title AS title_post, 
    p.content AS contenido_post, 
    p.created_at AS post_creado,
    ap.name AS author_post,
    c.content AS content_comment,
    ac.name AS author_comment,
    c.created_at AS comment_created 
    FROM posts p
    LEFT JOIN comments c ON c.post_id = p.id 
    INNER JOIN authors ap ON ap.id = p.author_id 
    LEFT JOIN authors ac ON ac.id = c.author_id
    WHERE 
    p.published = true AND p.id = $1`, [id]

  )
  // Guarda los datos del post y crea un array vacío para sus comentarios.
  const post = {
    title_post: result.rows[0].title_post,
    contenido_post: result.rows[0].contenido_post,
    post_creado: result.rows[0].post_creado,
    author_post: result.rows[0].author_post,
    comments: []
  };
  // Recorre las filas devueltas por la consulta y agrega cada comentario al array.
  // Así devolvemos un único post con todos sus comentarios agrupados.
  for (const row of result.rows) {
    if (row.content_comment !== null) {
      post.comments.push({
        content_comment: row.content_comment,
        author_comment: row.author_comment,
        comment_created: row.comment_created
      });
    }
  }

  return post;
}

module.exports = { getCommentsOfPosts }