const express = require("express")
const app = express()
const cookieParser = require("cookie-parser")
const userRouter = require("./routes/user.routes")
const categoryRouter = require("./routes/category.routes")
const blogRouter = require("./routes/blog.routes")
const CommentRouter = require("./routes/comment.routes")
const ContactRouter = require("./routes/contact.routes") 
const fileUpload = require("express-fileupload")
const Cors = require("cors")

app.use(express.json())
app.use(cookieParser())
app.use(Cors({
    origin:"http://localhost:5173",
    credentials:true
}))

app.use(fileUpload({
    useTempFiles:true
}))

app.get('/',(req,res)=>{
    res.send("Hello")
})

app.use("/api/",userRouter)
app.use("/api/",categoryRouter)
app.use("/api/",blogRouter)
app.use("/api/",CommentRouter)
app.use("/api/",ContactRouter)

module.exports = app