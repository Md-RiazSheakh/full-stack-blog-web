const express = require("express")
const router = express.Router()
const controller = require("../controller/comment.controller")
const userMiddleware = require("../middleware/user.middleware")

router.get("/comment",controller.getAllComment)
router.get("/comment-count",controller.countComment)
router.get("/comment/:id",controller.getCommentById)
router.post("/comment-post",userMiddleware.userMiddleware,controller.commentCreate)
router.delete("/comment-delete/:id",userMiddleware.userMiddleware,controller.deleteComment)

module.exports = router