const express = require("express")
const router = express.Router()

const {getUsers, getUser, updateUser, uploadProfilePhoto, getProfilePhoto, deleteUser} = require("../controller/userController")
const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware")
const upload = require("../middleware/uploadmiddleware")

router.get("/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getUsers
)

router.get("/getuser",
    authmiddleware,
    getUser
)

router.post("/upload-profile-photo",
    authmiddleware,
    upload.single("profilePhoto"),
    uploadProfilePhoto
)

router.delete("/delete",
    authmiddleware,
    authorizedrole("admin"),
    deleteUser
)

router.get("/get-profile-photo",
    authmiddleware,
    getProfilePhoto
)

router.patch("/updateuser",
    authmiddleware,
    authorizedrole("admin"),
    updateUser
)

module.exports = router
