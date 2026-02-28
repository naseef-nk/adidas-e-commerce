# Complete Setup Guide - E-Commerce with Admin Panel

## 🚀 Quick Start

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd ecommerce_server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```env
   PORT=3000
   NODE_ENV=development
   MONGODB_URI=mongodb+srv://username:password@cluster0.xydozmw.mongodb.net/ecommerce?retryWrites=true&w=majority
   ADMIN_SECRET=admin123
   ```
   
   **Replace `username` and `password` with your MongoDB credentials!**

4. **Start the server:**
   ```bash
   npm run dev
   ```

   You should see:
   ```
   ✅ MongoDB Connected: ...
   🚀 Server is running on http://localhost:3000
   ```

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd shoe-e-commerce
   ```

2. **Install dependencies (if not already done):**
   ```bash
   npm install
   ```

3. **Start the frontend:**
   ```bash
   npm run dev
   ```

## 📋 Features Implemented

### ✅ Admin Panel
- **Admin Login** (`/admin/login`)
  - Default credentials: `admin` / `admin123`
- **Admin Dashboard** (`/admin/dashboard`)
- **Product Management** (`/admin/products`)
  - Add products with image upload
  - Edit existing products
  - Delete products
  - View all products in a table

### ✅ Backend API
- MongoDB integration
- User authentication (signup/login)
- Product CRUD operations
- Image upload and storage
- Order management
- Admin authentication

### ✅ Frontend Integration
- Products fetched from backend API
- Fallback to local data if backend unavailable
- Image display from server
- Search functionality
- Product detail pages

## 🔐 Admin Access

1. Go to: `http://localhost:5173/admin/login` (or your frontend URL)
2. Login with:
   - Username: `admin`
   - Password: `admin123`

## 📁 File Structure

### Backend (`ecommerce_server/`)
```
ecommerce_server/
├── config/
│   └── database.js          # MongoDB connection
├── models/
│   ├── User.js              # User model
│   ├── Product.js           # Product model
│   ├── Order.js             # Order model
│   └── Admin.js             # Admin model
├── middleware/
│   ├── upload.js            # Multer file upload config
│   └── auth.js              # Admin authentication
├── routes/
│   └── admin.js             # Admin routes
├── uploads/                 # Image storage (auto-created)
├── server.js                # Main server file
└── package.json
```

### Frontend (`shoe-e-commerce/`)
```
shoe-e-commerce/
├── src/
│   ├── Components1/
│   │   ├── AdminLogin.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── ProductManagement.jsx
│   │   ├── ProtectedAdminRoute.jsx
│   │   └── AdminLogin.css
│   ├── Components/
│   │   ├── Product/
│   │   ├── ProductDetail/
│   │   └── SearchResults/
│   ├── config/
│   │   └── api.js           # API base URL config
│   └── App.jsx              # Routes configuration
```

## 🖼️ Image Upload

- Images are uploaded from local storage
- Stored in `ecommerce_server/uploads/` directory
- Served at `http://localhost:3000/uploads/filename.jpg`
- Supported formats: jpeg, jpg, png, gif, webp, avif
- Max file size: 5MB

## 🔌 API Endpoints

### Public Endpoints
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products?q=search` - Search products
- `GET /api/users?email=...&password=...` - Login
- `POST /api/users` - Signup

### Admin Endpoints (require admin-token header)
- `POST /api/admin/login` - Admin login
- `GET /api/admin/products` - Get all products (admin)
- `POST /api/admin/products` - Create product (with image upload)
- `PUT /api/admin/products/:id` - Update product
- `DELETE /api/admin/products/:id` - Delete product

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Verify your connection string in `.env`
- Check if your IP is whitelisted in MongoDB Atlas
- Ensure username/password are correct

### Image Upload Not Working
- Check if `uploads/` directory exists
- Verify file size is under 5MB
- Check file format is supported

### Frontend Can't Connect to Backend
- Ensure backend is running on port 3000
- Check CORS settings
- Verify API_BASE_URL in `src/config/api.js`

### Admin Login Not Working
- Default credentials: `admin` / `admin123`
- Check browser console for errors
- Verify admin-token is being set in localStorage

## 📝 Next Steps

1. **Secure Admin Authentication:**
   - Implement JWT tokens
   - Hash passwords with bcrypt
   - Add session management

2. **Enhance Product Management:**
   - Add bulk operations
   - Product categories management
   - Inventory tracking

3. **User Management:**
   - Create user management page
   - User roles and permissions

4. **Order Management:**
   - View all orders
   - Order status updates
   - Order analytics

## 🎯 Testing

1. **Test Admin Login:**
   - Go to `/admin/login`
   - Login with admin credentials
   - Should redirect to dashboard

2. **Test Product Management:**
   - Add a new product with image
   - Edit the product
   - Delete the product

3. **Test Frontend:**
   - Browse products
   - Search for products
   - View product details
   - All should fetch from backend

## 📞 Support

If you encounter any issues:
1. Check the console for errors
2. Verify MongoDB connection
3. Ensure all dependencies are installed
4. Check that both frontend and backend are running

