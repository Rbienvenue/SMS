const db = require('../config/db');

class Course {
  static async findAll() {
    const [courses] = await db.execute('SELECT * FROM courses');
    return courses;
  }

  static async findById(id) {
    const [courses] = await db.execute('SELECT * FROM courses WHERE id = ?', [id]);
    return courses[0];
  }

  static async create(data) {
    const { course_name, course_code, department, credit_units } = data;
    const [result] = await db.execute(
      'INSERT INTO courses (course_name, course_code, department, credit_units) VALUES (?, ?, ?, ?)',
      [course_name, course_code, department, credit_units]
    );
    return result.insertId;
  }

  static async update(id, data) {
    const { course_name, course_code, department, credit_units } = data;
    await db.execute(
      'UPDATE courses SET course_name = ?, course_code = ?, department = ?, credit_units = ? WHERE id = ?',
      [course_name, course_code, department, credit_units, id]
    );
  }

  static async delete(id) {
    await db.execute('DELETE FROM courses WHERE id = ?', [id]);
  }
}

module.exports = Course;
