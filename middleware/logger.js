

const task_logger = (req, res, next) => {
    try {
        console.log("The current url is: ", req.url, " The current HTTP method is: ", `"${req.method}"`, " The current Date/Time is: ", Date.now())
        next()
    } catch (error) {
        next(error)
    }
}

module.exports = task_logger