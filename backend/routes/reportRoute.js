const express = require("express")
const router = express.Router()

const { reportfound } = require("../controller/reportfoundController")
const { reportlost } = require("../controller/reportlostController")

router.post("/reportfound", reportfound)
router.post("/reportlost", reportlost)

module.exports = router
