const express = require('express');
const app = express()



const connectDb = require('./config/db');
const ProductRoute=require("./router/productRouter")
app.use(express.json())


app.use("/uploads",express.static("uploads"))



app.get("/",(req,res)=>{
   res.send("server is working ")
})


//create data
app.use("/",ProductRoute)

connectDb()
app.listen(3002,()=>{
    console.log("server .started")
})