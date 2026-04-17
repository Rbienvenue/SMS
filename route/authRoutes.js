const express = require('express');
const authController = require('../controllers/authController');
const { isAuthenticated } = require('../middleware/auth');

const router = express.Router();

// Redirect root to login
router.get('/', (req, res) => res.redirect('/login'));

// Auth routes
router.get('/login', authController.getLogin);
router.post('/login', authController.postLogin);
router.get('/logout', isAuthenticated, authController.logout);

module.exports = router;
