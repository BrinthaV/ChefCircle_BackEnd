const bcrypt = require("bcryptjs")

const User = require("../models/users")

const tokenGeneration = require('../utils/tokenGeneration')

//Registration Logic
exports.register = async(req,res)=>{
    try{
        let {username,
                email,
                password,
                admin,
                role,
                subscription,
                favorites,
                isActive} = req.body;
        email = email.trim().toLowerCase();
        const existingUSer = await User.findOne({email});
        console.log("existingUSer",existingUSer)
        if(existingUSer){

            if(existingUSer.isActive){
                return res.status(400).json({message: "User already exists. Please login."});
            }

            const hashedPassword = await bcrypt.hash(password,10)
 
            const updatedUser = await User.findOneAndUpdate(
            { email },
            {
                password: hashedPassword,
                isActive: true
            },
            {
                returnDocument: "after"
            }
            );
            return res.status(200).json({message: "Account reactivated successfully.",user: updatedUser})
        }        

        const hashedPassword = await bcrypt.hash(password,10)
        const newRegisteredUser = await User.create({
            username,
            email,
            password:hashedPassword,
            admin,
            role,
            subscription,
            favorites,
            isActive
        });
        res.status(201).json({message:"User Registered Successfully"})
    }catch(err){
        res.status(500).json({status:"Failure",message:"User Registration Failed", error:err.message})
    }
}

//Login Logic
exports.login = async(req,res)=>{
    try{
       let { email, password } = req.body;
        email = email.trim().toLowerCase();
        const foundUser = await User.findOne({email, isActive:true}).populate("favorites.recipe");
        if(!foundUser){
            console.log("User not Found. Please Register to Login")
            return res.status(404).json({message: "User not Found. Please Register to Login"}) 
        }
        const isPasswordMatch = await bcrypt.compare(password,foundUser.password)
        console.log("isPasswordMatch>>>"+isPasswordMatch)
        if(!isPasswordMatch){
            console.log("Incorrect Password")
            return res.status(401).json({message: "Incorrect Password"})    
        }
        const token = tokenGeneration(foundUser)
        res.status(200).json({message:"User Logged In Successfully", token, user:foundUser})
    }catch(err){
        res.status(500).json({status:"Failure",message:"Login Failed",error:err.message})
    }
}