const ratelimit = require("express-rate-limit")
const limit = ratelimit({
    windowMs: 1*60*1000,
    limit: 10,
    message:{
        success: false,
        message: "Too many requests"
    },
    standardHeaders: "draft-8",
    legacyHeaders: false
})

module.exports = limit