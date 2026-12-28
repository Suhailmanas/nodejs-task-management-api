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