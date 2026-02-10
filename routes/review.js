const express=require("express");
const router=express.Router({mergeParams:true});//mergerparam is use for add the parent paream which is in app.js
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const { isLoggedIn, isReviewAuthor,validateSchema } = require("../middleware.js");
const reviewController=require("../controllers/review.js");

// reviews Route post route
router.post("/",isLoggedIn,validateSchema,wrapAsync(reviewController.createReview))
//delete a review 
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(reviewController.Destroyreview))
module.exports=router;