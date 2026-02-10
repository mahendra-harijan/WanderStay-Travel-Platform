const express=require("express");
const router=express.Router();
const AboutController=require("../controllers/aboutus.js");
router.get("/aboutus",AboutController.renderAboutPage);
module.exports=router;