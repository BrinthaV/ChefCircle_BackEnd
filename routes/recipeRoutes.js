const router = require("express").Router();
const {getRecipes, getSplRecipes, searchRecipes, addRecipe} = require("../controllers/recipeController")
//const {allowedUser,forgotPasswordAllowedUser} = require("../middleware/authMiddleware")
const allowedUser = require("../middleware/authMiddleware")
const authorizedAdminRole = require("../middleware/roleBasedMiddleware")
const upload = require("../middleware/upload");

router.get("/getRecipes",allowedUser, getRecipes)
router.get("/getSplRecipes",allowedUser, getSplRecipes)
router.get("/searchRecipes",allowedUser, searchRecipes)
router.post("/addRecipe",allowedUser, upload.fields([
    {
        name: "chefImage",
        maxCount: 1
    },
    {
        name: "recipeImage",
        maxCount: 1
    }
]),addRecipe)

module.exports = router;