/*
  MIT License

  Copyright (c) 2025 Christian I. Cabrera || XianFire Framework
  Mindoro State University - Philippines
*/

import { DataTypes } from "sequelize";
import { sequelize } from "./db.js";
import { Student } from "./Student.js";

export const Attendance = sequelize.define(
  "Attendance",
  {
    studentId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Student,
        key: "id",
      },
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    status: {
      type: DataTypes.ENUM("Present", "Absent", "Excused"),
      allowNull: false,
      defaultValue: "Present",
    },
    remarks: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    timestamps: true,
    tableName: "attendances",
  }
);

// Relationships
Attendance.belongsTo(Student, { foreignKey: "studentId" });

export { sequelize };
