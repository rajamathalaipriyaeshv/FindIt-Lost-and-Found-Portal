const Reportlost = require("../models/reportlostSchema")

const browselostitems = async(req,res,next)=>{
    try{
        const users = await Reportlost.find()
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

module.exports = {browselostitems}