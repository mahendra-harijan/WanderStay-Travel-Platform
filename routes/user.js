const express=require("express");
const router=express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { route } = require("./listing.js");
const passport = require("passport");
const local=require("passport-local");
const { saveRedirectUrl } = require("../middleware.js");
const userController=require("../controllers/user.js");

router
.route("/signup")
.get(userController.renderSignup)
.post(wrapAsync(userController.userSignup));


router.route("/login")
.get(userController.renderLogin)
.post(saveRedirectUrl,passport.authenticate("local",{
    failureRedirect:"/login",
    failureFlash:true,
}),userController.userLogin
);

// logout
router.get("/logout",userController.userlogout)


module.exports=router;