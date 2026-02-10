const mongoose=require("mongoose");
const initdata=require("../init/data.js");
const Listing=require("../modules/listing.js");
main()
.then((res)=>{
    console.log("Data Base connected sucessfully");
})
.catch(err => console.log(`db connection failed ${err}`));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');

  
}

const initDB=async()=>{
   await Listing.deleteMany({});//delete all data before collection
   initdata.data=initdata.data.map((obj)=>({...obj,owner:"69870daf1aedfbf6131a785d"}));
   await Listing.insertMany(initdata.data);//insert data
   console.log("initialized data sucessfully");

}
initDB();