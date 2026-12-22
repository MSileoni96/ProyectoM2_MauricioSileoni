SET client_encoding TO 'UTF8';

TRUNCATE TABLE authors, post RESTART IDENTITY CASCADE;

INSERT INTO authors (name, email, bio) VALUES
    ('Lisandro López', 'licha@example.com', 'Desarrollador full-stack apasionado por Node.js'),
    ('Giovanni Moreno', 'gio@example.com', 'Escritor técnico especializado en bases de datos'),
    ('Sebastian Saja', 'chinosaja@example.com', 'Ingeniero de software con foco en APIs REST');

INSERT INTO posts (title, content, author_id, published) VALUES
    ('Introducción a Node.js', 'Node.js es un runtime de JavaScript...', 1, true),
    ('PostgreSQL vs MySQL', 'Ambas bases de datos tienen ventajas...', 2, true),
    ('APIs RESTful', 'REST es un estilo arquitectónico...', 1, true),
    ('Manejo de errores en Express', 'El manejo apropiado de errores...', 3, false),
    ('Async/Await explicado', 'Las promesas simplifican el código asíncrono...', 1, false);