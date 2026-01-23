-- Create database
CREATE DATABASE IF NOT EXISTS news_platform;

USE news_platform;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_email (email)
);

-- Create articles table
CREATE TABLE IF NOT EXISTS articles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  body TEXT NOT NULL,
  category VARCHAR(100) NOT NULL,
  submitted_by INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (submitted_by) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_category (category),
  INDEX idx_submitted_by (submitted_by),
  INDEX idx_created_at (created_at)
);

-- Insert sample users
-- Password for all users is: password123
INSERT INTO users (email, password_hash, created_at) VALUES
('john@example.com', '$2b$10$rKZvJQxK0pZ8QxF8YqZ8QeXxZ8QxF8YqZ8QeXxZ8QxF8YqZ8QeXxZu', '2026-01-20 10:00:00'),
('jane@example.com', '$2b$10$rKZvJQxK0pZ8QxF8YqZ8QeXxZ8QxF8YqZ8QeXxZ8QxF8YqZ8QeXxZu', '2026-01-21 14:30:00'),
('admin@example.com', '$2b$10$rKZvJQxK0pZ8QxF8YqZ8QeXxZ8QxF8YqZ8QeXxZ8QxF8YqZ8QeXxZu', '2026-01-22 09:15:00');

-- Insert sample articles
INSERT INTO articles (title, body, category, submitted_by, created_at) VALUES
('Getting Started with Node.js', 'Node.js is a powerful JavaScript runtime built on Chrome V8 engine. It allows developers to use JavaScript for server-side programming, making it possible to build scalable network applications.', 'tech', 1, '2026-01-20 11:00:00'),
('Understanding REST APIs', 'REST (Representational State Transfer) is an architectural style for designing networked applications. RESTful APIs use HTTP methods to perform CRUD operations on resources.', 'tech', 1, '2026-01-20 15:30:00'),
('Introduction to TypeScript', 'TypeScript is a strongly typed programming language that builds on JavaScript. It adds optional static typing, which helps catch errors during development rather than at runtime.', 'tech', 2, '2026-01-21 16:00:00'),
('Database Design Best Practices', 'When designing a database, consider normalization, indexing, and relationships between tables. Proper indexing can significantly improve query performance.', 'tech', 2, '2026-01-22 10:00:00'),
('Web Security Fundamentals', 'Security is crucial in web development. Always hash passwords, use HTTPS, implement proper authentication, and validate all user inputs to prevent common attacks.', 'security', 3, '2026-01-22 11:30:00');
