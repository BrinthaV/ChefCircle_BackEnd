const bcrypt = require("bcryptjs")

const User = require("../models/users")
const contactUsInfo = require("../models/contactUsInfo")
const tokenGeneration = require('../utils/tokenGeneration');

exports.forgotPassword = async(req,res)=>{
    try{
        let{email}=req.body;
        email = email.trim().toLowerCase();
        const foundUser = await User.findOne({ email, isActive:true });
        if(!foundUser){
            console.log("Email is invalid. Please Enter a registered Email");
            return res.status(404).json({message: "Email is invalid. Please Enter a registered Email"})
        }
        const forgotPasswordToken = tokenGeneration(foundUser);
        res.status(200).json({message:"ForgotPassword Validation Success", forgotPasswordToken, user:foundUser})
    }catch(err){
        res.status(500).json({status:"Failure",message:"Password Validation Failed",error:err.message})
        
    }
}

//Forgot Password Logic
exports.updatePassword = async(req,res)=>{
    try{
        let {email,password,confirmPassword} = req.body;
        email = email.trim().toLowerCase();
        const foundUser = await User.findOne({ email, isActive:true });
        if(!foundUser){
            console.log("User not Found. Please Register");
            return res.status(404).json({message: "User not Found. Please Register"})
        }
        if(password !== confirmPassword){
            console.log("Password mismatch. Enter password and ConfirmPassword should be same")
            return res.status(400).json({message: "Password mismatch. Enter password and ConfirmPassword should be same"});
        }
        const isPasswordMatch = await bcrypt.compare(password,foundUser.password)
        if(isPasswordMatch){
            console.log("The new password cannot be identical to the old password.")
            return res.status(401).json({message: "The new password cannot be identical to the old password."})
        }
        foundUser.password = await bcrypt.hash(password, 10);
        await foundUser.save();
        /*
        //or can have
        await User.updateOne(
            { email },
            {
                $set: {
                password: await bcrypt.hash(password, 10)
                }
            }
        */

        res.status(200).json({message:"Password Updated Successfully. Please login with your credentials"})
    }catch(err){
        res.status(500).json({status:"Failure",message:"Password Update Failed",error:err.message})
    }
}

exports.addRemoveFavorites = async (req, res) => {
  try {
    const { userId, recipeId } = req.body;
    const user = await User.findById(userId).populate("favorites.recipe");
    const exists = user.favorites.some((f) => (f.recipe._id || f.recipe).toString() === recipeId);
    const update = exists? { $pull: { favorites: { recipe: recipeId } } }
    : { $addToSet: { favorites: { recipe: recipeId, addedAt: new Date() } } };
    const updatedUser = await User.findByIdAndUpdate(userId, update,  { new: true }).populate("favorites.recipe");;
    console.log(" user.favorites---->", updatedUser)
    return res.json({message: exists ? "Recipe Removed from Favorite" : "Recipe Added to Favorite",favorites:updatedUser});
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.getFavorites = async(req,res)=>{
    try{
        const userId = req.user.id;
        const favoriteRecipe = await User.findById(userId).populate("favorites.recipe");
        res.status(200).json({message: "favoriteRecipes fetched",favorites:favoriteRecipe})
    }catch(err){
        res.status(500).json({message: err.message})
    }
}

exports.addContactUsInfo = async(req,res)=>{
    try{
        const {name,email,subject,messageInfo} = req.body;
        const newContactUsInfo = await contactUsInfo.create({
            name,email,subject,messageInfo,
        });
        console.log(newContactUsInfo);
        res.status(201).json({message:"Thank you for Contacting Us and provided the valuable messages"})
    }catch(err){
        console.error(err);
        res.status(500).json({status:"Failure",message:"Sorry for the inconvenience. Your Contact Info Not added", error:err.message})
    }
}

exports.getAllContactUsInfo = async(req,res)=>{
    try{
        const allContactsInfo = await contactUsInfo.find().sort({ createdAt: -1 });
        console.log(allContactsInfo)
        res.status(200).json({message: "ContactUserInfo Loaded",allContactsInfo:allContactsInfo})
    }catch(err){
        res.status(500).json({status:"Failure",message:"Problem in Loading ContactUserInfo ", error: err.message})
    }
}

exports.deleteContactInfo = async (req, res) => {
    try {
        const deletedContact = await contactUsInfo.findByIdAndDelete(req.params.id);
        if (!deletedContact) {
            return res.status(404).json({message: "Contact message not found."});
        }
        res.status(200).json({message: "Contact message deleted successfully."});
    } catch (err) {
        res.status(500).json({message: err.message});
    }
};

exports.getMyProfile = async(req,res)=>{
    try{
        const userId = req.user.id;
        const userProfile = await User.findById(userId).populate("favorites.recipe");
        res.status(200).json({message: "UserProfile Loaded",userProfile:userProfile})
    }catch(err){
        res.status(500).json({status:"Failure",message:"Problem in Loading UserProfile ", error: err.message})
    }
}



exports.deleteMyProfileInActive = async(req,res)=>{
    try{
        const userId = req.user.id;
        console.log("userId", userId)
        const userProfile = await User.findOneAndUpdate(
            {_id:userId},
            {
                isActive: false
            },
            {
                returnDocument: "after"
            }
            );
        res.status(200).json({message: "Profile Deleted/Inactivated. Register to Join Us",userProfile:userProfile})
    }catch(err){
        res.status(500).json({status:"Failure",message:"Problem in Profile Deletion ", error: err.message})
    }
}

exports.updateMyProfile = async(req,res)=>{
    try{
       const {userId,username,phoneNumber} = req.body
        const userProfile = await User.findOneAndUpdate(
            {_id:userId},
            {
                username: username,
                phoneNumber: phoneNumber
            },
            {
                returnDocument: "after"
            }
            ).populate("favorites.recipe");
            
        res.status(200).json({message: "Profile Updated Successfully",userProfile:userProfile})
    }catch(err){
        res.status(500).json({status:"Failure",message:"Problem in Profile Update ", error: err.message})
    }
}

exports.addSubscription = async(req,res)=>{
    try{
        const userId = req.user.id;
        console.log("userId", userId)
        //const userProfile = await User.findByIdAndUpdate(userId);
        const userProfile = await User.findOneAndUpdate(
            {_id:userId},
            {
                subscription: true
            },
            {
                returnDocument: "after"
            }
            );
        res.status(200).json({message: "Thank you for Subscribing. Please login to explore our Recipies", userProfile:userProfile})
    }catch(err){
        res.status(500).json({status:"Failure",message:"Problem in Subscription ", error: err.message})
    }
}
