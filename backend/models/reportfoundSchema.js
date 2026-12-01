const mongoose = require("mongoose")

const reportfoundSchema = new mongoose.Schema({
    itemname: {
        type: String,
        required: [true, "Item name is required"],
        trim: true,
        minlength: [2, "Item name must contain at least 2 characters"],
    },
    itemcategory: {
        type: String,
        required: [true, "Item category is required"],
        trim: true,
        minlength: [2, "Category must contain at least 2 characters"],
    },
    description: {
        type: String,
        required: [true, "Description is required"],
        trim: true,
        minlength: [10, "Description must contain at least 10 characters"],
    },
    date: {
        type: Date,
        required: [true, "Date is required"],
        default: Date.now,
        max: [Date.now, "Invalid Date"]
    },
    location: {
        type: String,
        required: [true, "Location is required"],
        trim: true,
        minlength: [3, "Location must contain at least 3 characters"],
   }
})

module.exports = mongoose.model("Reportfound",reportfoundSchema,"found_reports")