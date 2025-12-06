const router=require('express').Router()
const user=require('../model/userSchema')
const { signupSection, getDatafromdataBase, getDatafromdataBaseInsingleData } = require('../controler/usercontroller')
router.post('/uploadData',signupSection)

router.get('/getData',getDatafromdataBase)

router.get('/getSingleData',getDatafromdataBaseInsingleData)
router.get('/getSingleDataById/:userId',async(req,res)=>{
    try{
        console.log(req.params.userId);
        
let singleData=await user.findById(req.params.userId)
res.status(200).json(singleData)
    }catch(err){
res.status(500).json(err)
    }
})

router.put('/upadateData/:id',async(req,res)=>{
    try{
let updateData=await user.findByIdAndUpdate(req.params.id,{$set:req.body},{new:true})
res.status(200).json(updateData)
    }catch(err){
res.status(500).json(err)
    }
})

router.put('/updatedatafromquery',async(req,res)=>{
    try{
let b=await user.findOneAndUpdate({mobile:req.query.phone},{$set:req.body},{new:true})
res.status(200).json(b)
    }catch(err){
res.status(500).json(err)
    }
})

router.delete('/deleteData/:id',async(req,res)=>{
    try{
await user.findByIdAndDelete(req.params.id)
res.status(200).json({message:"userDeleted"})
    }catch(err){
res.status(500).json(err)
    }
})


module.exports=router