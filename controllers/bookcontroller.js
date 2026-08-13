/*
  MIT License
  © 2025 Christian I. Cabrera || XianFire Framework
  Mindoro State University – Philippines
*/

import { Book, sequelize } from "../models/Book.js";
await sequelize.sync();

export const bookController = {
  // 🏠 Show all books
  index: async (req, res) => {
    const books = await Book.findAll();
    res.render("book_list", { title: "Book List", books });
  },

  // 📘 Render add book page
  createPage: (req, res) => {
    res.render("book_create", { title: "Add New Book" });
  },

  // ➕ Create new book
  create: async (req, res) => {
    try {
      const { title, author, isbn, category, publicationYear, copiesAvailable } = req.body;
      await Book.create({ title, author, isbn, category, publicationYear, copiesAvailable });
      res.redirect("/books");
    } catch (err) {
      res.status(500).send("Error creating book: " + err.message);
    }
  },

  // ✏️ Edit book page
  editPage: async (req, res) => {
    const book = await Book.findByPk(req.params.id);
    res.render("book_edit", { title: "Edit Book", book });
  },

  // 🧩 Update book
  update: async (req, res) => {
    try {
      const { title, author, isbn, category, publicationYear, copiesAvailable } = req.body;
      await Book.update(
        { title, author, isbn, category, publicationYear, copiesAvailable },
        { where: { id: req.params.id } }
      );
      res.redirect("/books");
    } catch (err) {
      res.status(500).send("Error updating book: " + err.message);
    }
  },

  // ❌ Delete book
  delete: async (req, res) => {
    try {
      await Book.destroy({ where: { id: req.params.id } });
      res.redirect("/books");
    } catch (err) {
      res.status(500).send("Error deleting book: " + err.message);
    }
  },
};
