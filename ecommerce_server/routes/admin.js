const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Admin = require('../models/Admin');
const Type = require('../models/Type');
const upload = require('../middleware/upload');
const { checkAdminAuth } = require('../middleware/auth');
const path = require('path');
const fs = require('fs');

// Admin Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Default admin check (in production, use proper authentication)
    const defaultAdminEmail = 'admin@example.com';
    if (email.toLowerCase() === defaultAdminEmail && password === 'admin123') {
      // In production, generate JWT token here
      res.json({ 
        success: true, 
        message: 'Login successful',
        token: 'admin123', // Simple token for now
        admin: { email: defaultAdminEmail, name: 'Admin' }
      });
    } else {
      // Check in database
      const admin = await Admin.findOne({ 
        email: email.toLowerCase(), 
        password 
      });
      
      if (admin) {
        res.json({ 
          success: true, 
          message: 'Login successful',
          token: 'admin123',
          admin: { email: admin.email, name: admin.name || 'Admin' }
        });
      } else {
        res.status(401).json({ error: 'Invalid email or password' });
      }
    }
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create Admin User (for initial setup)
router.post('/create', async (req, res) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email: email.toLowerCase() });
    if (existingAdmin) {
      return res.status(409).json({ error: 'Admin with this email already exists' });
    }

    const admin = new Admin({
      email: email.toLowerCase(),
      password,
      name: name || 'Admin'
    });

    await admin.save();
    res.status(201).json({ 
      message: 'Admin created successfully',
      admin: { email: admin.email, name: admin.name }
    });
  } catch (error) {
    console.error('Error creating admin:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all products (admin)
router.get('/products', checkAdminAuth, async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get single product (admin)
router.get('/products/:id', checkAdminAuth, async (req, res) => {
  try {
    const { id } = req.params;
    let product;
    
    // Check if it's a valid MongoDB ObjectId
    if (/^[0-9a-fA-F]{24}$/.test(id)) {
      product = await Product.findById(id);
    } else {
      // Try to find by numeric ID (for backward compatibility)
      product = await Product.findOne({ id: parseInt(id) });
    }
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create product with image upload
router.post('/products', checkAdminAuth, upload.single('image'), async (req, res) => {
  try {
    const { name, category, type, new_price, old_price, description } = req.body;

    if (!name || !category || !new_price) {
      return res.status(400).json({ error: 'Name, category, and price are required' });
    }

    // Handle image upload
    let imagePath = '';
    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`;
    } else {
      return res.status(400).json({ error: 'Image is required' });
    }

    // Handle type - can be ObjectId or empty
    let typeId = null;
    let typeName = '';
    if (type && type !== '' && type !== 'null') {
      // Check if it's a valid ObjectId
      if (/^[0-9a-fA-F]{24}$/.test(type)) {
        const typeDoc = await Type.findById(type);
        if (typeDoc) {
          typeId = type;
          typeName = typeDoc.name;
        }
      }
    }

    const product = new Product({
      name,
      category,
      type: typeId,
      typeName: typeName,
      image: imagePath,
      new_price: parseFloat(new_price),
      old_price: old_price ? parseFloat(old_price) : null,
      description: description || ''
    });

    await product.save();
    res.status(201).json(product);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update product
router.put('/products/:id', checkAdminAuth, upload.single('image'), async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, type, new_price, old_price, description } = req.body;
    
    let product;
    // Check if it's a valid MongoDB ObjectId
    if (/^[0-9a-fA-F]{24}$/.test(id)) {
      product = await Product.findById(id);
    } else {
      // Try to find by numeric ID
      product = await Product.findOne({ id: parseInt(id) });
    }

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Update fields
    if (name) product.name = name;
    if (category) product.category = category;
    
    // Handle type update
    if (type !== undefined) {
      if (type && type !== '' && type !== 'null') {
        if (/^[0-9a-fA-F]{24}$/.test(type)) {
          const typeDoc = await Type.findById(type);
          if (typeDoc) {
            product.type = type;
            product.typeName = typeDoc.name;
          }
        }
      } else {
        product.type = null;
        product.typeName = '';
      }
    }
    
    if (new_price) product.new_price = parseFloat(new_price);
    if (old_price !== undefined) product.old_price = old_price ? parseFloat(old_price) : null;
    if (description !== undefined) product.description = description;

    // Handle new image upload
    if (req.file) {
      // Delete old image if exists
      if (product.image && product.image.startsWith('/uploads/')) {
        const oldImagePath = path.join(__dirname, '..', product.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      product.image = `/uploads/${req.file.filename}`;
    }

    await product.save();
    res.json(product);
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete product
router.delete('/products/:id', checkAdminAuth, async (req, res) => {
  try {
    const { id } = req.params;
    
    let product;
    // Check if it's a valid MongoDB ObjectId
    if (/^[0-9a-fA-F]{24}$/.test(id)) {
      product = await Product.findById(id);
    } else {
      // Try to find by numeric ID
      product = await Product.findOne({ id: parseInt(id) });
    }

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Delete associated image
    if (product.image && product.image.startsWith('/uploads/')) {
      const imagePath = path.join(__dirname, '..', product.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ========== TYPE/COLLECTION ROUTES ==========

// Get all types
router.get('/types', checkAdminAuth, async (req, res) => {
  try {
    const types = await Type.find().sort({ createdAt: -1 });
    res.json(types);
  } catch (error) {
    console.error('Error fetching types:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get single type
router.get('/types/:id', checkAdminAuth, async (req, res) => {
  try {
    const type = await Type.findById(req.params.id);
    if (!type) {
      return res.status(404).json({ error: 'Type not found' });
    }
    res.json(type);
  } catch (error) {
    console.error('Error fetching type:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create type with image upload
router.post('/types', checkAdminAuth, upload.single('image'), async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name || !description) {
      return res.status(400).json({ error: 'Name and description are required' });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'Image is required' });
    }

    const type = new Type({
      name,
      description,
      image: `/uploads/${req.file.filename}`
    });

    await type.save();
    res.status(201).json(type);
  } catch (error) {
    console.error('Error creating type:', error);
    if (error.code === 11000) {
      return res.status(409).json({ error: 'Type with this name already exists' });
    }
    res.status(500).json({ error: 'Server error' });
  }
});

// Update type
router.put('/types/:id', checkAdminAuth, upload.single('image'), async (req, res) => {
  try {
    const { name, description } = req.body;
    const type = await Type.findById(req.params.id);

    if (!type) {
      return res.status(404).json({ error: 'Type not found' });
    }

    if (name) type.name = name;
    if (description) type.description = description;

    if (req.file) {
      // Delete old image
      if (type.image && type.image.startsWith('/uploads/')) {
        const oldImagePath = path.join(__dirname, '..', type.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      type.image = `/uploads/${req.file.filename}`;
    }

    await type.save();
    res.json(type);
  } catch (error) {
    console.error('Error updating type:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete type
router.delete('/types/:id', checkAdminAuth, async (req, res) => {
  try {
    const type = await Type.findById(req.params.id);

    if (!type) {
      return res.status(404).json({ error: 'Type not found' });
    }

    // Check if any products are using this type
    const productsUsingType = await Product.find({ type: req.params.id });
    if (productsUsingType.length > 0) {
      return res.status(400).json({ 
        error: `Cannot delete type. ${productsUsingType.length} product(s) are using this type.` 
      });
    }

    // Delete image
    if (type.image && type.image.startsWith('/uploads/')) {
      const imagePath = path.join(__dirname, '..', type.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await Type.findByIdAndDelete(req.params.id);
    res.json({ message: 'Type deleted successfully' });
  } catch (error) {
    console.error('Error deleting type:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

