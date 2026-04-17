const User = require('../models/user');
const Student = require('../models/student');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');

exports.getLogin = (req, res) => res.render('login');

exports.postLogin = async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findByUsername(username);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      req.flash('error', 'Invalid credentials');
      return res.redirect('/login');
    }
    const token = crypto.randomBytes(32).toString('hex');
    req.session.user = { id: user.id, username: user.username, role: user.role, token };
    req.flash('success', `Welcome, ${user.username}!`);
    res.redirect(user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Server error');
    res.redirect('/login');
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => res.redirect('/login'));
};