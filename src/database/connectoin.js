import mongoose from "mongoose"
export const dataconnection=()=>{
    mongoose.connect('mongodb://localhost:27017/nti-blogwithvaledation').then(()=>{
        console.log("data connected");
        
    }).catch((err)=>{
        console.log(err);
        
    })
}