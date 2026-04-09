package com.blog.dao;

import com.blog.model.BlogPost;
import com.blog.util.DatabaseConnection;

import java.sql.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

public class BlogPostDAO {

    // Create a new blog post
    public int createBlogPost(BlogPost blogPost) throws SQLException {
        String sql = "INSERT INTO blog_posts (title, content, author, created_at, updated_at) VALUES (?, ?, ?, ?, ?)";
        
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            
            statement.setString(1, blogPost.getTitle());
            statement.setString(2, blogPost.getContent());
            statement.setString(3, blogPost.getAuthor());
            statement.setTimestamp(4, Timestamp.valueOf(blogPost.getCreatedAt()));
            statement.setTimestamp(5, Timestamp.valueOf(blogPost.getUpdatedAt()));
            
            int affectedRows = statement.executeUpdate();
            
            if (affectedRows > 0) {
                try (ResultSet generatedKeys = statement.getGeneratedKeys()) {
                    if (generatedKeys.next()) {
                        return generatedKeys.getInt(1);
                    }
                }
            }
        }
        return -1;
    }

    // Get blog post by ID
    public BlogPost getBlogPost(int id) throws SQLException {
        String sql = "SELECT * FROM blog_posts WHERE id = ?";
        
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {
            
            statement.setInt(1, id);
            
            try (ResultSet resultSet = statement.executeQuery()) {
                if (resultSet.next()) {
                    return mapResultSetToBlogPost(resultSet);
                }
            }
        }
        return null;
    }

    // Get all blog posts
    public List<BlogPost> getAllBlogPosts() throws SQLException {
        String sql = "SELECT * FROM blog_posts ORDER BY created_at DESC";
        List<BlogPost> blogPosts = new ArrayList<>();
        
        try (Connection connection = DatabaseConnection.getConnection();
             Statement statement = connection.createStatement();
             ResultSet resultSet = statement.executeQuery(sql)) {
            
            while (resultSet.next()) {
                blogPosts.add(mapResultSetToBlogPost(resultSet));
            }
        }
        return blogPosts;
    }

    // Update blog post
    public boolean updateBlogPost(BlogPost blogPost) throws SQLException {
        String sql = "UPDATE blog_posts SET title = ?, content = ?, author = ?, updated_at = ? WHERE id = ?";
        
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {
            
            statement.setString(1, blogPost.getTitle());
            statement.setString(2, blogPost.getContent());
            statement.setString(3, blogPost.getAuthor());
            statement.setTimestamp(4, Timestamp.valueOf(LocalDateTime.now()));
            statement.setInt(5, blogPost.getId());
            
            return statement.executeUpdate() > 0;
        }
    }

    // Delete blog post
    public boolean deleteBlogPost(int id) throws SQLException {
        String sql = "DELETE FROM blog_posts WHERE id = ?";
        
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {
            
            statement.setInt(1, id);
            return statement.executeUpdate() > 0;
        }
    }

    // Helper method to map ResultSet to BlogPost
    private BlogPost mapResultSetToBlogPost(ResultSet resultSet) throws SQLException {
        return new BlogPost(
            resultSet.getInt("id"),
            resultSet.getString("title"),
            resultSet.getString("content"),
            resultSet.getString("author"),
            resultSet.getTimestamp("created_at").toLocalDateTime(),
            resultSet.getTimestamp("updated_at").toLocalDateTime()
        );
    }
}
