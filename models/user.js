const db = require('../config/db');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

class User {
  static async findByUsername(username) {
    const [rows] = await db.execute('SELECT * FROM users WHERE username = ?', [username]);
    return rows[0];
  }
  static async findById(id) {
    const [rows] = await db.execute('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0];
  }
  static async create(username, password, role) {
    const hashed = await bcrypt.hash(password, 10);
    const [result] = await db.execute('INSERT INTO users (username, password, role) VALUES (?, ?, ?)', [username, hashed, role]);
    return result.insertId;
  }
  static async updatePassword(id, newPassword) {
    const hashed = await bcrypt.hash(newPassword, 10);
    await db.execute('UPDATE users SET password = ? WHERE id = ?', [hashed, id]);
  }
  static async delete(id) {
    await db.execute('DELETE FROM users WHERE id = ?', [id]);
  }
}
module.exports = User;