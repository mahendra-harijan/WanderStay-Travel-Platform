const Listing=require("../modules/listing.js");
const ExpressError=require("../utils/ExpressError.js");

module.exports.index=async(req,res)=>{
    const alllisting=await Listing.find({});
    res.render("./listings/index.ejs",{alllisting});
}

module.exports.renderNewListing=(req,res)=>{
    res.render("./listings/new.ejs");
}

module.exports.showListing=async(req,res)=>{
    let {id}=req.params;
    const listings=await Listing.findById(id)
    .populate({path:"reviews",populate:{path:"author"}})
    .populate("owner");//populate is use for acces object of the reviews
    if(!listings){
        req.flash("error","Listing you requested for does not exist!!");
        res.redirect("/listing");

    }
    else{
        res.render("./listings/show.ejs",{listings});

    }
    


}

module.exports.createListing=async(req,res,next)=>{//error handling using wrapasync
     console.log(req.body.listing.category);
     if(!req.body.listing){
    throw new ExpressError(400,"Send a Vallid Listing Data");
   }
   let url=req.file.path;
   let filename=req.file.filename;
   console.log(req.body.listing.category);
   
   const newlisting=new Listing(req.body.listing);//data in object form
   newlisting.owner=req.user._id;//it set owner name in listing
   newlisting.image={url,filename};
   await newlisting.save();
   req.flash("success","Adding New Listing is Successfully");
   res.redirect("/listing");
   
}

module.exports.rendereditListing=async(req,res)=>{
    let {id}=req.params;
    let listing=await Listing.findById(id);
    if(!listing){
        req.flash("error","Listing you requested for does not exist!!");
       return res.redirect("/listing");

    }
    let originalImageUrl=listing.image.url;
    originalImageUrl=originalImageUrl.replace("/upload","/upload/h_300,w_250");//it caange a image quality

    res.render("./listings/edit.ejs",{listing,originalImageUrl});

    
   
    
}

module.exports.updateListing=async(req,res)=>{
    if(!req.body.listing){
    throw new ExpressError(400,"Send a Vallid Listing Data");
   }
    let {id}=req.params;
    let listing=await  Listing.findByIdAndUpdate(id,{...req.body.listing});//data in object form{...}
    if(typeof req.file!="undefined"){
        let url=req.file.path;
        let filename=req.file.filename;
        listing.image={url,filename};
        await listing.save();

    }
    req.flash("success","Listing Updated Successfully Done!!");
    res.redirect(`/listing/${id}`);

}
module.exports.deleteListing=async(req,res)=>{
    let {id}=req.params;
     
    let deletelisting=await Listing.findByIdAndDelete(id);
     req.flash("success","Listing Deleted Successfully Done!!");
    res.redirect("/listing");


}