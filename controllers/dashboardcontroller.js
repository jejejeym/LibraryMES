/*
  MIT License
  © 2025 Christian I. Cabrera || XianFire Framework
  Mindoro State University - Philippines
*/

import { Op, fn, col } from "sequelize";
import { Student } from "../models/Student.js";
import { Book } from "../models/Book.js";
import { Borrow } from "../models/Borrow.js";

// Ensure associations (important when importing controller first)
Borrow.belongsTo(Student, { foreignKey: "studentId" });
Borrow.belongsTo(Book, { foreignKey: "bookId" });
Student.hasMany(Borrow, { foreignKey: "studentId" });
Book.hasMany(Borrow, { foreignKey: "bookId" });

const dashboardController = {
  index: async (req, res) => {
    try {
      const { startDate, endDate, sort } = req.query;
      const whereClause = {};

      // 📅 Optional date filter for borrowedDate
      if (startDate && endDate) {
        whereClause.borrowedDate = {
          [Op.between]: [new Date(startDate), new Date(endDate)]
        };
      }

      // 📊 Total counts
      const [totalBooks, totalStudents] = await Promise.all([
        Book.count(),
        Student.count()
      ]);

      // 📘 Top Borrowed Books
      const topBooks = await Borrow.findAll({
        attributes: [
          "bookId",
          [fn("COUNT", col("Borrow.bookId")), "borrowCount"]
        ],
        include: [
          {
            model: Book,
            attributes: ["title", "author"]
          }
        ],
        where: whereClause,
        group: ["Borrow.bookId", "Book.id"],
        order: [[fn("COUNT", col("Borrow.bookId")), "DESC"]],
        limit: 5
      });

      // 🧑‍🎓 Top Borrowing Students
      const topStudents = await Borrow.findAll({
        attributes: [
          "studentId",
          [fn("COUNT", col("Borrow.studentId")), "borrowCount"]
        ],
        include: [
          {
            model: Student,
            attributes: ["firstName", "lastName"]
          }
        ],
        where: whereClause,
        group: ["Borrow.studentId", "Student.id"],
        order: [[fn("COUNT", col("Borrow.studentId")), "DESC"]],
        limit: 5
      });

      // ✍️ Top Authors (most books in system, not by borrow count)
      const topAuthors = await Book.findAll({
        attributes: [
          "author",
          [fn("COUNT", col("Book.id")), "bookCount"]
        ],
        group: ["author"],
        order: [[fn("COUNT", col("Book.id")), "DESC"]],
        limit: 5
      });

      // 🧮 Sorting label
      let sortLabel = "Most Recent Records";
      if (sort === "oldest") sortLabel = "Oldest Records";
      if (sort === "popular") sortLabel = "Most Borrowed Books";
      if (sort === "students") sortLabel = "Top Borrowers";

      res.render("dashboard.xian", {
        title: "Dashboard",
        totalBooks,
        totalStudents,
        topBooks,
        topStudents,
        topAuthors,
        sortLabel,
        startDate: startDate || "",
        endDate: endDate || ""
      });
    } catch (err) {
      console.error("❌ Dashboard Error:", err);
      res.status(500).send("Dashboard Error");
    }
  }
};

export { dashboardController };
