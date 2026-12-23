const express = require("express");
const app = express();

const authorsRouter = require("../routes/authors.routes");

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

module.exports = app;