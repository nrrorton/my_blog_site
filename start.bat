@echo off
cd /d %~dp0
set "DB_URL=jdbc:mysql://localhost:3306/blog_db"
set "DB_USER=root"
set "DB_PASSWORD=Soliloquy5da3c5!"
mvn tomcat7:run
