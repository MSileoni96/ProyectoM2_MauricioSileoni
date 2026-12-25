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

INSERT INTO comments (content, post_id, author_id) VALUES
    ('Muy útil la explicación, especialmente la diferencia entre Node.js y JavaScript.', 1, 3),
    ('Estaría bueno ver una comparativa de rendimiento entre PostgreSQL y MySQL.', 2, 1),
    ('Me gustaría ver un ejemplo práctico de cómo organizar las rutas en una API REST.', 3, 2),
    ('Un buen manejo de errores hace mucha diferencia cuando trabajamos con Express.', 4, 2),
    ('¿Podrías explicar cómo manejar errores dentro de funciones async?', 5, 3);