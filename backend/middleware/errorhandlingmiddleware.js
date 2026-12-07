const errorhandling = (err,req,res,next)=>{
    const statuscode = err.statusCode() || 500
    res.status(statuscode).json({
        success: true,
        message: err.message || "Internal Server Error"
    })
}

module.exports = errorhandling