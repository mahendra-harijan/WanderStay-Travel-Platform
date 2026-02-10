const User=require("../modules/user.js");

module.exports.renderSignup=(req,res)=>{
     res.render("./user/signup.ejs");
};
module.exports.renderLogin=(req,res)=>{
    res.render("user/login.ejs");

}
module.exports.userSignup=async(req,res)=>{
    try{
    let {username,email,password}=req.body;
    const newUser=new User ({email,username});
    const registeredUser=await User.register(newUser,password);
    req.login(registeredUser,(err)=>{// it provide a automtic login after signup
        if(err){
            return next(err);
        }
        req.flash("success","Welcome in a Wanderlust!!");
        res.redirect("/listing");
    })
    
    }
    catch(e){
        req.flash("error",e.message);
        res.redirect("/signup");
    }
   
};
module.exports.userLogin=async(req,res)=>{
    req.flash("success","Welcome in Wanderlust");
    let redirUrl=res.locals.redirectUrl||"/listing"// if direct login then originalurl is undefined
    res.redirect(redirUrl);// it redirect to original path
};

module.exports.userlogout=(req,res,next)=>{
    req.logout((err)=>{// it provide a logout
        req.flash("success","You logout SuccessFully!!");
        res.redirect("/listing");

    })

};