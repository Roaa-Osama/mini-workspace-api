# Mini Workspace API

A simple RESTful API for managing users, workspaces, and tasks. This project demonstrates basic backend API development concepts such as routing, validation, error handling, and API testing.

---

## 🛠 Tech Stack

- **JavaScript** – Core programming language
- **Node.js** – Runtime environment
- **Express.js** – Web framework for building the REST API
- **Local In-Memory Storage** – Data is stored locally (no external database)
- **Postman** – Used for testing and interacting with API endpoints

---

## 📦 Features

### Users
- Add new users
- View all users

### Workspaces
- Create new workspaces
- View all workspaces
- Assign users to workspaces

### Tasks
- Create tasks within a workspace
- View tasks by workspace
- Update task completion status (completed / pending)

### Summary
- View overall counts of:
  - Users
  - Workspaces
  - Tasks
  - Completed vs Pending tasks

### Basic validation and error handling

---

## 🚀 Setup

1️⃣ Install Dependencies: npm install

2️⃣ Run the Server:
node app.js
Server will start on:
http://localhost:3000

## 🔗 API Endpoints

### Users

* `POST /users` → Add a new user
* `GET /users` → View all users

### Workspaces

* `POST /workspaces` → Create a workspace
* `GET /workspaces` → View all workspaces
* `POST /workspaces/:id/users` → Add a user to a workspace

### Tasks

* `POST /tasks` → Add a new task
* `GET /tasks?workspaceId=` → View tasks by workspace
* `PATCH /tasks/:id` → Update task completion status

### Summary

* `GET /summary` → Get an overview of users, workspaces, tasks, and completion status

---

## 🧪 Testing with Postman

Steps to Test:
1. Open Postman.
2. Create a new HTTP Request.
3. Choose the request method (GET, POST, PATCH).
4. Enter the API URL (e.g., http://localhost:3000/users).
5. For POST/PATCH: Select Body → raw → JSON then Add request data.
6. Click Send to view the response.

Postman allows easy testing without building a frontend interface.

---

## 📌 Notes

* Data is stored locally in memory and will reset when the server restarts.
* Basic validation and error handling are implemented to ensure reliable API behavior.

### 📸 Some Screenshots
![alt text](<Screenshot (27).png>) 
![alt text](<Screenshot (28).png>) 
![alt text](<Screenshot (29).png>) 
![alt text](<Screenshot (30).png>) 
![alt text](<Screenshot (31).png>) 
![alt text](<Screenshot (32).png>) 
![alt text](<Screenshot (33).png>) 
![alt text](<Screenshot (34).png>) 
![alt text](<Screenshot (35).png>)