DROP TABLE IF EXISTS posts;
DROP TABLE IF EXISTS authors;

CREATE TABLE authors (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,               
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    bio TEXT,                             
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), 

    CONSTRAINT email_valid CHECK (email ~*  '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
    CONSTRAINT name_required CHECK (LENGTH(TRIM(name)) >= 1) 
);

CREATE TABLE posts (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    author_id INT NOT NULL,
    published BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    
    CONSTRAINT title_required CHECK (LENGTH(TRIM(title)) >= 1),
    CONSTRAINT content_required CHECK (LENGTH(TRIM(content)) >= 1),  
    FOREIGN KEY (author_id) REFERENCES authors(id) ON DELETE CASCADE

);

CREATE INDEX idx_posts_author_id ON posts(author_id);