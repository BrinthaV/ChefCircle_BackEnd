const reviewModel = require("../models/reviews");
const recipeModel = require("../models/recipes");


exports.getReviews = async (req,res) => {
  try{
      const reviewData = await recipeModel.find().sort({ createdAt: -1 });
      res.status(200).json({message: "Reviews fetched",review:reviewData})
    }catch(err){
        res.status(500).json({message: err.message})
    }
}

exports.getRecipeReviewsById = async(req,res)=>{
    try{
        const recipeReviewsById = await reviewModel.find({recipeId:req.params.recipeId}).sort({ createdAt: -1 }).populate("userId", "username");
        res.status(200).json({message: "SearchById Recipe fetched",recipeReview:recipeReviewsById})
    }catch(err){
        res.status(500).json({message: err.message})
    }
}

exports.addReview = async (req, res) => {
  try {
     console.log("Inside addReview");
      console.log(req.body);
    const { recipeId, userId, comment, rating } = req.body;
    const reviewData = await reviewModel.create({
      recipeId,
      userId,
      comment,
      rating
    });
    await recipeModel.findByIdAndUpdate(recipeId, 
      {
        $push: { 
          reviews: reviewData._id 
        }
      },
      { returnDocument: "after" }
    );
    await reviewData.populate("userId", "username");
    res.json({message: "Review added",review:reviewData});
  }catch(error){
    res.status(500).json({message: error.message});
  }
};