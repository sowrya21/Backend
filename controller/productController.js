const Product = require("../models//product")
const addProduct=async(req,res)=>{
try{

 const product = await Product.create({
    name:req.body.name,
    price:req.body.price,
    description:req.body.description,
    image:req.file.path
 });
 res.status(201).json({
    message: "products added",
    product
 })

}catch(err){
res.status(500).json({
    message: err,
    
 })
}
}
module.exports={addProduct}