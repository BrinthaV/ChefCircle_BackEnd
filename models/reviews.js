const mongoose = require("mongoose")
const reviewSchema = new mongoose.Schema({
  recipeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "recipes"
  },
   userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: true
  },
  comment: String,
  rating: Number
}, { timestamps: true });

module.exports = mongoose.model("Reviews", reviewSchema);