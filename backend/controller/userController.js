const User = require("../models/userSchema")
const crypto = require("crypto")
const { PutObjectCommand, GetObjectCommand } = require("@aws-sdk/client-s3")
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner")
const s3 = require("../config/s3")

const getUsers = async(req,res,next)=>{
    try{
        const users = await User.find().select("-pass")
        res.status(200).json({
            success: true,
            message: "Datas Fetched Successfully",
            data: users
        })
    }
    catch(error){
        next(error)
        
    }
}

const getUser = async(req,res,next)=>{
    try{
        const user = await User.findById(req.user.id).select("-pass")
        res.status(200).json({
            success: true,
            message: "Fetched Successfully",
            data: user
        })
    }
    catch(error){
        next(error)
        
    }
}

const updateUser = async(req,res,next)=>{
    try{
        const{id,name,email,phno} = req.body
        const update={}
        if(id===undefined){
            return res.status(400).json({
                success: false,
                message: "Need ID to update"
            })
        }
        if(name!==undefined) update.name = name
        if(email!==undefined) update.email = email
        if(phno!==undefined) update.phno = phno

        if(Object.keys(update).length===0){
            return res.status(400).json({
                success: false,
                message: "Field are empty"
            })
        }

        const updateduser = await User.findByIdAndUpdate(
            id,
            update,
            {
                new: true,
                runValidators: true
            }
        ).select("-pass")

        if(!updateduser){
            return res.status(400).json({
                success: false,
                message: "No User found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Date Updated",
            data: updateduser
        })
    }
    catch(error){
        next(error)
    }
}

const deleteUser = async(req,res,next)=>{
    try{
        const { id } = req.body

        if(!id){
            return res.status(400).json({
                success: false,
                message: "Need ID to delete"
            })
        }

        const deleteduser = await User.findByIdAndDelete(id)

        if(!deleteduser){
            return res.status(404).json({
                success: false,
                message: "No User found"
            })
        }

        res.status(200).json({
            success: true,
            message: "User Deleted Successfully",
            data: deleteduser
        })
    }
    catch(error){
        next(error)
    }
}

const uploadProfilePhoto = async(req,res,next)=>{
    try{
        if(!req.file){
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            })
        }
        const fileExtension = req.file.mimetype.split("/")[1]
        const filename = `profile-photo/${req.user.id}/${crypto.randomUUID()}.${fileExtension}`

        const command = new PutObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET_NAME,
            Key: filename,
            Body: req.file.buffer,
            ContentType: req.file.mimetype
        })

        await s3.send(command);
        const updateUser = await User.findByIdAndUpdate(
            req.user.id,
            {
                profilePhotoKey: filename
            },
            {
                new: true
            }
        );
        if(!updateUser){
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }
        res.status(200).json({
            success: true,
            message: "Profile photo uploaded successfully",
            imageKey: filename
        })
    }
    catch(error){
        console.error("Profile photo upload error:", error);
        next(error)
    }
}

const getProfilePhoto = async(req,res,next)=>{
    try{
        const user = await User.findById(req.user.id);
        if(!user){
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        if(!user.profilePhotoKey){
            return res.status(404).json({
                success: false,
                message: "Profile photo not found"
            })
        }
        const command = new GetObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET_NAME,
            Key: user.profilePhotoKey
        })
        const imageurl = await getSignedUrl(s3,command,{
            expiresIn: 3600
        })
        res.status(200).json({
            success: true,
            message: "Profile photo retrieved",
            imageurl
        })
    }
    catch(error){
        next(error)
    }
}

module.exports = { getUsers, getUser, updateUser, deleteUser, uploadProfilePhoto, getProfilePhoto }