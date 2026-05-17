const mongoose = require("mongoose")

const connectedDb = (req,res)=>{
    mongoose.connect(process.env.MONGODB).then((res)=>{
        console.log("Mongo DB connected")
    }).catch((err)=>{
        console.log("Mongo DB disconnected "+err)
    })
}

module.exports = connectedDb