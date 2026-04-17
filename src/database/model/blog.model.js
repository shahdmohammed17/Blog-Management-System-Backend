import mongoose from "mongoose";
const blogSchema =new mongoose.Schema({
    title:{
        type:String,
        require:true
    },
    userId:{
        type:mongoose.Types.ObjectId,
        ref :"users",
        required :true
    },
isDelete:{
    type:Boolean,
    default:false
}}
)
export const blogModel = mongoose.model("blogs",blogSchema)