const pool = require('../db/config.js');

const AUTHOR_COLUMNS = "id, name, email, bio, created_at";

async function getAuthors() {
  const result = await pool.query(`SELECT ${AUTHOR_COLUMNS} FROM authors ORDER BY id`);
  return result.rows;
}

async function getAuthorById(id) {
  const result = await pool.query(`SELECT ${AUTHOR_COLUMNS} FROM authors WHERE id = $1`, [id]);
  return result.rows[0];
}

async function createAuthor(name, email, bio) {
  const result = await pool.query(`
    INSERT INTO authors (name, email, bio) 
    VALUES ($1, $2, $3) RETURNING ${AUTHOR_COLUMNS}`, [name, email, bio]
  );

  return result.rows[0];
}

async function updateAuthor(name, email, bio, id) {
  const result = await pool.query(`
    UPDATE authors 
    SET name = $1, email = $2, bio = $3 WHERE id = $4 RETURNING ${AUTHOR_COLUMNS}`,
    [name, email, bio, id]
  );

  return result.rows[0];
}

async function deleteAuthor(id) {
  const result = await pool.query(`
    DELETE FROM authors WHERE id = $1 RETURNING ${AUTHOR_COLUMNS}`, [id]
  );
  return result.rowCount;
}

module.exports = { getAuthors, getAuthorById, createAuthor, updateAuthor, deleteAuthor }