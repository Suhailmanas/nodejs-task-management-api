


const router = require("express")
const { task_get, task_post, task_put, task_patch, task_delete } = require("../controller/taskController")
const task_validate = require("../middleware/validateTask")
const task_logger = require("../middleware/logger")

const taskRouter = router.Router()

taskRouter.use(task_logger)

taskRouter.get("/api/tasks", task_get)
taskRouter.post("/api/tasks", task_post)
taskRouter.put("/api/tasks/:id",task_put, task_put)
taskRouter.patch("/api/tasks/:id", task_patch)
taskRouter.delete("/api/tasks/:id", task_delete)

module.exports = taskRouter