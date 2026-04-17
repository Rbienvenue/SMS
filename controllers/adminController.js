const StudentModel = require('../models/student');
const Course = require('../models/course');
const Result = require('../models/result');
const User = require('../models/user');
const bcrypt = require('bcryptjs');

exports.dashboard = async (req, res) => {
  try {
    const [students] = await require('../config/db').execute('SELECT COUNT(*) as total FROM students');
    const [courses] = await require('../config/db').execute('SELECT COUNT(*) as total FROM courses');
    res.render('admin/dashboard', { students: students[0].total, courses: courses[0].total });
  } catch (err) {
    console.error(err);
    req.flash('error', 'Error loading dashboard');
    res.redirect('/admin/dashboard');
  }
};

// View all students
exports.getStudents = async (req, res) => {
  try {
    const students = await StudentModel.findAll();
    res.render('admin/students', { students });
  } catch (err) {
    console.error(err);
    req.flash('error', 'Error loading students');
    res.redirect('/admin/dashboard');
  }
};

// Show create student form
exports.getCreateStudent = (req, res) => {
  res.render('admin/create-student');
};

// Create student
exports.createStudent = async (req, res) => {
  const { username, password, full_name, email, phone, gender, date_of_birth, class: className, department, registration_number } = req.body;
  try {
    // Prevent student password matching admin password
    const admin = await User.findById(req.session.user.id);
    if (await bcrypt.compare(password, admin.password)) {
      req.flash('error', 'Student password cannot match admin password');
      return res.redirect('/admin/students/create');
    }
    const userId = await User.create(username, password, 'student');
    await StudentModel.create({ full_name, email, phone, gender, date_of_birth, class: className, department, registration_number }, userId);
    req.flash('success', 'Student created successfully');
    res.redirect('/admin/students');
  } catch (e) {
    console.error(e);
    req.flash('error', e.message.includes('Duplicate') ? 'Username or registration number already exists' : 'Error creating student');
    res.redirect('/admin/students/create');
  }
};

// Show edit student form
exports.getEditStudent = async (req, res) => {
  try {
    const student = await StudentModel.findById(req.params.id);
    if (!student) {
      req.flash('error', 'Student not found');
      return res.redirect('/admin/students');
    }
    res.render('admin/edit-student', { student });
  } catch (err) {
    console.error(err);
    req.flash('error', 'Error loading student');
    res.redirect('/admin/students');
  }
};

// Update student
exports.updateStudent = async (req, res) => {
  const { id } = req.params;
  const { full_name, email, phone, gender, date_of_birth, class: className, department, registration_number } = req.body;
  try {
    await StudentModel.update(id, { full_name, email, phone, gender, date_of_birth, class: className, department, registration_number });
    req.flash('success', 'Student updated successfully');
    res.redirect('/admin/students');
  } catch (e) {
    console.error(e);
    req.flash('error', 'Error updating student');
    res.redirect(`/admin/students/${id}/edit`);
  }
};

// Delete student
exports.deleteStudent = async (req, res) => {
  try {
    const student = await StudentModel.findById(req.params.id);
    if (!student) {
      req.flash('error', 'Student not found');
      return res.redirect('/admin/students');
    }
    // Delete the user associated with the student
    await User.delete(student.user_id);
    await StudentModel.delete(req.params.id);
    req.flash('success', 'Student deleted successfully');
    res.redirect('/admin/students');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Error deleting student');
    res.redirect('/admin/students');
  }
};

// Courses
exports.getCourses = async (req, res) => {
  try {
    const courses = await Course.findAll();
    res.render('admin/courses', { courses });
  } catch (err) {
    console.error(err);
    req.flash('error', 'Error loading courses');
    res.redirect('/admin/dashboard');
  }
};

exports.getCreateCourse = (req, res) => {
  res.render('admin/create-course');
};

exports.createCourse = async (req, res) => {
  try {
    await Course.create(req.body);
    req.flash('success', 'Course created successfully');
    res.redirect('/admin/courses');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Error creating course');
    res.redirect('/admin/courses/create');
  }
};

exports.getEditCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      req.flash('error', 'Course not found');
      return res.redirect('/admin/courses');
    }
    res.render('admin/edit-course', { course });
  } catch (err) {
    console.error(err);
    req.flash('error', 'Error loading course');
    res.redirect('/admin/courses');
  }
};

exports.updateCourse = async (req, res) => {
  try {
    await Course.update(req.params.id, req.body);
    req.flash('success', 'Course updated successfully');
    res.redirect('/admin/courses');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Error updating course');
    res.redirect(`/admin/courses/${req.params.id}/edit`);
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    await Course.delete(req.params.id);
    req.flash('success', 'Course deleted successfully');
    res.redirect('/admin/courses');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Error deleting course');
    res.redirect('/admin/courses');
  }
};