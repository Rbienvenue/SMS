const express = require('express');
const adminController = require('../controllers/adminController');
const { isAdmin } = require('../middleware/auth');

const router = express.Router();

// Admin routes - protected by auth middleware
router.use(isAdmin);

// Dashboard
router.get('/dashboard', adminController.dashboard);

// Students
router.get('/students', adminController.getStudents);
router.get('/students/create', adminController.getCreateStudent);
router.post('/students', adminController.createStudent);
router.get('/students/:id/edit', adminController.getEditStudent);
router.post('/students/:id', adminController.updateStudent);
router.get('/students/:id/delete', adminController.deleteStudent);

// Courses
router.get('/courses', adminController.getCourses);
router.get('/courses/create', adminController.getCreateCourse);
router.post('/courses', adminController.createCourse);
router.get('/courses/:id/edit', adminController.getEditCourse);
router.post('/courses/:id', adminController.updateCourse);
router.get('/courses/:id/delete', adminController.deleteCourse);

module.exports = router;
