----Task Management REST API----

A RESTful API built using Node.js, Express.js, and MongoDB to manage tasks efficiently.

This application allows users to create, retrieve, update, delete, search, filter, sort, and paginate tasks through API endpoints.

It follows a modular project structure by separating routes, controllers, models, and middleware to keep the code organized and maintainable.

The project also includes centralized error handling, request validation, and MongoDB integration using Mongoose.




------Technologies Used-------

Node.js – JavaScript runtime environment.

Express.js – Backend framework for building REST APIs.

MongoDB – NoSQL database for storing tasks.

Mongoose – ODM for MongoDB schema definition and database operations.

dotenv – Managing environment variables.

Postman – API development and testing.

Git & GitHub – Version control and source code management.




--------Features--------

Create new tasks.

Retrieve all tasks.

Retrieve a task by ID.

Update existing tasks using PUT.

Partially update tasks using PATCH.

Delete tasks.

Search tasks by title and description.

Filter tasks by completion status.

Sort tasks by creation date.

Pagination with configurable page and limit.

Request validation.

Centralized error handling.

MongoDB database integration.




---------Folder Structure----------

task-management-api/
│
├── config/
│   └── db.js
│
├── controller/
│   └── taskController.js
│
├── middleware/
│   ├── errorMiddleware.js
│   ├── loggerMiddleware.js
│   └── validationMiddleware.js
│
├── models/
│   └── Task.js
│
├── routes/
│   └── taskRouter.js
│
├── .env
├── .gitignore
├── app.js
├── package.json
└── README.md





-----------Installation Instructions-------------

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/nodejs-task-management-api.git
```

**2. Navigate to the project directory**

```bash
cd nodejs-task-management-api
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file in the root directory and add your MongoDB connection string.

**5. Start the application**

```bash
node app.js
```

The server will start on:

```text
http://localhost:3000
```

## Environment Variable Setup

Create a `.env` file in the root directory.

```env
MONGODB_URL=mongodb+srv://<username>:<password>@<cluster-url>/<database-name>
```

Replace the placeholders with your MongoDB Atlas credentials and database details.

**Note:** Never commit your `.env` file or expose your database credentials in a public repository.

Add the following to your `.gitignore`:

```text
node_modules/
.env
```




----------API Endpoint Documentation------------

Base URL:

```text
http://localhost:3000
```

### 1. Create a Task

- **Method:** POST
- **Endpoint:** `/api/tasks`
- **Description:** Creates a new task.

Request Body:

```json
{
  "title": "Learn Node.js",
  "description": "Learn Express and MongoDB",
  "completed": false
}
```

### 2. Get All Tasks

- **Method:** GET
- **Endpoint:** `/api/tasks`
- **Description:** Retrieves all tasks.

**Supported Query Parameters:**

| Parameter | Description | Example |
|---|---|---|
| search | Search by title or description | `search=Node` |
| completed | Filter by completion status | `completed=false` |
| sort | Sort by creation date | `sort=asc` or `sort=desc` |
| page | Page number | `page=1` |
| limit | Number of tasks per page | `limit=5` |

Example:

```text
GET /api/tasks?search=Node&completed=false&sort=desc&page=1&limit=5
```

### 3. Get Task By ID

- **Method:** GET
- **Endpoint:** `/api/tasks/:id`
- **Description:** Retrieves a specific task using its MongoDB ObjectId.

Example:

```text
GET /api/tasks/677abc123456789012345678
```

### 4. Update a Task

- **Method:** PUT
- **Endpoint:** `/api/tasks/:id`
- **Description:** Updates the task with the provided replacement data.

Request Body:

```json
{
  "title": "Learn Express.js",
  "description": "Complete REST API development",
  "completed": true
}
```

### 5. Partially Update a Task

- **Method:** PATCH
- **Endpoint:** `/api/tasks/:id`
- **Description:** Updates only the specified task fields.

Request Body:

```json
{
  "completed": true
}
```

### 6. Delete a Task

- **Method:** DELETE
- **Endpoint:** `/api/tasks/:id`
- **Description:** Deletes a task using its MongoDB ObjectId.

Example:

```text
DELETE /api/tasks/677abc123456789012345678
```

## Example API Requests and Responses

The following examples illustrate the expected API behavior.

### 1. Create a Task

**Request:**

```http
POST /api/tasks
Content-Type: application/json
```

```json
{
  "title": "Learn Node.js",
  "description": "Practice backend development",
  "completed": false
}
```

**Example Response — 201 Created:**

```json
{
  "_id": "677abc123456789012345678",
  "title": "Learn Node.js",
  "description": "Practice backend development",
  "completed": false,
  "createdAt": "2026-12-28T10:00:00.000Z",
  "updatedAt": "2026-12-28T10:00:00.000Z"
}
```

### 2. Get All Tasks

**Request:**

```http
GET /api/tasks
```

**Example Response — 200 OK:**

```json
[
  {
    "_id": "677abc123456789012345678",
    "title": "Learn Node.js",
    "description": "Practice backend development",
    "completed": false
  }
]
```

### 3. Get Task By ID

**Request:**

```http
GET /api/tasks/677abc123456789012345678
```

**Example Response — 200 OK:**

```json
{
  "_id": "677abc123456789012345678",
  "title": "Learn Node.js",
  "description": "Practice backend development",
  "completed": false
}
```

### 4. Update a Task

**Request:**

```http
PUT /api/tasks/677abc123456789012345678
```

```json
{
  "title": "Learn Express.js",
  "description": "Build REST APIs",
  "completed": true
}
```

**Example Response — 200 OK:**

```json
{
  "_id": "677abc123456789012345678",
  "title": "Learn Express.js",
  "description": "Build REST APIs",
  "completed": true
}
```

### 5. Partially Update a Task

**Request:**

```http
PATCH /api/tasks/677abc123456789012345678
```

```json
{
  "completed": true
}
```

**Example Response — 200 OK:**

```json
{
  "_id": "677abc123456789012345678",
  "title": "Learn Express.js",
  "description": "Build REST APIs",
  "completed": true
}
```

### 6. Delete a Task

**Request:**

```http
DELETE /api/tasks/677abc123456789012345678
```

**Example Response — 200 OK:**

```json
{
  "message": "Task deleted successfully"
}
```

### Error Responses

| Status Code | Description |
|---|---|
| 400 | Invalid ObjectId or validation error |
| 404 | Task not found |
| 500 | Internal server error |

Example — Invalid Task ID:

```json
{
  "success": false,
  "message": "Invalid task ID format"
}
```

Example — Task Not Found:

```json
{
  "success": false,
  "message": "Task not found"
}
```