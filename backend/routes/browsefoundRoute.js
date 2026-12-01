const express = require("express")
const router = express.Router()

const { browsefounditems } = require("../controller/browsefoundController")

router.get("/browsefound",browsefounditems)

module.exports = router