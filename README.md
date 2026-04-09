# Personal Blog Application

A simple, clean personal blog application built with Java Servlets, JDBC, HTML, and CSS. Perfect for sharing your thoughts and ideas with readers around the world.

## Features

- ✨ **Create, Read, Update, Delete (CRUD) Operations** - Full control over your blog posts
- 🎨 **Clean, Responsive Design** - Beautiful UI that works on desktop and mobile devices
- 🚀 **Fast and Lightweight** - Minimal dependencies for quick deployment
- 🔐 **Database Integration** - Persistent storage using JDBC and MySQL
- 📱 **Mobile-Friendly** - Responsive layout for all screen sizes
- 🎯 **Easy Deployment** - Ready for Azure, AWS, or any servlet container

## Project Structure

```
my_blog/
├── src/
│   ├── main/
│   │   ├── java/com/blog/
│   │   │   ├── servlet/          # Request handlers
│   │   │   ├── dao/              # Database access layer
│   │   │   ├── model/            # Data models
│   │   │   └── util/             # Utility classes
│   │   ├── webapp/
│   │   │   ├── css/              # Stylesheets
│   │   │   ├── js/               # JavaScript files
│   │   │   ├── WEB-INF/
│   │   │   │   └── web.xml       # Servlet configuration
│   │   │   └── index.html        # Main page
│   │   └── resources/
│   └── test/
├── database/
│   └── schema.sql               # Database schema
├── pom.xml                      # Maven configuration
└── README.md

```

## Technology Stack

- **Backend**: Java 11, Apache Tomcat (Servlets)
- **Database**: MySQL with JDBC
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Build**: Maven
- **Deployment**: Azure App Service

## Getting Started

### Prerequisites

- Java 11 or higher
- Maven 3.6+
- MySQL 5.7+
- Git

### Local Development

1. **Clone or extract the project**
   ```bash
   cd my_blog
   ```

2. **Set up the database**
   ```bash
   mysql -u root -p < database/schema.sql
   ```

3. **Build the project**
   ```bash
   mvn clean package
   ```

4. **Run locally with Tomcat**
   ```bash
   mvn tomcat7:run
   ```

5. **Access the application**
   ```
   http://localhost:8080/blog/
   ```

## Database Setup

### MySQL Connection Details (Local)
- **Host**: localhost
- **Port**: 3306
- **Database**: blog_db
- **User**: root
- **Password**: (your MySQL password)

### Azure MySQL Connection
- Set environment variables:
  - `DB_URL`: Connection string
  - `DB_USER`: Database username
  - `DB_PASSWORD`: Database password

## API Endpoints

### List Blog Posts
```
GET /blog/list
```
Returns JSON array of all blog posts

### Get Single Blog Post
```
GET /blog/details?id=1
```
Returns JSON object of a specific blog post

### Create Blog Post
```
POST /blog/create
Parameters: title, content, author
```

### Update Blog Post
```
PUT /blog/edit
POST /blog/edit?_method=PUT
Parameters: id, title, content, author
```

### Delete Blog Post
```
DELETE /blog/delete?id=1
POST /blog/delete?id=1&_method=DELETE
```

## Azure Deployment

See [AZURE_DEPLOYMENT.md](./AZURE_DEPLOYMENT.md) for detailed instructions on deploying to Azure.

Quick deployment:
```bash
# Build
mvn clean package

# Deploy to Azure App Service
az webapp deployment source config-zip \
  --resource-group YourResourceGroup \
  --name YourAppName \
  --src target/personal-blog-1.0.0.war
```

## Configuration

### Environment Variables

Set these for production/Azure deployment:

```properties
DB_URL=jdbc:mysql://localhost:3306/blog_db
DB_USER=blogadmin
DB_PASSWORD=yourpassword
```

## Features in Detail

### Create Posts
- Write new blog posts with title, content, and author name
- Posts automatically timestamped upon creation
- Real-time validation and feedback

### View Posts
- Browse all blog posts in a card-based grid layout
- See post previews and metadata
- Responsive design adapts to any screen size

### Read Full Post
- Click "Read More" to view full post details
- See creation and update timestamps
- Edit or delete directly from detail view

### Edit Posts
- Click "Edit" button to modify any post
- Modal form with current content pre-filled
- Automatic update timestamp

### Delete Posts
- Remove posts you no longer want
- Confirmation dialog to prevent accidental deletion

## Styling & Customization

The application uses CSS variables for easy theming:

```css
:root {
    --primary-color: #2c3e50;
    --secondary-color: #3498db;
    --success-color: #27ae60;
    --danger-color: #e74c3c;
}
```

Modify these in [src/main/webapp/css/style.css](src/main/webapp/css/style.css) to customize colors.

## Performance Tips

1. **Database Indexing** - Indexes on `created_at` and `updated_at` for faster queries
2. **Pagination** - Consider adding pagination for large post counts
3. **Caching** - Implement Redis caching for frequently accessed posts
4. **CDN** - Use Azure CDN for static assets in production

## Security Considerations

- Input validation on all fields
- SQL injection prevention via PreparedStatements
- XSS protection via HTML escaping
- HTTPS recommended for all deployments
- Consider adding authentication for post creation

## Troubleshooting

### Database Connection Error
```
Error: Failed to connect to database
```
- Verify MySQL is running
- Check connection parameters in DatabaseConnection.java
- Ensure database and tables exist

### Port Already in Use
```
Port 8080 is already in use
```
- Change port in pom.xml tomcat7 plugin configuration
- Or kill the process using the port

### Deployment Issues
- Check Azure App Service logs
- Verify environment variables are set
- Ensure WAR file was built correctly
- Check firewall rules for database access

## Development Roadmap

- [ ] User authentication
- [ ] Blog categories/tags
- [ ] Comments system
- [ ] Search functionality
- [ ] Rich text editor
- [ ] Image upload support
- [ ] API rate limiting
- [ ] Admin dashboard

## Contributing

Feel free to fork and submit pull requests for any improvements.

## License

This project is open source and available under the MIT License.

## Support

For issues or questions:
1. Check the AZURE_DEPLOYMENT.md file
2. Review the code comments
3. Check Azure App Service logs
4. Verify database connections and permissions

---

**Happy Blogging!** 🚀
