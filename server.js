const express=require('express')
const app=express()
const mongoose=require('mongoose')
require('dotenv').config()
const cors=require('cors')

app.use(cors())

const userRouter=require('./Router/userRouter')
const loginRouter=require('./Router/loginRouter')

mongoose.connect(process.env.mongoUrl).then(()=>{
    console.log("data base are connected");
    
}).catch((err)=>{
    console.log(err.message);  
}) 

app.use(express.json())

app.use('/futura',userRouter)
app.use('/login',loginRouter)

app.listen(3000,()=>{
    console.log("server is created");   
})



