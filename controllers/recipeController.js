const bcrypt = require("bcryptjs")

const recipeModel = require("../models/recipes")

const tokenGeneration = require('../utils/tokenGeneration')


exports.getRecipes = async(req,res)=>{
    try{
        const recipeData = await recipeModel.find().sort({ createdAt: -1 }).populate({
            path:"reviews",
            populate: {
                path: "userId",
                select: "username"
            }
        });
        res.status(200).json({message: "Recipes fetched",recipe:recipeData})
    }catch(err){
        res.status(500).json({message: err.message})
    }
}

exports.getSplRecipes = async(req,res)=>{
    try{
        const splRecipe = await recipeModel.find({special:true}).sort({ createdAt: -1 }).populate({
        path: "reviews",
        populate: {
            path: "userId",
            select: "username"
        }
        });
        res.status(200).json({message: "SpecialRecipes fetched",splRecipe})
    }catch(err){
        res.status(500).json({message: err.message})
    }
}


exports.searchRecipes = async (req, res) => {
    try {
        const { search } = req.query;
        let recipes;
        if (!search || search.trim() === "" || search.trim() === "all" ) {
            recipes = await recipeModel.find().populate({
                path: "reviews",
                populate: {
                path: "userId",
                select: "username"
                }
            });
        } else {
            recipes = await recipeModel.find({
                $or: [
                { recipeName: { $regex: search, $options: "i" } },
                { cuisine: { $regex: search, $options: "i" } },
                { course: { $regex: search, $options: "i" } },
                { category: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } },
                ],
            }).populate({
                path: "reviews",
                populate: {
                path: "userId",
                select: "username"
                }
            });
        }
        res.status(200).json({message: "Recipes fetched successfully",recipes:recipes});
    }catch (err) {
        res.status(500).json({message: err.message});
    }
};

exports.addRecipe = async(req,res)=>{
    try{
        console.log(req.body);
        console.log(req.files);
        console.log(typeof req.body.ingredients);
        console.log(req.body.ingredients);
        const recipeData = new recipeModel({
            recipeName: req.body.recipeName,
            chefName: req.body.chefName,
            aboutChef: req.body.aboutChef,
            chefImage:req.files?.chefImage?.[0]?.filename,
            recipeImage:req.files?.recipeImage?.[0]?.filename,
            reviews: [],
            category: req.body.category,
            special: req.body.special,
            description: req.body.description,
            rating: req.body.rating,
            veg: req.body.veg,
            difficultyLevel: req.body.difficultyLevel,
            prepTime: req.body.prepTime,
            course: req.body.course,
            cuisine: req.body.cuisine,
            calories: req.body.calories,
            proteins: req.body.proteins,
            fat: req.body.fat,
            carbs: req.body.carbs,
            ingredients: req.body.ingredients,
            method: req.body.method
            });
            await recipeData.save();

        res.status(200).json({message: "Recipe Added Successfully",recipe:recipeData})
    }catch(err){
        console.error("ADD RECIPE ERROR:", err);
        res.status(500).json({
        message: err.message,
        stack: err.stack
    })}
}
