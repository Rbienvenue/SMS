const db = require('../config/db');

class Result {
  static async findAll() {
    const [results] = await db.execute(
      'SELECT * FROM results JOIN students ON results.student_id = students.id JOIN courses ON results.course_id = courses.id'
    );
    return results;
  }

  static async findByStudentId(studentId) {
    const [results] = await db.execute(
      'SELECT * FROM results WHERE student_id = ?',
      [studentId]
    );
    return results;
  }

  static async create(data) {
    const { student_id, course_id, marks, grade } = data;
    const [result] = await db.execute(
      'INSERT INTO results (student_id, course_id, marks, grade) VALUES (?, ?, ?, ?)',
      [student_id, course_id, marks, grade]
    );
    return result.insertId;
  }

  static async update(id, data) {
    const { student_id, course_id, marks, grade } = data;
    await db.execute(
      'UPDATE results SET student_id = ?, course_id = ?, marks = ?, grade = ? WHERE id = ?',
      [student_id, course_id, marks, grade, id]
    );
  }

  static async delete(id) {
    await db.execute('DELETE FROM results WHERE id = ?', [id]);
  }
}

module.exports = Result;
