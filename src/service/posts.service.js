const pool = require('../db/config.js');

// Constante para no pasar "*" al SELECT
const POSTS_COLUMNS = "id, title, content, author_id, published, created_at";

async function getPosts() {
  const result = await pool.query(`SELECT ${POSTS_COLUMNS} FROM posts WHERE published = true ORDER BY created_at DESC`);
  return result.rows;
}

// Muestra solo los post que estan publicados mediante id
async function getPostsById(id) {
  const result = await pool.query(`SELECT ${POSTS_COLUMNS} FROM posts WHERE id = $1 AND published = true`, [id]);
  return result.rows[0];
}
// Muestra solo un post mediante id, publicado o no.
async function getPostById(id) {
  const result = await pool.query(`SELECT ${POSTS_COLUMNS} FROM posts WHERE id = $1 `, [id]);
  return result.rows[0];
}

async function getPostsOfAuthor(id) {
  const result = await pool.query(`
    SELECT 
    p.id, 
    p.title, 
    p.content, 
    p.author_id, 
    p.published, 
    a.name AS Author_name
    FROM posts p
    INNER JOIN authors a ON a.id = p.author_id
    WHERE p.author_id = $1 AND p.published = true
    ORDER BY p.created_at DESC`, [id]
  );

  return result.rows;
}

// Valida si el post existe o no
async function postExist(title, content, author_id) {
  const result = await pool.query(`
    SELECT ${POSTS_COLUMNS} FROM posts
    WHERE title = $1 
    AND content = $2
    AND author_id = $3;`, [title, content, author_id]
  );

  return result.rows[0];
}

async function createPost(title, content, author_id, published) {
  const result = await pool.query(`
    INSERT INTO posts (title, content, author_id, published) 
    VALUES ($1, $2, $3, $4) RETURNING ${POSTS_COLUMNS}`, [title, content, author_id, published]
  );

  return result.rows[0];
}

// Valida si el post se puede modificar. Si ya existe con otro ID, no lo modifica.
async function postUpdateExist(title, content, author_id, id) {
  const result = await pool.query(`
    SELECT ${POSTS_COLUMNS} FROM posts
    WHERE title = $1
    AND content = $2
    AND author_id = $3
    AND id <> $4;`,
    [title, content, author_id, id]
  );

  return result.rows[0];
}

async function updatePost(title, content, published, id) {
  const result = await pool.query(`
    UPDATE posts 
    SET title = $1, content = $2, published = $3 WHERE id = $4 RETURNING ${POSTS_COLUMNS}`,
    [title, content, published, id]
  );

  return result.rows[0];
}

async function deletePost(id) {
  const result = await pool.query(`
    DELETE FROM posts WHERE id = $1 RETURNING ${POSTS_COLUMNS}`, [id]
  );
  return result.rowCount;
}

module.exports = { 
  getPosts, 
  getPostsById, 
  getPostById,
  getPostsOfAuthor, 
  createPost, 
  postExist, 
  updatePost, 
  postUpdateExist,
  deletePost
 }

