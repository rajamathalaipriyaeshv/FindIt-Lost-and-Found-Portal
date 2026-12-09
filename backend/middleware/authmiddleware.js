const jwt = require("jsonwebtoken")
const User = require("../models/userSchema")

const authmiddleware = async(req,res,next)=>{
    try{
        const authhead = req.headers.authorization;
        if(!authhead || !authhead.startsWith("Bearer ")){
            return res.status(401).json({
                success: false,
                message: "Access Denied"
            })
        }
        const token = authhead.split(" ")[1]
        if(!token){
            return res.status(401).json({
                success: false,
                message: "Access Denied"
            })
        }
        const decode = jwt.verify(token,process.env.JWT_SECRET)
        const user = await User.findById(decode.id).select("_id role")

        if(!user){
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        req.user={
            id: user._id,
            role: user.role
        }

        next()
    }
    catch(error){

        if(error.name === "TokenExpiredError" || error.name === "JsonWebTokenError"){
            return res.status(401).json({
                success: false,
                message: "Invalid or Expired Token"
            })
        }

        return res.status(500).json({
            success: false,
            message: "Authentication Failed"
        })
    }
}

module.exports = authmiddleware