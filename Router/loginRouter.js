const router=require('express').Router()
const user=require('../model/userSchema')
const argon=require('argon2')
const jwt=require('jsonwebtoken')
router.post('/loggedData',async(req,res)=>{
    try{
const findEmail=await user.findOne({email:req.body.email})
if(!findEmail){
    res.status(400).json('inavalid email')
}
console.log(findEmail);
  if (await argon.verify(findEmail.password, req.body.password)) {
    const accessToken=jwt.sign({id:findEmail._id},process.env.secKey,{expiresIn:"1d"})
 res.status(200).json({message:"Login success",token:accessToken,userId:findEmail._id})
  } else {
    res.status(400).json("invalid email and password")
  }
    }catch(err){
res.status(500).json(err)
    }
})


module.exports=router