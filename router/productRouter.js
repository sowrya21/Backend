const express=require("express")
const router=express.Router();
const multer=require('multer');


const {addProduct}=require("../controller/productController");
const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"uploads/");

    },
        filename:(req,file,cb)=>{
            cb(null,Date.now()+"-"+file.originalname)
        }
    
})
const upload=multer({
    storage
})
router.post("/add/products",upload.single("image"),addProduct );
module.exports=router;