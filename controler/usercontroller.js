const user=require('../model/userSchema')
const argon=require('argon2')
async function signupSection(req,res){
    try{
        console.log(req.body);
        req.body.password=await argon.hash(req.body.password)
const savedData=await user.create(req.body)
res.status(200).json({status:"signup success",hello:savedData})
    }catch(err){
res.status(500).json(err.message)
    }
}

async function getDatafromdataBase(req,res){
  try{
const allData=await user.find()
res.status(200).json(allData)
}catch(err){
res.status(500).json(err.message)
}  
}
async function getDatafromdataBaseInsingleData(req,res){
    try{
        console.log(req.query);
        
let singleData=await user.findOne({email:req.query.hello})
res.status(200).json(singleData)
    }catch(err){
res.status(500).json(err)
    }
}

async function getMyprofile(req,res){
        try{
            console.log(req.params.userId);
            console.log(req.headers.token);
            
    let singleData=await user.findById(req.params.userId)
    res.status(200).json(singleData)
        }catch(err){
    res.status(500).json(err)
        }
}

module.exports={signupSection,getDatafromdataBase,getDatafromdataBaseInsingleData,getMyprofile}