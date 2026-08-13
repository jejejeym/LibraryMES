/*
  MIT License

  Copyright (c) 2025 Christian I. Cabrera || XianFire Framework
  Mindoro State University - Philippines

  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files (the "Software"), to deal
  in the Software without restriction, including without limitation the rights
  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  copies of the Software, and to permit persons to whom the Software is
  furnished to do so, subject to the following conditions:

  The above copyright notice and this permission notice shall be included in all
  copies or substantial portions of the Software.

  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
  SOFTWARE.
*/

import { Student, sequelize } from "../models/Student.js";
await sequelize.sync();

/* ===========================
   PAGE RENDERING
=========================== */
export const studentsPage = async (req, res) => {
  try {
    const students = await Student.findAll({ order: [["lastName", "ASC"], ["firstName", "ASC"]] });
    res.render("student", { title: "Students", students });
  } catch (err) {
    console.error("❌ Failed to fetch students:", err);
    res.status(500).send("Failed to fetch students");
  }
};

export const createStudentPage = (req, res) => res.render("student_create", { title: "Create Student" });

export const editStudentPage = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).send("Student not found");
    res.render("student_edit", { title: "Edit Student", student });
  } catch (err) {
    console.error("❌ Failed to load student:", err);
    res.status(500).send("Failed to load student");
  }
};

/* ===========================
   CRUD OPERATIONS
=========================== */
export const createStudent = async (req, res) => {
  try {
    const { studentNumber, firstName, lastName, program, yearLevel } = req.body;
    if (!studentNumber || !firstName || !lastName || !program || !yearLevel)
      return res.status(400).render("student_create", {
        title: "Create Student",
        error: "Missing required fields",
        values: req.body
      });

    const exists = await Student.findOne({ where: { studentNumber } });
    if (exists)
      return res.status(409).render("student_create", {
        title: "Create Student",
        error: "Student number already exists",
        values: req.body
      });

    await Student.create(req.body);
    res.redirect("/students");
  } catch (err) {
    console.error("❌ Failed to create student:", err);
    res.status(500).render("student_create", {
      title: "Create Student",
      error: "Server error",
      values: req.body
    });
  }
};

export const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).send("Student not found");

    if (req.body.studentNumber && req.body.studentNumber !== student.studentNumber) {
      const exists = await Student.findOne({ where: { studentNumber: req.body.studentNumber } });
      if (exists) return res.status(409).send("Student number already exists");
    }

    await student.update(req.body);
    res.redirect("/students");
  } catch (err) {
    console.error("❌ Failed to update student:", err);
    res.status(500).send("Failed to update student");
  }
};

export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).send("Student not found");
    await student.destroy();
    res.redirect("/students");
  } catch (err) {
    console.error("❌ Failed to delete student:", err);
    res.status(500).send("Failed to delete student");
  }
};

/* ===========================
   API (JSON)
=========================== */
export const getStudentJson = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json(student);
  } catch (err) {
    console.error("❌ Failed to get student:", err);
    res.status(500).json({ error: "Server error" });
  }
};

export const listStudentsJson = async (req, res) => {
  try {
    const students = await Student.findAll({ order: [["lastName", "ASC"], ["firstName", "ASC"]] });
    res.json(students);
  } catch (err) {
    console.error("❌ Failed to list students:", err);
    res.status(500).json({ error: "Server error" });
  }
};
