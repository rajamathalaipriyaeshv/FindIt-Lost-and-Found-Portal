const Reportfound = require("../models/reportfoundSchema")

const browsefounditems = async(req,res)=>{
    try{
        const users = await Reportfound.find()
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

module.exports = {browsefounditems}