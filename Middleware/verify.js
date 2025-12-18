const jwt=require('jsonwebtoken')
require('dotenv').config()
function verifyToken(req,res,next){
console.log("blocked");
let token=req.headers.token
if(token){
jwt.verify(token,process.env.secKey,(err,data)=>{
if(err) return res.status(401).json("Invalid token")
    console.log("user id",data);
if(data.id==req.params.userId){
next()
}else{ 
    return res.status(401).json("Please check your Id and Token")
}  
})
}else{
    return res.status(401).json("Token not found!")
}
}

module.exports={verifyToken}