const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

// Database connection
const connectDB = require('./config/database');
connectDB();

// Models
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
const Type = require('./models/Type');

// Routes
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Admin Routes
app.use('/api/admin', adminRoutes);

// Users Routes
// GET /api/users - Get all users or filter by query params
app.get('/api/users', async (req, res) => {
  try {
    let query = {};
    
    if (req.query.email) {
      query.email = req.query.email.toLowerCase();
    }

    let users = await User.find(query);

    // Filter by password if provided (for login)
    if (req.query.password) {
      users = users.filter(user => user.password === req.query.password);
    }

    res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Backward compatibility
app.get('/users', async (req, res) => {
  try {
    let query = {};
    
    if (req.query.email) {
      query.email = req.query.email.toLowerCase();
    }

    let users = await User.find(query);

    if (req.query.password) {
      users = users.filter(user => user.password === req.query.password);
    }

    res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/users/:id - Get user by ID
app.get('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    let user;
    
    // Check if it's a valid MongoDB ObjectId
    if (/^[0-9a-fA-F]{24}$/.test(id)) {
      user = await User.findById(id);
    } else {
      return res.status(400).json({ error: 'Invalid user ID format' });
    }
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /api/users/:id - Delete user (admin only)
app.delete('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check admin token
    const adminToken = req.headers['admin-token'];
    if (adminToken !== process.env.ADMIN_SECRET && adminToken !== 'admin123') {
      return res.status(401).json({ error: 'Unauthorized. Admin access required.' });
    }
    
    // Check if it's a valid MongoDB ObjectId
    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      return res.status(400).json({ error: 'Invalid user ID format' });
    }
    
    const user = await User.findByIdAndDelete(id);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/users - Create new user
app.post('/api/users', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({ error: 'Email already registered' });
    }

    // Create new user
    const newUser = new User({
      name,
      email: email.toLowerCase(),
      password
    });

    await newUser.save();
    res.status(201).json(newUser);
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Backward compatibility
app.post('/users', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({ error: 'Email already registered' });
    }

    const newUser = new User({
      name,
      email: email.toLowerCase(),
      password
    });

    await newUser.save();
    res.status(201).json(newUser);
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Types Routes (Public)
// GET /api/types - Get all types
app.get('/api/types', async (req, res) => {
  try {
    const types = await Type.find().sort({ createdAt: -1 });
    res.json(types);
  } catch (error) {
    console.error('Error fetching types:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/types/:id - Get type by ID
app.get('/api/types/:id', async (req, res) => {
  try {
    const { id } = req.params;
    let type;
    
    if (/^[0-9a-fA-F]{24}$/.test(id)) {
      type = await Type.findById(id);
    } else {
      // Try to find by slug
      type = await Type.findOne({ slug: id });
    }
    
    if (!type) {
      return res.status(404).json({ error: 'Type not found' });
    }
    
    res.json(type);
  } catch (error) {
    console.error('Error fetching type:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Products Routes
// GET /api/products - Get all products or search
app.get('/api/products', async (req, res) => {
  try {
    let query = {};

    // Filter by category if provided
    if (req.query.category) {
      query.category = req.query.category;
    }

    // Filter by type if provided
    if (req.query.type) {
      if (req.query.type === 'all' || req.query.type === '') {
        // Show all products
      } else if (/^[0-9a-fA-F]{24}$/.test(req.query.type)) {
        query.type = req.query.type;
      }
    }

    let products = await Product.find(query).populate('type', 'name description image');

    // Filter by search query if provided
    if (req.query.q) {
      const searchTerm = req.query.q.toLowerCase();
      products = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm)
      );
    }

    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Backward compatibility
app.get('/products', async (req, res) => {
  try {
    let query = {};

    if (req.query.category) {
      query.category = req.query.category;
    }

    let products = await Product.find(query);

    if (req.query.q) {
      const searchTerm = req.query.q.toLowerCase();
      products = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm)
      );
    }

    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/products/:id - Get product by ID
app.get('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    let product;
    
    // Check if it's a valid MongoDB ObjectId (24 hex characters)
    if (/^[0-9a-fA-F]{24}$/.test(id)) {
      product = await Product.findById(id);
    } else {
      // Try to find by numeric ID (for backward compatibility with old data)
      product = await Product.findOne({ id: parseInt(id) });
    }
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Orders Routes
// GET /api/orders - Get all orders (optionally filtered by user email)
app.get('/api/orders', async (req, res) => {
  try {
    let query = {};

    // Filter by user email if provided
    if (req.query.email) {
      query.userEmail = req.query.email.toLowerCase();
    }

    const orders = await Order.find(query).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/orders - Create new order
app.post('/api/orders', async (req, res) => {
  try {
    const { orderId, date, items, totalAmount, paymentMethod, userEmail } = req.body;

    if (!orderId || !items || !totalAmount || !userEmail) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const newOrder = new Order({
      orderId,
      date: date || new Date(),
      items,
      totalAmount,
      paymentMethod,
      userEmail: userEmail.toLowerCase()
    });

    await newOrder.save();
    res.status(201).json(newOrder);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📡 API endpoints available at http://localhost:${PORT}/api`);
  console.log(`🔐 Admin endpoints available at http://localhost:${PORT}/api/admin`);
});
