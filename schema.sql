CREATE DATABASE IF NOT EXISTS student_management_system;
USE student_management_system;

-- USERS (Admin + Students)
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'student') NOT NULL DEFAULT 'student',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- STUDENTS
CREATE TABLE students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNIQUE NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE,
  phone VARCHAR(20),
  gender ENUM('Male', 'Female', 'Other'),
  date_of_birth DATE,
  class VARCHAR(50),
  department VARCHAR(100),
  registration_number VARCHAR(50) UNIQUE NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- COURSES
CREATE TABLE courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  course_name VARCHAR(100) NOT NULL,
  course_code VARCHAR(20) UNIQUE NOT NULL,
  department VARCHAR(100),
  credit_units INT NOT NULL
);

-- RESULTS
CREATE TABLE results (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  course_id INT NOT NULL,
  test_marks DECIMAL(5,2) DEFAULT 0.00,
  exam_marks DECIMAL(5,2) DEFAULT 0.00,
  total_score DECIMAL(5,2) GENERATED ALWAYS AS (test_marks + exam_marks) STORED,
  remark ENUM('Pass', 'Fail') GENERATED ALWAYS AS (IF((test_marks + exam_marks) >= 50, 'Pass', 'Fail')) STORED,
  semester VARCHAR(20) NOT NULL,
  academic_year VARCHAR(20) NOT NULL,
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
  UNIQUE KEY unique_student_course (student_id, course_id)
);

-- DEFAULT ADMIN (username: admin | password: admin123)
INSERT INTO users (username, password, role) VALUES 
('admin', '$2a$10$8Q7oQ7oQ7oQ7oQ7oQ7oQu8Q7oQ7oQ7oQ7oQ7oQ7oQ7oQ7oQ7oQ', 'admin');

-- Sample data (optional)
INSERT INTO courses (course_name, course_code, department, credit_units) VALUES 
('Introduction to Programming', 'ICT101', 'ICT', 3),
('Digital Electronics', 'EEE201', 'EEE', 4),
('Structural Analysis', 'CE301', 'Civil Engineering', 3);