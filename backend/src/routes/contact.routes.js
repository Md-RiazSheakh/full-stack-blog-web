const express = require("express")
const router = express.Router()
const controller = require("../controller/contact.controller")

router.post("/contact-post",controller.contactPost)
router.get("/contact",controller.getContact)
router.delete("/contact-delete/:id",controller.deleteContact)

module.exports = router