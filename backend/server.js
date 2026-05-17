require("dotenv").config({})
const app = require("./src/app")
const connectedDb = require("./src/db/db")
const port = process.env.PORT || 5000 

connectedDb()

app.listen(port,()=>{
    console.log("Server is listing on Port "+port)
})