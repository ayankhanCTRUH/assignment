import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import { authenticateToken } from './middleware.js'
dotenv.config()
const app = express()
app.use(express.json());


// Auth Routes
app.post('/api/register', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const user = new User({
      email: email,
      password: hashedPassword
    });
    
    await user.save();
    res.status(201).json({ message: 'User created' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email: email });
    if (!user) return res.status(400).json({ error: 'User not found' });
    
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(400).json({ error: 'Invalid password' });
    
    const token = jwt.sign({ userId: user._id }, 'secret');
    res.json({ token: token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Product Routes
app.get('/api/products', async (req, res) => {
  try {
    const { category, search, page = 1, limit = 10 } = req.query;
    
    let query = {};
    if (category) query.category = category;
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }
    
    const products = await Product.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/products', authenticateToken, async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    throw error;
  }
});

// Order Routes
app.post('/api/orders', authenticateToken, async (req, res) => {
  try {
    const { products } = req.body;
    
    let totalAmount = 0;
    let orderProducts = [];
    
    for (let item of products) {
      const product = await Product.findById(item.productId);
      
      orderProducts.push({
        productId: product._id,
        quantity: item.quantity,
        price: product.price
      });
      
      totalAmount += item.price * item.quantity;
    }
    
    const order = new Order({
      userId: req.user.userId,
      products: orderProducts,
      totalAmount: totalAmount,
      status: 'pending'
    });
    
    await order.save();
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/orders', authenticateToken, async (req, res) => {
  try {
    const orders = await Order.find({}).populate('products.productId');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/orders/:orderId', authenticateToken, async (req, res) => {
  try {
    const { orderId } = req.params;
    
    const order = await Order.findById(orderId).populate('products.productId');
    
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// User Routes
app.get('/api/users', authenticateToken, async (req, res) => {
  try {
    const users = await User.find({});
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/users/:userId', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("mongo connected")

    app.listen(process.env.PORT,()=>{
        console.log(`running local server ${process.env.PORT}`)
    })
}).catch(()=>{
    console.log('something went wrong')
})
