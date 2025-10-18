function validateProduct(req, res, next){
    const {name, category, price, inStock}= req.body;
    //check required fields
    if(!name||!category||price===undefined){
        return res.status(400).json({
            success:false,
            message:"Name, category & price are required fields",
        });
    }
    // check price must be number & >=0
    if(typeof price!=="number"|| price<0){
        return res.status(400).json({
            success:false,
            message:"Price must be a positive number",
        });
    }
    // check inStock must be boolean if provided

    if(inStock!== undefined && typeof inStock !== "boolean"){
        return res.status(400).json({
            success:false,
            message:" inStock must be true or false",
        });
    }
    next();// if all good continue
}
// custom error handler middleware
function errorHandler(err, req, res, next){
    console.error(err.stack);
    res.status(err.status||500).json({
        success:false,
        message:err.message||"server error"
    });
}
module.exports= {validateProduct, errorHandler};