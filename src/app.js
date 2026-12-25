const express = require("express");
const app = express();

const authorsRouter = require("./routes/authors.routes.js");
// const postsRouter = require("./routes/posts.routes.js");
// const commentsRouter = require("./routes/comments.routes.js");
const errorGlobal = require("./middlewares/errorGlobal.js");

// Middleware para parsear JSON
app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({ 
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

app.get("/", (req, res) => {
  res.status(200).json({ message: "API MiniBlog" });
});

app.use("/authors", authorsRouter);
// app.use("/posts", postsRouter);
// app.use("/comments", commentsRouter);

app.use(errorGlobal);

module.exports = app;