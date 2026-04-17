const db = require('../config/db');

class Student {
  static async create(data, userId) {
    const { full_name, email, phone, gender, date_of_birth, class: className, department, registration_number } = data;
    const [result] = await db.execute(
      `INSERT INTO students (user_id, full_name, email, phone, gender, date_of_birth, class, department, registration_number)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [userId, full_name, email, phone, gender, date_of_birth, className, department, registration_number]
    );
    return result.insertId;
  }
  static async findAll() {
    const [rows] = await db.execute('SELECT s.*, u.username FROM students s JOIN users u ON s.user_id = u.id');
    return rows;
  }
  static async findById(id) {
    const [rows] = await db.execute('SELECT s.*, u.username FROM students s JOIN users u ON s.user_id = u.id WHERE s.id = ?', [id]);
    return rows[0];
  }
  static async update(id, data) {
    // Update both student and linked user if needed (handled in controller)
    const { full_name, email, phone, gender, date_of_birth, class: className, department, registration_number } = data;
    await db.execute(
      `UPDATE students SET full_name=?, email=?, phone=?, gender=?, date_of_birth=?, class=?, department=?, registration_number=? WHERE id=?`,
      [full_name, email, phone, gender, date_of_birth, className, department, registration_number, id]
    );
  }
  static async delete(id) {
    await db.execute('DELETE FROM students WHERE id = ?', [id]); // cascades to user
  }
}
module.exports = Student;