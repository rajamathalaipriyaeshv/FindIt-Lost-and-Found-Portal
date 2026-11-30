const mongoose = require("mongoose")

const reportfoundSchema = new mongoose.Schema({
    itemname: String,
    itemcategory: String,
    description: String,
    date: Date,
    location: String,
})

module.exports = mongoose.model("Reportfound",reportfoundSchema,"found_reports")