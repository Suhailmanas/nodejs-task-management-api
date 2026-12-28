


const task_validate = (req, res, next) => {
    try {
        if (Array.isArray(req.body)) {

            if (req.body.length === 0) {
                return res.status(400).json({ error: "Task shouldn't be empty" })
            }

            for (const task of req.body) {
                if (task.title.trim() === "" || !task.title) {
                    return res.status(400).json({ status: "failed", error: "Title is required" })
                }
            }
        } else {
            if (!req.body || !req.body.title || req.body.title.trim() === "") {
                return res.status(400).json({ status: "failed", error: "Title is required" })
            }
        }

        next()
    } catch (error) {
        next(error)
    }
}

module.exports = task_validate