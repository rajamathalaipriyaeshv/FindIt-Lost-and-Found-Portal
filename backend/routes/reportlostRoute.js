const express = require("express")
const router = express.Router()

const { reportlost } = require("../controller/reportlostController")

router.post("/reportlost", reportlost)

module.exports = router
