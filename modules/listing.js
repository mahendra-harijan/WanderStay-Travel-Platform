const mongoose=require("mongoose");
const Schema = mongoose.Schema;
const Review=require("./review.js");


const listingSchema =new Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    
    image:{
        filename:String,
        url:{type:String,
            // used for set a default url is not
            default: "https://images.unsplash.com/photo-1717167398817-121e3c283dbb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=600",
            // used for set a default if input url is not
            set:(v)=> v===""? "https://images.unsplash.com/photo-1717167398817-121e3c283dbb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=600":v

        }
        
    },
    price:{
        type:Number,
        required:true,
    },
    location:{
        type:String,
        required:true,
    },
    country:{
        type:String,
        required:true,
    },
     category: {
        type: String,
        enum: [
            "Trending",
            "Room", 
            "Iconic Cities",
            "Mountains",
            "Castels",
            "Amazing Pools",
            "Camping",
            "Farms",
            "Arctic"
        ],
        required: true // optional: you can set this based on your requirements
    },
    reviews:[
        {
        type:Schema.Types.ObjectId,
        ref:"Review"
        }
    ],
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User"
        },

})
// we delete listing then delete a review (post mongo middleware)
listingSchema.post("findOneAndDelete",async(listing)=>{
    if(listing){
        await Review.deleteMany({_id:{$in:listing.reviews}});
    }
})


const Listing =mongoose.model("Listing",listingSchema);
module.exports=Listing;
