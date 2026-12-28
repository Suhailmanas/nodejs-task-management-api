

const errorHandler = async(err, req, res, next) => {
    console.error(err.stack, "stackkkk")

    if(err.name === "CastError"){
        return res.status(400).json({
            success: false,
            message: "Invalid ID Format"
        })
    }

    const statusCode = err.status || 500
    res.status(statusCode).json({
        error: err.message || "Something broke!"
    })
}

module.exports = errorHandler