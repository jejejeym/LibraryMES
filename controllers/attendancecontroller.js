/*
  MIT License

  Copyright (c) 2025 Christian I. Cabrera || XianFire Framework
  Mindoro State University - Philippines
*/

import { Attendance } from "../models/Attendance.js";
import { Student } from "../models/Student.js";
import { sequelize } from "../models/db.js";

await sequelize.sync();

export const attendanceController = {
  // 📋 List all attendance records
  index: async (req, res) => {
    try {
      const records = await Attendance.findAll({
        include: [Student],
        order: [["date", "DESC"]],
      });
      res.render("attendance_list", { title: "Attendance Records", records });
    } catch (err) {
      console.error("Error fetching attendance records:", err);
      res.status(500).send("Internal Server Error");
    }
  },

  // ➕ Render create attendance form
  createPage: async (req, res) => {
    const students = await Student.findAll({ where: { status: "active" } });
    res.render("attendance_create", { title: "Record Attendance", students });
  },

  // 💾 Add attendance record
  create: async (req, res) => {
    try {
      const { studentId, date, status, remarks } = req.body;
      await Attendance.create({ studentId, date, status, remarks });
      res.redirect("/attendance");
    } catch (err) {
      console.error("Error creating attendance record:", err);
      res.status(500).send("Internal Server Error");
    }
  },

  // ✏️ Edit attendance record
  editPage: async (req, res) => {
    try {
      const record = await Attendance.findByPk(req.params.id);
      const students = await Student.findAll();
      res.render("attendance_edit", {
        title: "Edit Attendance",
        record,
        students,
      });
    } catch (err) {
      console.error("Error loading attendance edit page:", err);
      res.status(500).send("Internal Server Error");
    }
  },

  update: async (req, res) => {
    try {
      const { studentId, date, status, remarks } = req.body;
      await Attendance.update(
        { studentId, date, status, remarks },
        { where: { id: req.params.id } }
      );
      res.redirect("/attendance");
    } catch (err) {
      console.error("Error updating attendance:", err);
      res.status(500).send("Internal Server Error");
    }
  },

  delete: async (req, res) => {
    try {
      await Attendance.destroy({ where: { id: req.params.id } });
      res.redirect("/attendance");
    } catch (err) {
      console.error("Error deleting attendance:", err);
      res.status(500).send("Internal Server Error");
    }
  },
};
