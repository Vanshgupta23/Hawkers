import mongoose from "mongoose";

export const connectDB = async()=>{
    await mongoose.connect('mongodb+srv://vansh:9695585920@cluster0.qn0cx.mongodb.net/HAWKERS ').then(()=>console.log("DB Connected"));
}

//lXOs5Vc8r7Xra0Ge



//