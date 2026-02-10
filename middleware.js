const Listing=require("./modules/listing.js");
const Review=require("./modules/review.js");
const ExpressError=require("./utils/ExpressError.js");
const {reviewSchema}=require("./schema.js");
module.exports.isLoggedIn=(req,res,next)=>{
    
     if(!req.isAuthenticated()){
        req.session.redirectUrl=req.originalUrl;//save a original url
        req.flash("error","You must be login");
        return res.redirect("/login");
        
    }
    next();


};
//server side validation for review middleware
module.exports.saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }
    next();
};
module.exports.isOwner=async(req,res,next)=>{
    let {id}=req.params;
        let listing=await  Listing.findByIdAndUpdate(id);
        if(!listing.owner._id.equals(res.locals.currUser._id)){
            req.flash("error","You Dont have permission to edit");
            return res.redirect(`/listing/${id}`);
        }
        next();

}
module.exports.isReviewAuthor=async(req,res,next)=>{
    let {id,reviewId}=req.params;
        let review=await  Review.findByIdAndUpdate(reviewId);
        if(!review.author.equals(res.locals.currUser._id)){
            req.flash("error","You are not author of that review");
            return res.redirect(`/listing/${id}`);
        }
        next();

}

module.exports.validateSchema=async(req,res,next)=>{
    let{error}=reviewSchema.validate(req.body);
    if(error){
         const listing = await Listing.findById(req.params.id);
        let errMsg=error.details.map((el)=> el.message).join (",");
        req.flash("error",errMsg);
        return res.redirect(`/listing/${listing._id}`);   
    }
    else{
        next();
    }
};