-- Blog Database Schema
-- Create database
CREATE DATABASE IF NOT EXISTS blog_db;
USE blog_db;

-- Create blog_posts table
CREATE TABLE IF NOT EXISTS blog_posts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    content LONGTEXT NOT NULL,
    author VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_created_at (created_at),
    INDEX idx_updated_at (updated_at)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert sample data
INSERT INTO blog_posts (title, content, author) VALUES
('My First Blog Post', 'This is a sample blog post to get you started. You can edit, delete, or create new posts using the application interface.', 'Blog Author'),
('Getting Started with Blogging', 'Learn how to effectively communicate your thoughts and ideas through blogging. This is the beginning of your journey.', 'Tech Writer'),
('The Power of Writing', 'Writing is a powerful tool for self-expression and sharing knowledge. Start writing your first post today!', 'Creative Mind');
