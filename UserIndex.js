const express=require("express");
const app=express()

const connectDb=require("./config/db")
const userRoute=require("./router/AuthRouter")
app.use(express.json())
app.get("/",(req,res)=>{
    res.send("server.started")
})
app.use("/",userRoute)
connectDb()
app.listen(3002,(req,res)=>{
    console.log("server started");
})

