const mongoose = require("mongoose")

const reportlostSchema = new mongoose.Schema({
    itemname: String,
    itemcategory: String,
    description: String,
    date: Date,
    location: String,
})

module.exports = mongoose.model("Reportlost",reportlostSchema,"lost_reports")