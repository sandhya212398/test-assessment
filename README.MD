
📘 Task Manager API

A complete backend API for managing user tasks, built using Node.js, Express.js, PostgreSQL, Sequelize ORM, JWT Authentication, and Validation.
Users can register, log in, and perform CRUD operations on tasks with filtering, sorting, and pagination.


---

-- Features

Authentication

User Registration

User Login

JWT-based authentication

Password hashing using bcrypt

Protected routes for tasks

Task Management (CRUD)

Create Task

Get All Tasks

Get Task by ID

Update Task

Delete Task

Filter tasks by:

priority → Low, Medium, High

status → Pending, In Progress, Done

Sort tasks by:

createdAt

priority

Pagination

Example:

GET /tasks?page=1&limit=10
---

📁 Folder Structure

src/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   └── taskController.js
├── middleware/
│   ├── authMiddleware.js
│   └── errorMiddleware.js
├── models/
│   ├── User.js
│   └── Task.js
├── routes/
│   ├── authRoutes.js
│   └── taskRoutes.js
├── validation/
│   ├── authValidation.js
│   └── taskValidation.js
├── app.js
└── server.js


Create a .env file in the root directory:

PORT=4000

# PostgreSQL Database Configuration
DB_HOST=localhost
DB_NAME=taskdb
DB_USER=postgres
DB_PASSWORD=yourpassword


---


npm start

If successful, you should see:

PostgreSQL Connected Successfully
All Models Synced
Server running on port 4000



Register User

POST /users/register

Request Body:

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456"
}


---

Login User

POST /users/login

Request Body:

{
  "email": "john@example.com",
  "password": "123456"
}

Response:

{
  "token": "jwt-token-here",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}


Create Task

POST /tasks

Request Body:

{
  "title": "Submit assignment",
  "description": "Finish Node.js project",
  "priority": "High",
  "status": "Pending"
}


---

Get All Tasks

GET /tasks

Supports query parameters:

?page=1
&limit=10
&status=Pending
&priority=High
&sortBy=createdAt
&sortOrder=DESC


---

Get Single Task

GET /tasks/:id


---

Update Task

PUT /tasks/:id

Request Body (any field optional):

{
  "priority": "Medium",
  "status": "In Progress"
}


---

Delete Task

DELETE /tasks/:id

5. Start command:

npm start

6. Deploy


--Tech Stack used

Node.js

Express.js

PostgreSQL

Sequelize ORM

JWT Authentication

bcryptjs

express-validator

Nodemon

