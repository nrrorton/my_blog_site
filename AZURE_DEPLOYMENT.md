# Azure Deployment Guide for Personal Blog Application

## Prerequisites
- Azure subscription
- Java 11 or higher installed locally
- Maven installed (mvn command available)

## Azure Services Needed
This application requires:
1. **Azure App Service** - To host the Java web application
2. **Azure Database for MySQL** - For blog post storage
3. **Storage Account** (optional) - For file backups

## Deployment Steps

### 1. Build the Application Locally
```bash
cd your_blog_project
mvn clean package
```
This creates a WAR file in `target/personal-blog-1.0.0.war`

### 2. Create Azure Resources

#### A. Create Resource Group
```bash
az group create --name BlogResourceGroup --location eastus
```

#### B. Create Azure Database for MySQL
```bash
az mysql server create \
  --resource-group BlogResourceGroup \
  --name blogdataserver \
  --location eastus \
  --admin-user blogadmin \
  --admin-password YourSecurePassword123! \
  --sku-name B_Gen5_1 \
  --storage-size 51200 \
  --version 5.7
```

#### C. Configure MySQL Firewall and Create Database
```bash
# Allow Azure services
az mysql server firewall-rule create \
  --resource-group BlogResourceGroup \
  --server-name blogdataserver \
  --name AllowAzureServices \
  --start-ip-address 0.0.0.0 \
  --end-ip-address 0.0.0.0

# Create database
mysql -h blogdataserver.mysql.database.azure.com -u blogadmin@blogdataserver -p
> CREATE DATABASE blog_db;
> EXIT;
```

Import the schema:
```bash
mysql -h blogdataserver.mysql.database.azure.com -u blogadmin@blogdataserver -p blog_db < database/schema.sql
```

#### D. Create App Service Plan and App Service
```bash
# Create App Service Plan (Linux, Java 11)
az appservice plan create \
  --name BlogServicePlan \
  --resource-group BlogResourceGroup \
  --sku B1 \
  --is-linux

# Create App Service
az webapp create \
  --resource-group BlogResourceGroup \
  --plan BlogServicePlan \
  --name myblogapp \
  --runtime "JAVA:11-java11"
```

### 3. Configure Environment Variables
Set database connection parameters:
```bash
az webapp config appsettings set \
  --resource-group BlogResourceGroup \
  --name myblogapp \
  --settings \
    DB_URL="jdbc:mysql://blogdataserver.mysql.database.azure.com:3306/blog_db?serverTimezone=UTC&useSSL=true&requireSSL=false" \
    DB_USER="blogadmin@blogdataserver" \
    DB_PASSWORD="YourSecurePassword123!" \
    WEBSITES_PORT=8080
```

### 4. Deploy Application
```bash
# Using Azure CLI ZIP deployment
az webapp deployment source config-zip \
  --resource-group BlogResourceGroup \
  --name myblogapp \
  --src target/personal-blog-1.0.0.war
```

OR using Maven Extension for Azure:
```bash
mvn azure-webapp:deploy
```

### 5. Monitor Deployment
```bash
# Check status
az webapp show --resource-group BlogResourceGroup --name myblogapp

# View logs
az webapp log tail --resource-group BlogResourceGroup --name myblogapp
```

## Azure CLI Installation (if not already installed)

### Windows:
```bash
# Using Chocolatey
choco install azure-cli

# OR download installer from:
# https://aka.ms/installazurecliwindows
```

### macOS:
```bash
brew install azure-cli
```

### Linux:
```bash
curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash
```

## Access Your Blog
After successful deployment, access your application at:
```
https://myblogapp.azurewebsites.net/blog/
```

## Using the Web GUI Instead

If you prefer not to use CLI commands, you can use the Azure Portal:

1. **Go to Azure Portal** (https://portal.azure.com)
2. **Create Resource** → Search for "App Service"
3. **Create** a new App Service with Java 11 runtime
4. **Create Resource** → Search for "Azure Database for MySQL"
5. **Create** a new MySQL database server
6. **Connect to MySQL** → Run the schema.sql file
7. **Configure Connection Strings** → Set environment variables in App Service settings
8. **Deploy** → Use Deployment Center to deploy from GitHub or local Git

## Troubleshooting

### Database Connection Issues
- Verify MySQL firewall allows connection from App Service
- Check environment variables are set correctly
- Ensure JDBC driver version in pom.xml is compatible with MySQL

### Application Won't Start
- Check Application Logs in Azure Portal
- Verify Java version is 11 or higher
- Ensure WAR file was built correctly with `mvn clean package`

### Performance Issues
- Scale up App Service Plan (Standard tier for production)
- Enable Azure CDN for static files (CSS, JS)
- Use Azure Cache for Redis for session management

## Additional Configuration Options

### Enable Custom Domain
```bash
az webapp config hostname add \
  --resource-group BlogResourceGroup \
  --webapp-name myblogapp \
  --hostname yourdomain.com
```

### Enable SSL Certificate
```bash
az webapp config ssl bind \
  --resource-group BlogResourceGroup \
  --name myblogapp \
  --certificate-thumbprint <thumbprint>
```

## Cost Estimation
- **App Service B1 Plan**: ~$10/month
- **MySQL Database B_Gen5_1**: ~$25/month
- **Total**: ~$35-50/month for small-scale deployment

For production deployments, consider upgrading to Standard or Premium tiers.
