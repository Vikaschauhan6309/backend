require("dotenv").config()
const express=require("express")
const app=express()
const mongoose=require("mongoose")
const { UserRouter } = require("./Routes/User.Routes")


app.use(express.json())
app.use("/auth",UserRouter)


mongoose.connect(process.env.MONGO)
.then(()=>{
    console.log("DB connnected")

    app.listen(8080,()=>{
        console.log("server is running")
    })
})