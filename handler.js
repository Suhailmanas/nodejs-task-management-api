const Task = require("./model/taskModel")

const MAX_LIMIT = 5

const safeSearch = (search) => {
    return search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const searchHandler = (filter, search) => {
    if (typeof search === "string" && search.trim()) {
        const final = safeSearch(search.trim())
        filter.$or = [
            { title: { $regex: final, $options: 'i' } },
            { description: { $regex: final, $options: 'i' } }
        ]
    }
}

const filterHandler = (filter, completed, res) => {
    if (completed === undefined) return true

    if (completed === "true" || completed === "false") {
        filter.completed = completed === "true"
        return true
    }

    res.status(400).json({
        success: false,
        error: "Invalid value for filter. Use Boolean value only."
    })
    return false
}

const sortHandler = (sort, res) => {
    if (sort === undefined || sort === "desc") {
        return { createdAt: -1 }
    }
    if (sort === "asc") {
        return { createdAt: 1 }
    }

    res.status(400).json({
        success: false,
        error: "Invalid sort parameter. Use 'asc' or 'desc'."
    })
    return null
}

const paginationHandler = async (filter, sortOption, page, limit) => {
    const reqPage = Math.max(1, parseInt(page, 10) || 1)
    const reqLimit = Math.min(MAX_LIMIT, Math.max(1, parseInt(limit, 10) || 5))

    const skip = (reqPage - 1) * reqLimit

    const [Tasks, TotalTasks] = await Promise.all([
        Task.find(filter).sort(sortOption).skip(skip).limit(reqLimit),
        Task.countDocuments(filter)
    ])

    return {
        task: Tasks,
        totalTasks: TotalTasks,
        limit: reqLimit,
        page: reqPage
    }
}

module.exports = {
    searchHandler,
    filterHandler,
    sortHandler,
    paginationHandler
}