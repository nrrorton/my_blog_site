# Build and Deployment Configuration

## Local Development

### Build the application
```bash
mvn clean package
```

This creates: `target/personal-blog-1.0.0.war`

### Run locally
```bash
mvn tomcat7:run
```

The application will be available at: `http://localhost:8080/blog/`

## Docker Deployment (Optional)

If you want to containerize the application, create a Dockerfile:

```dockerfile
FROM tomcat:9-jre11
COPY target/personal-blog-1.0.0.war $CATALINA_HOME/webapps/blog.war
EXPOSE 8080
```

Build and run:
```bash
docker build -t personal-blog .
docker run -p 8080:8080 -e DB_URL="jdbc:mysql://host:3306/blog_db" personal-blog
```

## Azure Deployment Options

See AZURE_DEPLOYMENT.md for detailed Azure instructions.

## WAR File Deployment

To deploy on any Tomcat server:

1. Copy `target/personal-blog-1.0.0.war` to Tomcat's `webapps/` directory
2. Rename to `blog.war` or desired name
3. Restart Tomcat
4. Access at `http://yourserver:8080/blog/`

## Environment Variables

Configure these for your environment:

| Variable | Default | Purpose |
|----------|---------|---------|
| DB_URL | jdbc:mysql://localhost:3306/blog_db | Database connection URL |
| DB_USER | root | Database username |
| DB_PASSWORD | password | Database password |
| JAVA_OPTS | -Xmx512m | JVM options |
| WEBSITES_PORT | 8080 | Port for Azure App Service |

## Monitoring

### Local
```bash
# View Tomcat logs
tail -f $CATALINA_HOME/logs/catalina.out
```

### Azure
```bash
# Stream logs
az webapp log tail -g YourResourceGroup -n YourAppName

# List recent deployments
az webapp deployment list -g YourResourceGroup -n YourAppName
```

## Performance Optimization

### Enable Gzip Compression
In web.xml, add servlet filter:

```xml
<filter>
    <filter-name>GzipFilter</filter-name>
    <filter-class>org.apache.catalina.filters.CompressionFilter</filter-class>
    <init-param>
        <param-name>compressionMinSize</param-name>
        <param-value>1024</param-value>
    </init-param>
</filter>
```

### Connection Pooling
Consider adding HikariCP or Apache DBCP for better database performance.

## Scaling

### For High Traffic (Azure)
1. Upgrade App Service Plan to Standard or Premium
2. Enable auto-scaling based on CPU/memory metrics
3. Consider Azure CDN for static assets
4. Implement statement caching in JDBC connections
