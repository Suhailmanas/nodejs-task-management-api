

require("dotenv").config()

const taskRouter = require("./router/taskRouter")
const errorHandler = require("./middleware/errorHandler")
const express = require('express');
const app = express();
const Mongoose = require("mongoose")


app.use(express.json())

app.use(taskRouter)
app.use(errorHandler)
console.log('URI:', process.env.MONGODB_URI);

Mongoose.connect(process.env.MONGODB_URI).then(() => {
    console.log('Server is running on port 3000 1');
    app.listen(3000, (data) => {
        console.log('Server is running on port 3000');
    })
}).catch((err) => {
    console.error('MongoDB connection error:', err);
});


