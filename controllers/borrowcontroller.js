/*
  MIT License
  
  Copyright (c) 2025 Christian I. Cabrera || XianFire Framework
  Mindoro State University - Philippines
*/

import { Borrow } from "../models/Borrow.js";
import { Student } from "../models/Student.js";
import { Book } from "../models/Book.js";

const borrowController = {

  index: async (req, res) => {
    try {
      const borrows = await Borrow.findAll({
        include: [Student, Book], // show related names
        order: [["borrowDate", "DESC"]],
      });
      res.render("borrow_list", { title: "Borrow History", borrows });
    } catch (err) {
      console.error("Error fetching borrow records:", err);
      res.status(500).send("Internal Server Error");
    }
  },


  createPage: async (req, res) => {
    try {
     
      const students = await Student.findAll();
      const books = await Book.findAll();

      res.render("borrow_create", {
        title: "Borrow a Book",
        students,
        books,
      });
    } catch (err) {
      console.error("Error loading borrow form:", err);
      res.status(500).send("Internal Server Error");
    }
  },

  createBorrow: async (req, res) => {
    try {
      const { studentId, bookId, borrowDate, returnDate } = req.body;

      await Borrow.create({
        studentId,
        bookId,
        borrowDate,
        returnDate: returnDate || null,
        status: "Borrowed",
      });

      const book = await Book.findByPk(bookId);
      if (book && book.copiesAvailable > 0) {
        book.copiesAvailable -= 1;
        await book.save();
      }

      res.redirect("/borrows");
    } catch (err) {
      console.error("Error creating borrow record:", err);
      res.status(500).send("Internal Server Error");
    }
  },

  returnBorrow: async (req, res) => {
    try {
      const { id } = req.params;
      const borrow = await Borrow.findByPk(id);

      if (!borrow) return res.status(404).send("Borrow record not found.");

      borrow.status = "Returned";
      borrow.returnDate = new Date();
      await borrow.save();

      const book = await Book.findByPk(borrow.bookId);
      if (book) {
        book.copiesAvailable += 1;
        await book.save();
      }

      res.redirect("/borrows");
    } catch (err) {
      console.error("Error returning borrow:", err);
      res.status(500).send("Internal Server Error");
    }
  },


  deleteBorrow: async (req, res) => {
    try {
      const { id } = req.params;
      await Borrow.destroy({ where: { id } });
      res.redirect("/borrows");
    } catch (err) {
      console.error("Error deleting borrow record:", err);
      res.status(500).send("Internal Server Error");
    }
  },
};

export { borrowController };
