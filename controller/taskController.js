
const { searchHandler, filterHandler, sortHandler, paginationHandler } = require("../handler")



const task_get = async (req, res, next) => {
    try {
        const { search, completed, sort, page, limit } = req.query

        let filter = {}

        searchHandler(filter, search)

        const isValidFilter = filterHandler(filter, completed, res)
        if (!isValidFilter) return

        const sortOption = sortHandler(sort, res)
        if (!sortOption) return

        const data = await paginationHandler(filter, sortOption, page, limit)

        res.status(200).json({
            success: true,
            pagination: {
                page: data?.page,
                limit: data?.limit,
                length: data?.totalTasks,
            },
            data: data?.task
        })
    } catch (error) {
        next(error)
    }
}

const task_get_id = async (req, res, next) => {
    try {
        const data = await Task.findById(req.params.id)
        console.log(data, "res")

        res.status(200).json({
            success: true,
            length: data?.length,
            data
        })
    } catch (error) {
        next(error)
    }
}

const task_post = async (req, res, next) => {

    try {
        const data = await Task.create(req.body)
        res.status(200).json({
            success: true,
            length: data?.length,
            data
        })
    } catch (error) {
        next(error)
    }
}

const task_put = async (req, res, next) => {

    try {
        const { title, description, completed } = req.body

        if (!title) {
            return res.status(400).json({
                status: "failed",
                error: "Title not found"
            })
        }

        const data = await Task.findByIdAndUpdate(
            req.params.id,
            {
                title,
                description: description ?? "",
                completed: completed ?? false
            },
            {
                new: true,
                runValidators: true
            }
        )
        console.log(data, "data")

        if (!data) {
            return res.json({
                status: "failed",
                error: "Task not found"
            })
        }

        res.status(200).json(data)
    } catch (error) {
        next(error)
    }
}

const task_patch = async (req, res, next) => {
    try {
        const { title, description, completed } = req.body

        let updates = {}

        if (title !== undefined) {
            if (!title || title.trim() === "") {
                return res.status(400).json({
                    status: "failed",
                    error: "Title not found"
                })
            }
            updates.title = title
        }


        if (description !== undefined) updates.description = description
        if (completed !== undefined) updates.completed = completed

        const data = await Task.findByIdAndUpdate(
            req.params.id,
            {
                $set: updates
            },
            {
                new: true,
                runValidators: true
            }
        )
        console.log(data, "data")

        if (!data) {
            const error = new Error("Task not found");
            error.status = 404;
            throw error;
        }

        res.status(200).json(data)
    } catch (error) {
        next(error)
    }
}

const task_delete = async (req, res, next) => {
    try {

        const { id } = req.params

        const data = await Task.findByIdAndDelete(id)

        if (!data) {
            return res.json({
                status: "failed",
                error: "Task not found"
            })
        }

        res.status(200).json({ message: 'Task deleted successfully' });

    } catch (error) {
        next(error)
    }
}


module.exports = {
    task_get,
    task_post,
    task_put,
    task_patch,
    task_delete,
    task_get_id
}