const Listing=require("../modules/listing.js");
const ExpressError=require("../utils/ExpressError.js");
const Review=require("../modules/review.js");
module.exports.createReview=async(req,res)=>{
  const listing = await Listing.findById(req.params.id);
  // manually trim
  const comment = req.body.review.comment.trim();
  const rating = req.body.review.rating;
  if(comment==""|| rating==""||rating==0){
    req.flash("error","Please Enter Proper Comment");
    return res.redirect(`/listing/${listing._id}`);
  }
  else{
  const newReview = new Review({ comment, rating });
  newReview.author=req.user._id;
  listing.reviews.push(newReview);

  await newReview.save();
  await listing.save();
  req.flash("success","Review Added Successfully Done!!");
  res.redirect(`/listing/${listing._id}`);
  }
}



module.exports.Destroyreview=async(req,res)=>{
    let {id,reviewId}=req.params;
    await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.flash("success","Review Deleted Successfully Done!!");
    res.redirect(`/listing/${id}`);
}