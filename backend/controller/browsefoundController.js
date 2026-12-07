const Reportfound = require("../models/reportfoundSchema")

const browsefounditems = async(req,res,next)=>{
    try{
        const users = await Reportfound.find()
        res.status(200).json({
            success: true,
            message: "Found Reports Fetched",
            data: users
        })
    }
    catch(error){
        next(error)
        
    }
}

module.exports = {browsefounditems}