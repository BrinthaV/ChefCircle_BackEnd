const router = require("express").Router();
const {sendFeedback} = require("../controllers/feedbackController")

const allowedUser = require("../middleware/authMiddleware")
const authorizedAdminRole = require("../middleware/roleBasedMiddleware")

module.exports = router;
router.post("/sendFeedback", sendFeedback);