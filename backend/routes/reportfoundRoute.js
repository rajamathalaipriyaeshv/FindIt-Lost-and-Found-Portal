const express = require("express")
const router = express.Router()

const { reportfound } = require("../controller/reportfoundController")

router.post("/reportfound",reportfound)

module.exports = router