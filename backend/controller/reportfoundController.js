const Reportfound = require("../models/reportfoundSchema")

const reportfound = async (req, res) => {
    try {
        const { itemname, itemcategory, description, date, location } = req.body
        // if (!itemname || !itemcategory || !description || !date || !location) {
        //     return res.status(400).json({
        //         success: false,
        //         message: "Fields are empty"
        //     })
        // }

        const data = new Reportfound({
            itemname, itemcategory, description, date, location
        })

        await data.save()

        res.status(200).json({
            success: true,
            message: "Report Submitted",
            data: data
        })
    }
    catch (error) {
        console.error("Report lost error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to submit the report",
            error: error.message
        })
    }
}

module.exports = {reportfound}