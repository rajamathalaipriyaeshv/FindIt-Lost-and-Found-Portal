const Reportlost = require("../models/reportlostSchema")

const browselostitems = async(req,res)=>{
    try{
        const users = await Reportlost.find()
        res.status(200).json({
            success: true,
            message: "Found Reports Fetched",
            data: users
        })
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: "Failed to fetch",
        })
    }
}

module.exports = {browselostitems}