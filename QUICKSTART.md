# Quick Start Guide

## 🚀 Get Your Blog Running in 5 Minutes

### Step 1: Prerequisites Check
Make sure you have installed:
- Java 11+ (`java -version`)
- Maven 3.6+ (`mvn -version`)  
- MySQL 5.7+ (`mysql --version`)

### Step 2: Set Up Local Database
```bash
# Login to MySQL
mysql -u root -p

# Execute the schema
mysql -u root -p < database/schema.sql

# Verify
mysql -u root -p -e "USE blog_db; SELECT * FROM blog_posts;"
```

### Step 3: Build the Application
```bash
# From project root
mvn clean package

# Should see: BUILD SUCCESS
```

### Step 4: Run Locally
```bash
mvn tomcat7:run

# Output shows: 
# [INFO] Starting Tomcat on http://localhost:8080/blog/
```

### Step 5: Open in Browser
```
http://localhost:8080/blog/
```

✅ **Done!** Your blog is now running locally.

---

## 📝 First Time Using the App

1. **View Posts** - See the sample blog posts included with the database
2. **Create Post** - Click "Create New Post" and fill in the form
3. **Edit Post** - Click "Edit" on any post to modify it
4. **Delete Post** - Click "Delete" to remove a post

---

## 🔧 Troubleshooting Local Development

### Port 8080 Already in Use
```bash
# Change port in pom.xml:
# Find: <port>8080</port>
# Change to: <port>9090</port>
#
# Then: mvn tomcat7:run -DskipTests
```

### Database Connection Fails
Check `src/main/java/com/blog/util/DatabaseConnection.java`:
- Make sure DB_URL matches your MySQL setup
- Verify username and password
- Ensure `blog_db` database exists

### Java Version Error
```bash
# Install Java 11 and set JAVA_HOME
# macOS: 
export JAVA_HOME=$(/usr/libexec/java_home -v 11)

# Windows:
# Set JAVA_HOME in Environment Variables
```

---

## 📦 Project Layout

```
my_blog/
├── src/main/java/com/blog/     ← Java code
│   ├── servlet/                ← Request handlers (GET, POST, PUT, DELETE)
│   ├── dao/                    ← Database access (CRUD operations)
│   ├── model/                  ← BlogPost class
│   └── util/                   ← Database connection utility
├── src/main/webapp/            ← Web files
│   ├── index.html              ← Main page
│   ├── css/style.css           ← Styling
│   ├── js/app.js               ← JavaScript logic
│   └── WEB-INF/web.xml         ← Servlet configuration
├── database/schema.sql         ← Database setup
├── pom.xml                     ← Maven dependencies
└── README.md                   ← Full documentation
```

---

## 🚀 Deploy to Azure

**See [AZURE_DEPLOYMENT.md](./AZURE_DEPLOYMENT.md) for complete instructions**

Quick version:
```bash
# 1. Build for production
mvn clean package -DskipTests

# 2. Create Azure resources (via Portal or CLI)
# 3. Set environment variables in App Service:
#    DB_URL, DB_USER, DB_PASSWORD

# 4. Deploy WAR file
az webapp deployment source config-zip \
  -g YourResourceGroup \
  -n YourAppName \
  --src target/personal-blog-1.0.0.war

# 5. Access at: https://yourappname.azurewebsites.net/blog/
```

---

## 📚 Key Features

| Feature | How to Use |
|---------|-----------|
| **Create** | Fill form → Click "Create Post" |
| **Read** | Click "Read More" on any post |
| **Update** | Click "Edit" → Modify → Click "Update Post" |
| **Delete** | Click "Delete" → Confirm deletion |

---

## 🔐 Security Tips

- Use strong MySQL password for production
- Enable HTTPS on Azure (automatic with App Service)
- Set environment variables for database credentials
- Consider adding authentication for post creation (future feature)
- Never commit `.env` files or passwords to version control

---

## 💡 Next Steps

1. ✅ **Local Testing** - Run the app locally first
2. ✅ **Customize** - Edit CSS colors in `css/style.css`
3. ✅ **Add Data** - Create real blog posts
4. ✅ **Deploy** - Follow AZURE_DEPLOYMENT.md
5. ✅ **Monitor** - Check Azure logs via Portal

---

## 📞 Need Help?

1. **Local issues?** Check the application logs in terminal
2. **Database issues?** Run `mysql -u root -p -e "SELECT * FROM blog_db.blog_posts;"`
3. **Azure issues?** Check App Service → Diagnostics → Application logs
4. **Code questions?** Review comments in Java source files

---

## 🎉 Deployment Checklist

- [ ] All Java files compile without errors
- [ ] WAR file created successfully (`target/personal-blog-1.0.0.war`)
- [ ] Tested locally and working
- [ ] Database schema imported on Azure
- [ ] Environment variables set in App Service
- [ ] WAR file deployed to Azure
- [ ] Application accessible via Azure URL
- [ ] Blog posts CRUD operations working on Azure

---

**You're all set! Start building your blog empire! 🎯**
