package com.blog.servlet;

import com.blog.dao.BlogPostDAO;
import com.blog.model.BlogPost;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.sql.SQLException;

public class BlogDetailsServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;
    private BlogPostDAO blogPostDAO = new BlogPostDAO();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        
        String idParam = request.getParameter("id");
        
        if (idParam == null || idParam.isEmpty()) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            response.getWriter().println("{\"error\":\"Missing blog post ID\"}");
            return;
        }
        
        try {
            int id = Integer.parseInt(idParam);
            BlogPost blogPost = blogPostDAO.getBlogPost(id);
            
            if (blogPost == null) {
                response.setStatus(HttpServletResponse.SC_NOT_FOUND);
                response.getWriter().println("{\"error\":\"Blog post not found\"}");
                return;
            }
            
            String json = "{" +
                    "\"id\":" + blogPost.getId() + "," +
                    "\"title\":\"" + escapeJson(blogPost.getTitle()) + "\"," +
                    "\"content\":\"" + escapeJson(blogPost.getContent()) + "\"," +
                    "\"author\":\"" + escapeJson(blogPost.getAuthor()) + "\"," +
                    "\"createdAt\":\"" + blogPost.getCreatedAt() + "\"," +
                    "\"updatedAt\":\"" + blogPost.getUpdatedAt() + "\"" +
                    "}";
            
            response.getWriter().println(json);
        } catch (NumberFormatException e) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            response.getWriter().println("{\"error\":\"Invalid blog post ID\"}");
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
                   .replace("\r", "\\r")
                   .replace("\t", "\\t");
    }
}
