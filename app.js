//import express from 'express'
const express = require('express');
const app = express();


//define your middleware
app.use(express.json());



//define your routes
app.get('/', (req, res) => {
  res.send('Welcome to my first assignment project');
});


app.get('/api/data', (req, res) => {
    const data = {
        message: 'This is some data from the server',
        timestamp: new Date().toISOString()
    };
    res.json(data);
});


//define your ID
let nextId = 1;


// create a product 
app.post('/api/products', (req, res) => {
    const { name, price, description, size, color, quantity, weight, durability, style, warranty} = req.body;
    if (!name || !price || !description || !size || !color || !quantity || !weight || !durability || !style || !warranty) {
        return res.status(400).json({ error: 'All fields are required' });
    }  
git 
      const newProduct = {
        id: nextId++,
         name, price, description, size, color, quantity, weight, durability, style, warranty
    };
    products.push(newProduct);
    res.status(201).json(newProduct);   
});
   

//get a single product
app.get('/api/products/:id', (req, res) => {
       const id = Number(req.params.id);
    const product = products.find((p) => p.id === id);
    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
});

    
//get all products
app.get('/api/products', (req, res) => {
    res.json(products);
}); 


//update a single product
app.put('/api/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const productIndex = products.findIndex((p) => p.id === id);
    if (productIndex === -1) {
        return res.status(404).json({ error: 'Product not found' });
    }
    const { name, price, description, size, color, quantity, weight, durability, style, warranty } = req.body;
    if (!name || !price || !description || !size || !color || !quantity || !weight || !durability || !style || !warranty) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    products[productIndex] = { ...products[productIndex], name, price, description, size, color, quantity, weight, durability, style, warranty };
    res.json(products[productIndex]);
});


//delete a single product
app.delete('/api/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const productIndex = products.findIndex((p) => p.id === id);
    if (productIndex === -1) {
        return res.status(404).json({ error: 'Product not found' });
    }
    products.splice(productIndex, 1);
    res.json({ message: 'Product deleted successfully' });
});


//define your data storage
const products = [];


/**
 * C - Create (POST)
 * R - Read (GET)
 * U - Update (PUT/PATCH)
 * D - Delete (DELETE)
 */



//Define your port
const PORT = 3106;


app.listen(3106, () => {
  console.log('Server is running on port 3106');
});



app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});





