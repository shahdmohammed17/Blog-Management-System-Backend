
import { Router } from "express";
import { userModel } from "../../database/model/user.model.js";
import bcrypt from "bcrypt";
import { validationSchema } from "../../database/validation/user.validation.js";
import { loginSchema } from "../../database/validation/user.validation.js";
import { generateToken } from "../../utils/jwt.js"


 const router =Router()

router.get("/", async(req,res)=>{
    let usersdata=await userModel.find()
    res.json({messge:"sucess" , test:usersdata} )
})
router.post("/signUp", async(req,res)=>{
     const { error } = validationSchema.validate(req.body)

  if (error) {
    return res.json({ message: error.details[0].message })
  }
    let{name,email,password,phone}=req.body
    let exsistedUser=await userModel.findOne({email})
    let hashedPassword = await bcrypt.hash(password,10)
    if(exsistedUser){
        res.json({messge:"user already exsists"})
    }else{
        let addeduser=await userModel.insertMany({name,email,password:hashedPassword,phone})
        res.json({messge:"user added ", addeduser})
    }
})
router.post("/login", async (req,res) => {

  const { error } = loginSchema.validate(req.body)

  if (error) {
    return res.json({ message: error.details[0].message })
  }

  let { email, password } = req.body

  let user = await userModel.findOne({ email })

  if (!user) {
    return res.json({ message: "email or password is incorrect" })
  }

  let match = await bcrypt.compare(password, user.password)

  if (match) {
      let token = generateToken(user._id)
      res.json({message:"login successfully", token})
  } else {
    res.json({ message: "email or password is incorrect" })
  }

})
router.get("/getuserbyid/:id",async (req,res) => {
    let{id}=req.params
    let user= await userModel.findById(id)
    if (user) {
        res.json({messge:"user found ",data:user})
    } else {
        res.json({messge:"user not found"})
    }
})
// msh fahmaaaaaaaa 
router.put("/updateuser", async (req, res) => {
    let { id } = req.query
    if(!id){
       return res.json({message:"user not found"})
    }

    const { error } = validationSchema.validate(req.body)
    if (error) {
      return res.json({ message: error.details[0].message })
    }

    let { name, email, password, phone } = req.body
    let hashedPassword = password ? await bcrypt.hash(password, 10) : undefined
//password ? await bcrypt.hash(password, 10) : undefined
/**
 * if(password){
 * hashedPassword =  await bcrypt.hash(password, 10)
 * }else {
 * hashedPassword = undefined}
 */
    let updateData = { name, email, phone }
    if(hashedPassword) updateData.password = hashedPassword

    let updateduser = await userModel.findByIdAndUpdate(id, updateData, { new: true })

    if (updateduser) {
        let token = generateToken(updateduser._id)
        res.json({ message: "user updated", updateduser, token })
    } else {
        res.json({ message: "user not found" })
    }
})

router.delete("/delete",async (req,res) => {
    let {id} =req.query
    let deleteduser=await userModel.findByIdAndDelete(id)
    if (deleteduser) {
        res.json({messge:"user deleted"})
    }else{
        res.json({messge:"user not found"})
    }
})
router.put("/userdisable/:id", async (req,res) => {
    let {id}=req.params
    let userdata =await userModel.findOne({ _id:id})
    if(userdata.isDelete){
        return res.json({messge:"user aready soft deleted"})
    }
    let user=await userModel.findByIdAndUpdate(
        id,
        {isDelete:true},
        {new:true}
    )
    res.json({messge:"user soft delete successfuly"})
})
router.put("/userrestore/:id", async (req,res) => {
    let {id}=req.params
    let userdata =await userModel.findOne({ _id:id})
    if(!userdata.isDelete){
        return res.json({messge:"user aready restore"})
    }
    let user=await userModel.findByIdAndUpdate(
        id,
        {isDelete:false},
        {new:true}
    )
    res.json({messge:"user unsoft delete successfuly"})
})
export default router;