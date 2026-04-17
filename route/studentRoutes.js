const express = require('express');
const { isStudent } = require('../middleware/auth');

const router = express.Router();

// Student routes - protected by auth middleware
router.use(isStudent);

router.get('/dashboard', (req, res) => {
  res.render('student/dashboard', { title: 'Student Dashboard' });
});

router.get('/profile', (req, res) => {
  res.render('student/profile', { title: 'My Profile' });
});

module.exports = router;
