const User = require("../models/userSchema")
const bcrypt = require("bcrypt")

const registerUser = async (req, res) => {
    try {
        const { name, email, phno, pass, cpass } = req.body

        // if (!name || !email || !phno || !pass) {
        //     return res.status(400).json({
        //         success: false,
        //         message: "Fields are missing"
        //     })
        // }

        if (pass !== cpass) {
            return res.status(400).json({
                success: false,
                message: "Passwords do not match"
            })
        }

        const existuser = await User.findOne({ email })
        if (existuser) {
            return res.status(409).json({
                success: false,
                message: "User already exists",
                data: email
            })
        }

        const hpass = await bcrypt.hash(pass,10)

        const data = new User({
            name, email, phno, pass: hpass
        })

        await data.save()

        res.status(200).json({
            success: true,
            message: "Registration Successful",
            data: data
        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Registration Failed",
            error: error.message
        })
    }
}

const loginUser= async(req,res)=>{
    try{
        const{email,pass} = req.body
        const user = await User.findOne({email})

        if(!user){
            return res.status(400).json({
                success: false,
                message: "No User found",
            })
        }

        const vpass = await bcrypt.compare(pass,user.pass)

        if(!vpass){
            return res.status(400).json({
                success: true,
                message: "Enter correct password"
            })
        }

        res.status(200).json({
            success: true,
            message: "Login Successful",
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                phno:user.phno,
            }
        })

    }
    catch(error){
        res.status(500).json({
            success: false,
            message: "Login failed",
            data: error.message
        })
    }
}



module.exports = { registerUser, loginUser }
