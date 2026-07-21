const router = require("express").Router();
const {addReview, getReviews, getRecipeReviewsById} = require("../controllers/reviewController")
const allowedUser = require("../middleware/authMiddleware")
const authorizedAdminRole = require("../middleware/roleBasedMiddleware")


router.get("/getReviews",allowedUser, getReviews)
router.get("/getRecipReviewseById/:recipeId",allowedUser, getRecipeReviewsById)
router.post("/addReview",allowedUser, addReview)


module.exports = router;