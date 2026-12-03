# Student Management REST API

A backend REST API built with **Node.js, Express.js and MySQL**. It supports student registration and CRUD operations.

## 1. Requirements
- Node.js (LTS)
- MySQL Server (or XAMPP with MySQL)
- Postman
- VS Code (recommended)

## 2. Create the database
1. Start MySQL.
2. Open MySQL Workbench or phpMyAdmin.
3. Run the SQL script in `database/student_management_db.sql`.
4. The script creates `student_management_db` and its `students` table.

## 3. Configure the project
Open this project folder in VS Code and run:

```bash
npm install
```

Copy `.env.example` to a new file named `.env`. Update `DB_PASSWORD` with your MySQL password. Example:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=student_management_db
DB_PORT=3306
```

Do not upload `.env` to GitHub. It is excluded by `.gitignore`.

## 4. Start the server

Development mode (auto-restarts when files change):

```bash
npm run dev
```

Normal mode:

```bash
npm start
```

Expected terminal messages:

```text
MySQL database connected successfully.
Server running at http://localhost:5000
```

Open `http://localhost:5000` in a browser to check the server status.

## 5. API endpoints

Base URL: `http://localhost:5000/api/students`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/students` | Register a student |
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve one student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

### JSON body for POST and PUT

```json
{
  "name": "Deepak Rao",
  "email": "deepak@example.com",
  "department": "AI&DS",
  "year": 2
}
```

`year` must be a number from 1 to 6. Email addresses must be unique.

## 6. Test using Postman
1. Open Postman.
2. Select **Import** and choose `postman/Student_Management_API.postman_collection.json`.
3. Run `Register Student` first.
4. Run `Get All Students` and copy a returned student `id`.
5. Set the collection variable `studentId` to that ID.
6. Test `Get Student By ID`, `Update Student`, and finally `Delete Student`.

For POST and PUT, select **Body → raw → JSON** if creating requests manually.

## 7. Example success response

```json
{
  "success": true,
  "message": "Student registered",
  "data": {
    "id": 1,
    "name": "Deepak Rao",
    "email": "deepak@example.com",
    "department": "AI&DS",
    "year": 2
  }
}
```

## Features
- MySQL connection pool and startup connectivity check
- Create, read, update and delete student records
- Input validation and duplicate-email handling
- Parameterized SQL queries to reduce SQL injection risk
- Central error handling
- Ready-to-import Postman collection

## Project structure

```text
student-management-rest-api/
├── database/
│   └── student_management_db.sql
├── postman/
│   └── Student_Management_API.postman_collection.json
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── studentController.js
│   └── routes/
│       └── studentRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

No images are required for this REST API because it is a backend-only project.
