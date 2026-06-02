// Import the native Node.js HTTP module using CommonJS syntax
const express = require('express');
const mongoose = require('mongoose');
const products = require('./products');
const cors = require('cors');
const app = express();
app.use(cors()); //to allow cross-origin requests from client
app.use(express.json());//to parse json data from client
const port = 3000;
//establish connection to MongoDB database using Mongoose
async function connectToDatabase() {
  await mongoose.connect('mongodb://localhost:27017/ecommerce');
}
let productSchema = new mongoose.Schema({
 
  title:{type:String,required:true},
  price:{type:Number,required:true},
  image:{type:String,required:true}
});
const Product = mongoose.model('Product', productSchema);


app.get('/res', (req, res) => {
  res.json('Hello World!');
});
app.get('/prod', (req, res) => {
  res.json(products);
});
//in this api , get post request from client and add the data to products array
app.post('/prod', (req, res) => {
  const {id,title,price,image} = req.body;
let newProduct = {id,title,price,image} ;
products.push(newProduct);
res.json(newProduct);
});

//   fetch a single product by id
// /8 will fetch the product with id 8
// http://localhost:3000/prod/8
// http://localhost:3000/prod/1/user/92 will fetch the product with id 1 and user with id 92
app.get('/prod/:id/user/:userID', (req, res) => {
  const prodID = parseInt(req.params.id);
  const userID = parseInt(req.params.userID);
  res.json({
    "msg": `User ID is ${userID}`,
    "product": products[prodID - 1],
    "product2": products[prodID]
  });
});

  
app.listen(port, async(err) => {
  if (err) {
    console.error(`Error occurred while starting the server: ${err}`);
  } else {
    console.log(`Server is running on port: http://localhost:${port}`);
  }
  await connectToDatabase();


//   add a sample product to the database using the Product model
//    Product.create({
//     title: 'mphone',
//     price: 9919,
//     image: 'https://example.com/iphone.jpg'
//   })

// find products with title 'mphone' and log them to the console
// let finalProducts = await Product.find({title:'mphone'});
// console.log(finalProducts);


  console.log('Connected to MongoDB database');

});
