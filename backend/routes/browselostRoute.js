const express = require("express")
const router = express.Router()

const { browselostitems } = require("../controller/browselostController")

router.get("/browselost",browselostitems)

module.exports = router