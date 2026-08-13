/*
  MIT License
  
  © 2025 Christian I. Cabrera || XianFire Framework
  Mindoro State University - Philippines
*/

import express from "express";
import { homePage } from "../controllers/homeController.js";

/* ===========================
   🔐 AUTH CONTROLLER IMPORTS
=========================== */
import {
  loginPage,
  registerPage,
  forgotPasswordPage,
  loginUser,
  registerUser,
  logoutUser
} from "../controllers/authController.js";

/* ===========================
   🎓 STUDENT CONTROLLER IMPORTS
=========================== */
import {
  studentsPage,
  createStudentPage,
  createStudent,
  editStudentPage,
  updateStudent,
  deleteStudent,
  getStudentJson,
  listStudentsJson
} from "../controllers/studentcontroller.js";

/* ===========================
   📚 BOOK & BORROW CONTROLLERS
=========================== */
import { bookController } from "../controllers/bookcontroller.js";
import { borrowController } from "../controllers/borrowcontroller.js";

/* ===========================
   🕒 ATTENDANCE CONTROLLER
=========================== */
import { attendanceController } from "../controllers/attendancecontroller.js";

/* ===========================
   📊 DASHBOARD CONTROLLER
=========================== */
import { dashboardController } from "../controllers/dashboardcontroller.js";

const router = express.Router();

/* ===========================
   🏠 HOME ROUTE
=========================== */
router.get("/", homePage);

/* ===========================
   🔐 AUTHENTICATION ROUTES
=========================== */
router.get("/login", loginPage);
router.post("/login", loginUser);
router.get("/register", registerPage);
router.post("/register", registerUser);
router.get("/forgot-password", forgotPasswordPage);
router.get("/logout", logoutUser);

/* ===========================
   📊 DASHBOARD ROUTE
=========================== */
router.get("/dashboard", dashboardController.index);

/* ===========================
   🎓 STUDENT ROUTES
=========================== */
router.get("/students", studentsPage);
router.get("/students/create", createStudentPage);
router.post("/students/create", createStudent);
router.get("/students/:id/edit", editStudentPage);
router.post("/students/:id/edit", updateStudent);
router.post("/students/:id/delete", deleteStudent);

/* ===========================
   🧩 STUDENT API ENDPOINTS
=========================== */
router.get("/api/students", listStudentsJson);
router.get("/api/students/:id", getStudentJson);

/* ===========================
   📚 BOOK ROUTES
=========================== */
router.get("/books", bookController.index);
router.get("/books/create", bookController.createPage);
router.post("/books/create", bookController.create);
router.get("/books/edit/:id", bookController.editPage);
router.post("/books/edit/:id", bookController.update);
router.get("/books/delete/:id", bookController.delete);

/* ===========================
   📖 BORROW ROUTES
=========================== */
router.get("/borrows", borrowController.index);
router.get("/borrows/create", borrowController.createPage);
router.post("/borrows/create", borrowController.createBorrow);
router.get("/borrows/return/:id", borrowController.returnBorrow);
router.get("/borrows/delete/:id", borrowController.deleteBorrow);

/* ===========================
   🕒 ATTENDANCE ROUTES
=========================== */
router.get("/attendance", attendanceController.index);
router.get("/attendance/create", attendanceController.createPage);
router.post("/attendance/create", attendanceController.create);
router.get("/attendance/edit/:id", attendanceController.editPage);
router.post("/attendance/edit/:id", attendanceController.update);
router.get("/attendance/delete/:id", attendanceController.delete);

/* ===========================
   🚀 EXPORT ROUTER
=========================== */
export default router;
