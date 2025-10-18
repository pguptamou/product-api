const express= require("express");
const mongoose= require("mongoose");
const morgan= require("morgan");
const dotenv= require("dotenv");
const path= require("path");
dotenv.config();
const app= express();
app.use(express.static(path.join(__dirname,"public")));
app.use(express.json());
app.use(morgan("dev"));
const productRoutes= require("./routes/productRoutes");




// const PORT=5000;
// Mongo Db connection


mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB connection"))
.catch((err)=>console.log("connection error", err));
const {validateProduct, errorHandler}= require("./middleware/validateProduct");



// Routes

app.get("/", (req, res)=>{
    res.sendFile(path.join(__dirname, "/public/index.html"));
})


app.listen(process.env.PORT, ()=>console.log(`server running on port ${process.env.PORT}`));

// -------Schema & Model-----
//-------- Product Schema-----



// Get all Product
app.use("/products", productRoutes);


// Delete Product


app.use(errorHandler);