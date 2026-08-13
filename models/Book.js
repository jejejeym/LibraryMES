/*
  MIT License
  © 2025 Christian I. Cabrera || XianFire Framework
  Mindoro State University – Philippines
*/

import { DataTypes } from "sequelize";
import { sequelize } from "./db.js";

export const Book = sequelize.define("Book", {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  author: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  isbn: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  category: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  publicationYear: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  copiesAvailable: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
});

export { sequelize };
