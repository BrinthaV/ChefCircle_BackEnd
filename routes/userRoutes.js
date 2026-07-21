const router = require("express").Router();

const {updatePassword, forgotPassword, getFavorites, addRemoveFavorites, addContactUsInfo, deleteContactInfo, getAllContactUsInfo, getMyProfile, updateMyProfile, deleteMyProfileInActive, addSubscription} = require("../controllers/userController")

const allowedUser = require("../middleware/authMiddleware")
const authorizedAdminRole = require("../middleware/roleBasedMiddleware")

router.post("/forgotPassword", forgotPassword);
router.put("/updatePassword",allowedUser, updatePassword)
router.get("/getFavorites", allowedUser, getFavorites)
router.patch("/addRemoveFavorites", allowedUser, addRemoveFavorites)
router.post("/addContactUsInfo",allowedUser,addContactUsInfo)
router.delete("/deleteContactInfo/:id",deleteContactInfo);
router.get("/getMyProfile",allowedUser,getMyProfile)
router.patch("/deleteMyProfileInActive",allowedUser,deleteMyProfileInActive)
router.patch("/updateMyProfile",allowedUser,updateMyProfile)
router.get("/getAllContactUsInfo",allowedUser,getAllContactUsInfo)
router.patch("/addSubscription",allowedUser,addSubscription)

module.exports = router;