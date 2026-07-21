const router = require("express").Router();

const {register, login} = require("../controllers/authenticationController")
const {registerValidator, loginValidator} = require("../middleware/validator")

router.post("/register",registerValidator,register)
router.post("/login",loginValidator,login)

module.exports = router;