const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true,"Name is required"],
        trim: true,
        minlength: [3,"Name must contain 3 letters"]
    },
    email: {
        type: String,
        required: [true,"Email is required"],
        trim: true,
        unique: true,
        lowercase: true
    },
    phno: {
        type: Number,
        required: true,
        min: [1000000000, "Phone number must be 10 digits"],
        max: [9999999999, "Phone number must be 10 digits"]
    },
    pass: {
        type: String,
        required: [true,"Password is required"],
        minlength: [8,"Password must contain 8 char"]
    },
    role: {
        type: String,
        default: "user"
    },
    profilePhotoKey:{
        type: String,
        default: null
    }
})

module.exports = mongoose.model("User", userSchema)