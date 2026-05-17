const express = require("express")
const router = express.Router()
const controller = require("../controller/category.controller")
const authMiddleware = require("../middleware/auth.middleware")

router.post("/create-category",authMiddleware.authMiddleware,controller.addCategory)
router.get("/get-category",controller.getAllCategory)
router.get("/get-category/:id",controller.getCategoryById)
router.delete("/delete-category/:id",authMiddleware.authMiddleware,controller.deleteCategory)
router.put("/update-category/:id",authMiddleware.authMiddleware,controller.updateCategory)
router.get("/get-category-count",controller.getCountCategory)
router.get("/get-category-latest",controller.getLatestCategory)

module.exports = router