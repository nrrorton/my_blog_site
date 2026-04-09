package com.blog.servlet;

import com.blog.dao.BlogPostDAO;
import com.blog.model.BlogPost;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.sql.SQLException;
import java.util.List;

public class BlogListServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;
    private BlogPostDAO blogPostDAO = new BlogPostDAO();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        
        try {
            List<BlogPost> blogPosts = blogPostDAO.getAllBlogPosts();
            
            StringBuilder json = new StringBuilder();
            json.append("[");
            
            for (int i = 0; i < blogPosts.size(); i++) {
                BlogPost post = blogPosts.get(i);
                json.append("{");
                json.append("\"id\":").append(post.getId()).append(",");
                json.append("\"title\":\"").append(escapeJson(post.getTitle())).append("\",");
                json.append("\"author\":\"").append(escapeJson(post.getAuthor())).append("\",");
                json.append("\"createdAt\":\"").append(post.getCreatedAt()).append("\",");
                json.append("\"content\":\"").append(escapeJson(post.getContent().substring(0, Math.min(200, post.getContent().length())))).append("...\"");
                json.append("}");
                
                if (i < blogPosts.size() - 1) {
                    json.append(",");
                }
            }
            
            json.append("]");
            
            response.getWriter().println(json.toString());
        } catch (SQLException e) {
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            response.getWriter().println("{\"error\":\"Database error: " + e.getMessage() + "\"}");
            e.printStackTrace();
        }
    }

    private String escapeJson(String input) {
        if (input == null) {
            return "";
        }
        return input.replace("\\", "\\\\")
                   .replace("\"", "\\\"")
                   .replace("\n", "\\n")
                   .replace("\r", "\\r");
    }
}
