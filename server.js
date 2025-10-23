const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

// Set EJS as view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../views"));

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory data
let books = [];

// Routes
app.get("/", (req, res) => {
  res.render("index");
});

app.get("/books", (req, res) => {
  res.render("list", { books });
});

app.get("/add", (req, res) => {
  res.render("add");
});

app.post("/add-book", (req, res) => {
  const { title, author, price } = req.body;
  books.push({ title, author, price });
  res.redirect("/books");
});

// ✅ No app.listen() — for Vercel, export app
module.exports = app;
