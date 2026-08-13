/*
  MIT License
  © 2025 Christian I. Cabrera || XianFire Framework
  Mindoro State University – Philippines
*/

import { DataTypes } from "sequelize";
import { sequelize } from "./db.js";
import { Book } from "./Book.js";
import { Student } from "./Student.js";

export const Borrow = sequelize.define("Borrow", {
  borrowDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  returnDate: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM("Borrowed", "Returned", "Overdue"),
    defaultValue: "Borrowed",
  },
});

// Relationships
Student.hasMany(Borrow, { foreignKey: "studentId" });
Borrow.belongsTo(Student, { foreignKey: "studentId" });

Book.hasMany(Borrow, { foreignKey: "bookId" });
Borrow.belongsTo(Book, { foreignKey: "bookId" });

export { sequelize };
