if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}
const express=require("express");
const app=express();
const mongoose=require("mongoose");
// const Listing=require("./modules/listing.js");
const path=require("path");// it required for ejs
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate")//for ejs mate
// const wrapAsync=require("./utils/wrapAsync.js");
const ExpressError=require("./utils/ExpressError.js");
const session=require("express-session");
const MongoStore = require("connect-mongo");
const flash=require("connect-flash");
const passport = require("passport");
const LocalStrtegy =require("passport-local");
const User=require("./modules/user.js");

const listingRoute=require("./routes/listing.js");
const reviewRoute=require("./routes/review.js");
const userRoute=require("./routes/user.js");
const aboutRoute=require("./routes/aboutus.js");
const dburl=process.env.ATLAS_DB;
// const dburl = "mongodb://127.0.0.1:27017/wanderlust";
const store = MongoStore.create({
    mongoUrl: dburl,
    // Remove crypto for now to fix the error
    crypto: {
        secret: process.env.SECRET_KEY,
    },
    touchAfter: 24 * 3600,
});

store.on("error", (err) => {
    console.log("Error in MONGO SESSION STORE", err);
});


const sessionOption = {
    // store,
    secret: process.env.SECRET_KEY || 'development-secret-key-32-chars-minimum',
    resave: false,
    saveUninitialized: true,
    cookie: {
        maxAge: 1000 * 7 * 24 * 60 * 60, // 7 days
        httpOnly: true
    }
};

app.use(session(sessionOption));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrtegy(User.authenticate()));
// use static serialize and deserialize of model for passport session support
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


// middleware for a flash mesage
app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currUser=req.user;
   
    next();
});


app.engine("ejs",ejsMate);//set engine of ejs mate
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));// it used dor a read a data from the ejs file
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname,"/public")));// for a static file use for styling
app.use("/listing",listingRoute);
app.use("/listing/:id/reviews",reviewRoute);
app.use("/",userRoute);
app.use("/",aboutRoute);
app.get("/",(req,res)=>{
    res.redirect("/listing");
})
app.get("/ping",(req,res)=>{
    res.send("Server is running");
});



const port=4000;
main()
.then((res)=>{
    console.log("Data Base connected sucessfully");
})
.catch(err => console.log(`db connection failed ${err}`));

async function main() {
  await mongoose.connect(dburl);

  
}

//Handle for all route which is not exist
app.use( (req,res,next)=>{
    let error=next(new ExpressError (404,"Page Not Found"))
    
})
//middleware error Handling
app.use((err,req,res,next)=>{
    let {statusCode=500,message="Something Went Wrong!"}=err;
    res.status(statusCode).render("error.ejs", { err });
})

app.listen(port,(res)=>{
    console.log(`http://localhost:${port}`);

});