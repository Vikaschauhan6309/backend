const express=require("express")
const router=express.Router()
const bcrypt=require("bcrypt")
const { User } = require("../Model/User.Schema")
const jwt=require("jsonwebtoken")

router.post("/signup",async(req,res)=>{
    try {
        const{name,email,password}=req.body
        if(!name||!email||!password){
            throw new Error("plz fill all the fields");
        }
        const hass=await bcrypt.hash(password,10)
        const create=await User.create({name,email,password:hass})

        res.json({
            msg:"signup",
            data:create
        })
    } catch (error) {
        res.json({
            msg:error.message
        })
    }
})

router.post("/login",async(req,res)=>{
    try {
        const{email,password}=req.body
         if(!email||!password){
            throw new Error("plz fill all the fields");
        }
         
        const founduser=await User.findOne({email})
        // console.log(founduser);
        
        if(!founduser){
            throw new Error("not exist");
        }
        const compare=await bcrypt.compare(password,founduser.password)
        if(!compare){
            throw new Error("invalid");
            
        }
        const token=jwt.sign({id:founduser._id},process.env.secretKey,{expiresIn:"1d"})

        res.cookie("token",token,{
            maxAge:24*60*60*1000
        }).json({
            msg:"loggedIn",
            data:founduser
        })
    } catch (error) {
        res.json({
            msg:error.message
        })
    }
})

router.post("/logout",async(req,res)=>{
    try {

        res.clearCookie("token").json({
            msg:"logout"
        })
    } catch (error) {
        res.json({
            msg:error.message
        })
    }
})

module.exports={
    UserRouter:router
}