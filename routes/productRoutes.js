const express= require("express");
const router= express.Router();
const Product= require("../models/Product");
const {validateProduct, errorHandler} = require("../middleware/validateProduct");

router.get("/",async(req, res, next)=>{
    try{
        const {category}= req.query;
        let filter={};
        if(category)
            filter.category= category;
        const products= await Product.find(filter);
        res.json(products);
    }catch(err){
        next(err);

    }
});
//Get product by Id
router.get("/:id", async(req, res, next)=>{
    try{
        const product= await Product.findById(req.params.id);
        if(!product){
            const error= new Error("Product not found");
            error.status=404;
            throw error;
        }
        res.json(product);

    }catch(err){
        next(err);

    }
});
// Post create Product (form/body input)
router.post("/", validateProduct, async(req, res, next)=>{
    try{
        const newProduct= new Product(req.body);
        const saved= await newProduct.save();
        res.status(201).json(saved);

    }catch(err){
        next(err);

    }
});

// update product (PUT)
router.put("/:id", validateProduct, async (req, res, next) => {
  try {
    const updateProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updateProduct) {
      const error = new Error("Product not found");
      error.status = 404;
      throw error;
    }

    res.json({
      success: true,
      message: "Product updated successfully",
      data: updateProduct,
    });
  } catch (err) {
    next(err);
  }
});
router.delete("/:id", async(req, res, next)=>{
    try{
        const deleteProduct= await Product.findByIdAndDelete(req.params.id);
        if(!deleteProduct){
            const error= new Error("Product not found");
            error.status=404;
            throw error;
        }
        res.json({
            success:true,
            message:"Product deleted successfully"
        });

    }catch(err){
        next(err);

    }
})
module.exports=router;