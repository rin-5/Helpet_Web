# Helpet (Web)
The Web version of Helpet, a website designed to help owners with getting information for their little critters without having to do multiple searches to make sure that the information you get is safe.
This webpage is still on a prototyped version, as the connection to the database and other things haven't been added yet.

## Prerequisites
To run this project, you'll need:
- MySQL and Tomcat installed (Use of XAMPP is recommended!)
- An IDE (IntelliJ IDEA Community is highly recommended)
## How To Install (IntelliJ IDEA)
This tutorial was made with IntelliJ IDEA in mind. The Spring Application running method should change depending on what your IDE is, so if you're going to use any other IDE, please check how to run Spring apps there.
In order to install this project, make sure to open a Git Terminal (Or your terminal of choice) on a folder, and type in
```
git clone https://github.com/rin-5/Helpet_Web.git
```

With this, you'll have the project installed with all its necessary dependencies.
Before you run the frontend, you ***need*** to run the backend beforehand.
### Step 1: Running the Database
First, ensure that MySQL is running and open a terminal. In this case, we'll be using XAMPP's MySQL/MariaDB incorporated terminal.
Grab the route of the SQL file you have saved in ``{your route goes here}\Helpet-Web\Helpet_Web\backend\src\main\resources\db\migration\helpet_db_v2.sql``.
Then, on the MySQL terminal, input the following command:
```
mysql -u root
```
Once you're in, create a database named "helpet":
```
CREATE DATABASE IF NOT EXISTS helpet;
```
Leave the MariaDB monitor by typing exit, and once that's done, input in the terminal the following commands:
```
mysql -u root -p helpet < "{your route goes here}\Helpet-Web\Helpet_Web\backend\src\main\resources\db\migration\helpet_db_v2.sql"
```
If all goes well, you'll have a database saved as "helpet".

### Step 2: Running the Springboot backend
Then, while your database is running, you need to run the Springboot web server. It runs on a Tomcat port. 
Without getting into any more technicalities, you launch it by opening the project (in the root folder, which coincidentally is this one!) in an IDE.

Click on backend/src/main/java/com.ieselrincon.jvr.Helpet/HelpetApplication.java and install the latest JDK version (for example, 27) in the message popup that will appear on your screen.
Wait until it installs, and right-click the file, and select Run "HelpetApplication.main()" to execute the application.
If all goes well, you should have the HelpetApplication running.

### Step 3: Running the Angular Website
There are two different ways to run the website:

### 3.1. Development Version
Navigate to the Angular folder (The trailing slashes will be \ or / depending on if you use Windows or Unix-based systems):
```
cd .\frontend\Helpet
```
And then, install the dependencies with npm:
```
npm install
```
To run the Angular project, you'll need to have this:
```
ng serve
```
And, the website will open at [http:/localhost:4200](http:/localhost:4200). There, you can navigate through the website via the footer or the header.

This version is very heavy on resources, as Angular has several tools that bring down performance scores like Lighthouse's, and it also does not load any Service Workers.
In order to run the PWA and the most optimal version, you have to *build* the application.

### 3.2. Building the Application
Navigate to the Angular folder (The trailing slashes will be \ or / depending on if you use Windows or Unix-based systems):
```
cd .\frontend\Helpet
```
Install the dependencies with npm.
```
npm install
```
After this, build the app.
```
npm run build
```
This builds the optimized version of the website with the PWA incorporated:
```
npm run build
```
Finally, you need to run the production version of the app:
```
npm run start:prod
```

## (Backend) System Description
The backend was made using Java with Spring Boot as the framework.
It works by serving a Spring Web application on port 8080 via Tomcat, and uses WebSecurity and a tokenized Cookie authentication system. 
This is used to secure the page and ensure that all CRUD operations save for Read are done only if the request contains a valid token.

The backend connects to a pre-existing MySQL database called "helpet", as can be seen in the installation guide above this.

## Entity-Relationship Schematics (in Spanish)
![ER](assets/diagrama_ER.jpg)

## UML Schematics (in Spanish)
![UML](assets/Helpet_UML.jpg)

## Usage Cases (in Spanish)
![Usage Cases](assets/casos_uso.png)

## How do I use the page??
In the assets/ folder, you can find a PDF titled [AEDT_Manual_usuario](./assets/AEDT_Manual_Usuario.pdf). It's in Spanish, but read it if you need help in using the page.

## Screencaps
![Home Screen](assets/sc1.png)
![Article View](assets/sc2.png)

## This project was made with...
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?logo=springboot&logoColor=white)
![Angular v22](https://img.shields.io/badge/Angular-22-DD0031?style=flat&logo=angular&logoColor=white)
![Java 21+](https://img.shields.io/badge/Java-21+-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
