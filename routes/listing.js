const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const {ListingSchema}=require("../schema.js");
const {isLoggedIn, isOwner}=require("../middleware.js");
const listingController=require("../controllers/listing.js");
const multer  = require('multer');
const { storage } = require("../cloudConfig.js");

const upload = multer({ storage });
//server side validation middleware
const validationListing=(req,res,next)=>{
    let{error}=ListingSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=> el.message).join (",");
        throw new ExpressError(400,errMsg);
    }
    else{
        next();
    }
};

router
.route("/")
.get(listingController.index)// index route
.post( isLoggedIn,upload.single("listing[image]"),wrapAsync(listingController.createListing)); //create route

// router.post("/", upload.single("listing[image]"), (req, res) => {
//     console.log("Body:", req.body);
//     console.log("File:", req.file);
//     res.send(req.file);     // should show Cloudinary URL now
// });

//new listing route
router.get("/new",isLoggedIn,listingController.renderNewListing);
//create a new listing

router
.route("/:id")
.get(wrapAsync( listingController.showListing))
.put(isLoggedIn,isOwner,upload.single("listing[image]"),wrapAsync(listingController.updateListing))
.delete(isLoggedIn,isOwner,wrapAsync(listingController.deleteListing));

//edit 
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.rendereditListing));

module.exports=router;