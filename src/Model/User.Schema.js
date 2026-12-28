const mongoose=require("mongoose")
const validator=require("validator")

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        minlength:3,
        maxlength:20,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        immutabale:true,
        validate:{
            validator:(data)=>validator.isEmail(data),
            message:"{VALUE} is not a valid email"
        }
    },
    password:{
        type:String,
        required:true
    }
})

const User=mongoose.model("User",userSchema)

module.exports={
    User
}