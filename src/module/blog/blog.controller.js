import { Router } from "express";
import { blogModel } from "../../database/model/blog.model.js";
 const router =Router()

router.get("/test", async(req,res)=>{
    let blogsdata=await blogModel.find()
    res.json({messge:"sucess blog" , test:blogsdata} )
})
router.post("/createblog",async (req,res) => {
    let{title,userId}=req.body
    let blog = await blogModel.findOne({title,userId})

    if(blog){
        return res.json({message:"blog already exists"})
    }

    let newBlog = await blogModel.create({title,userId})

    res.json({message:"blog added successfully", newBlog})
    
})

router.get("/allblog",async (req,res) => {
    let blog= await blogModel.find().populate({
        path:'userId',
        Select:'-password -isdeleted'
    })
    if (blog.length==0) {
        res.json({message:"blogs is empty"})
    } else {
        res.json({message:"blogs found",blog})
    }
})

router.get("/getblogbyid/:id",async (req,res) => {
    let{id}=req.params
    let blog= await blogModel.findById(id)
    if (blog) {
        res.json({message:"blog found ",data:blog})
    } else {
        res.json({message:"blog not found"})
    }
})
router.put("/updateblog",async (req,res) => {
    let {id}=req.query
    let {title,userId} =req.body
    let updatedblog=await blogModel.findByIdAndUpdate(
        id,
        {title,userId},
        {new:true}
    )
    if (updatedblog) {
        res.json({message:"blog updated", updatedblog})
    }
})
router.delete("/delete/:id",async (req,res) => {
    let {id} =req.params
    let deletedblog=await blogModel.findByIdAndDelete(id)
    if (deletedblog) {
        res.json({message:"blog deleted"})
    }else{
        res.json({message:"blog not found"})
    }
})
router.put("/blogdisable/:id", async (req,res) => {
    let {id}=req.params
    let blogdata =await blogModel.findOne({ _id:id})
    if(blogdata.isDelete){
        return res.json({message:"blog aready soft deleted"})
    }
    let blog=await blogModel.findByIdAndUpdate(
        id,
        {isDelete:true},
        {new:true}
    )
    res.json({message:"blog soft delete successfuly"})
})
router.put("/blogrestore/:id", async (req,res) => {
    let {id}=req.params
    let blogdata =await blogModel.findOne({ _id:id})
    if(!blogdata.isDelete){
        return res.json({message:"blog aready restore"})
    }
    let blog=await blogModel.findByIdAndUpdate(
        id,
        {isDelete:false},
        {new:true}
    )
    res.json({message:"blog unsoft delete successfuly"})
})
export default router;