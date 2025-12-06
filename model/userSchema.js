const mongoose=require('mongoose')


const userData=new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    mobile:{type:String,required:true,unique:true},
    address:{type:String,required:true},
    password:{type:String,required:true}
})

module.exports=mongoose.model('demoUser',userData)