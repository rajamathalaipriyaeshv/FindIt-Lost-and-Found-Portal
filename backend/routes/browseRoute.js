const express = require("express")
const router = express.Router()

const { browsefounditems } = require("../controller/browsefoundController")
const { browselostitems } = require("../controller/browselostController")

router.get("/browsefound",browsefounditems)
router.get("/browselost",browselostitems)

module.exports = router