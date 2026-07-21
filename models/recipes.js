const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema({
  recipeName: {
    type: String,
    required: true
  },
  chefName: {
    type: String,
    required: true
  },
  aboutChef:{
    type: String
  },
  chefImage: {
    type: String
  },
  recipeImage: {
    type: String
  },
  reviews: {
    type: [
    {
        recipe:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "reviews",
        },
        addedAt: {
            type: Date,
            default: Date.now
        }
    }],
    default: [] 
  },
  category: {
    type: String
  },
  special: {
    type: Boolean,
    default:false
  },
  description: {
    type: String,
  },
  rating: {
    type: Number,
    default:5
  },
  veg: {
    type: Boolean,
    default:false
  },
  difficultyLevel: {
    type: String,
  },
  prepTime: {
    type: String,
  },
  course: {
    type: String,
  },
  cuisine: {
    type: String,
  },
  calories: {
    type: String,
  },
  proteins: {
    type: String,
  },
  fat: {
    type: String,
  },
  carbs: {
    type: String,
  },
  ingredients: [
    {
        type: String,
    }
  ],
  method: [
    {
        type: String,
    }
  ], 
},{
    timestamps:true
});

module.exports = mongoose.model("recipes", recipeSchema);