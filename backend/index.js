const port = 4000;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const cors = require("cors");

// Middleware
app.use(express.json());
app.use(cors());

// Database Connection
mongoose.connect("mongodb+srv://aydenfudagne_db_user:007007007@cluster0.8ohmooj.mongodb.net/REACT-TUTORIAL")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("MongoDB Error:", err));

// Basic API endpoint
app.get("/", (req, res) => {
  res.send("Express App is Running");
});

// Image storage engine
const storage = multer.diskStorage({
  destination: './upload/images',
  filename:(req,file,cb)=>{
    return cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`)
  }
})

const upload = multer({storage:storage})

// Creating Upload Endpoint for images
app.use('/images', express.static('upload/images'));

app.post("/upload", upload.single('product'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            success: 0,
            message: "No file uploaded"
        });
    }
    
    res.json({
        success: 1,
        image_url: `http://localhost:${port}/images/${req.file.filename}`
    });
});

// Schema Definitions
const Product = mongoose.model("Product",{
  id:{
    type: Number,
    required:true,
  },
  name:{
   type:String,
   required:true,
  },
  image:{
    type:String,
    required:true,
  },
  category:{
    type:String,
    required:true,
  },
  new_price:{
   type: Number,
    required:true, 
  },
   old_price:{
   type: Number,
    required:true, 
  },
   date:{
   type: Date,
    default:Date.now, 
  },
  avilable:{
    type:Boolean,
    default:true,
  },
})

const Users = mongoose.model('Users',{
 name:{
   type:String,
 },
 email:{
  type:String,
  unique:true,
 },
 password:{
   type:String,
 },
  cartData:{
   type:Object,
   default: {}
 },
  date:{
   type:Date,
   default:Date.now,
 },
})

// Middleware
const fetchUser = async (req, res, next) => {
  const token = req.header('auth-token');
  if(!token){
    return res.status(401).send({ errors: "Please authenticate using a valid token"})
  }
  else{
    try{
      const data = jwt.verify(token,'secret_ecom');
      req.user = data.user;
      next();
    }catch(error){
      res.status(401).send({ errors: "Please authenticate using a valid token"})
    }
  }
}

// Product Routes
app.post('/addproduct',async (req, res)=>{
  let products = await Product.find({});
  let id;
  if(products.length>0){
    let last_product_array = products.slice(-1);
    let last_product = last_product_array[0];
    id = last_product.id + 1;
  }
  else{
    id=1;
  }
const product = new Product({
  id:id,
  name:req.body.name,
  image:req.body.image,
  category:req.body.category,
  new_price:req.body.new_price,
  old_price:req.body.old_price,
});

console.log(product);
await product.save();
console.log("saved");
res.json({
  success:true,
  name:req.body.name,
})
})

app.post('/removeproduct', async(req, res)=>{
await Product.findOneAndDelete({id:req.body.id});
console.log("Removed");
res.json({
  success: true,
  name:req.body.name
})
})

app.get('/allproducts', async(req, res)=>{
let products =await Product.find({});
console.log("all products fetched");
res.send(products);
})

// User Routes
app.post('/signup', async(req, res)=>{
  let check = await Users.findOne({email:req.body.email});
  if(check){
    return res.status(400).json({success:false,errors:'existing user found with the same email address'})
  }
  
  const user = new Users({
    name:req.body.username,
    email:req.body.email,
    password:req.body.password,
  })
  await user.save();
  const data = {
    user:{
      id:user.id
    }
  } 
  const token = jwt.sign(data, 'secret_ecom');
  res.json({success:true, token})
})

app.post("/login",async(req, res)=>{
let user = await Users.findOne({email:req.body.email});
if(user){
  const passCompare = req.body.password === user.password;
  if(passCompare){
    const data = {
      user:{
        id:user.id
      }
    }
    const token = jwt.sign(data,'secret_ecom');
    res.json({success:true, token});
  }
  else{
    res.json({success:false, errors:"Wrong Password"});
  }
}
else{
 res.json({success:false, errors:"Wrong Email Id"}); 
}
})

// Cart Routes
app.get('/getcart', fetchUser, async (req, res) => {
  try {
    let userData = await Users.findOne({_id:req.user.id});
    res.json(userData.cartData || {});
  } catch (error) {
    console.error("Get cart error:", error);
    res.status(500).json({success:false, error:"Failed to fetch cart"});
  }
})

app.post('/addtocart', fetchUser, async (req, res) => {
  try {
    console.log("Adding to cart, itemId:", req.body.itemId);
    
    let userData = await Users.findOne({_id:req.user.id});
    if (!userData) {
      return res.status(404).json({success:false, error:"User not found"});
    }
    
    // Initialize cartData if it doesn't exist
    if (!userData.cartData) {
      userData.cartData = {};
    }
    
    const itemId = req.body.itemId.toString();
    
    // Initialize item count if it doesn't exist
    if (!userData.cartData[itemId]) {
      userData.cartData[itemId] = 0;
    }
    
    userData.cartData[itemId] += 1;
    
    await Users.findOneAndUpdate(
      {_id:req.user.id}, 
      {cartData:userData.cartData}
    );
    
    console.log("Cart updated:", userData.cartData);
    res.json({
      success:true, 
      message:"Added to cart", 
      cartData: userData.cartData
    });
    
  } catch (error) {
    console.error("Add to cart error:", error);
    res.status(500).json({success:false, error:"Failed to add to cart"});
  }
})

app.post('/removefromcart', fetchUser, async (req, res) => {
  try {
    console.log("Removing from cart, itemId:", req.body.itemId);
    
    let userData = await Users.findOne({_id:req.user.id});
    if (!userData) {
      return res.status(404).json({success:false, error:"User not found"});
    }
    
    // Initialize cartData if it doesn't exist
    if (!userData.cartData) {
      userData.cartData = {};
    }
    
    const itemId = req.body.itemId.toString();
    
    // Initialize item count if it doesn't exist
    if (!userData.cartData[itemId]) {
      userData.cartData[itemId] = 0;
    }
    
    if(userData.cartData[itemId] > 0) {
      userData.cartData[itemId] -= 1;
      
      // Remove the key if quantity becomes 0
      if (userData.cartData[itemId] === 0) {
        delete userData.cartData[itemId];
      }
    }
    
    await Users.findOneAndUpdate(
      {_id:req.user.id}, 
      {cartData:userData.cartData}
    );
    
    console.log("Cart updated:", userData.cartData);
    res.json({
      success:true, 
      message:"Removed from cart", 
      cartData: userData.cartData
    });
    
  } catch (error) {
    console.error("Remove from cart error:", error);
    res.status(500).json({success:false, error:"Failed to remove from cart"});
  }
})

// Other Routes
app.get('/newcollections', async(req, res)=>{
let products = await Product.find({});
let newcollection = products.slice(1).slice(-8);
console.log("NewCollection Fetched");
res.send(newcollection);
})

app.get('/popularinwomen', async(req, res)=>{
let products = await Product.find({category:"women"});
let popular_in_women = products.slice(0,4);
console.log("popular in women Fetched");
res.send(popular_in_women);
})

app.get('/relatedproducts', async(req, res)=>{
let products = await Product.find({});
let relatedproduct = products.slice(1).slice(-8);
console.log("Relatedproducts Fetched");
res.send(relatedproduct);
})

app.listen(port, (error) => {
  if (!error) {
    console.log("Server Running on port " + port);
  } else {
    console.log("Error: " + error);
  }
});