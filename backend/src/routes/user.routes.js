const express = require("express")
const router = express.Router()
const controller = require("../controller/user.controller")

router.post("/user/register",controller.registerUser)
router.post("/user/login",controller.loginUser)
router.get("/user/logout",controller.logoutUser)
router.post("/admin/register",controller.registerAdmin)
router.post("/admin/login",controller.loginAdmin)
router.get("/admin/logout",controller.logoutAdmin)

module.exports = router