# Quick Start Guide

## 1. Install Dependencies
```bash
cd ecommerce_server
npm install
```

## 2. Start the Server
```bash
npm run dev
```

The server will start on `http://localhost:3000`

## 3. Test the Server
Open your browser and visit:
- `http://localhost:3000/api/health` - Should return `{"status":"OK","message":"Server is running"}`

## 4. Frontend Integration
The frontend is already configured to use the backend. Just make sure:
- Backend server is running on port 3000
- Frontend is running (usually on port 5173 for Vite)

## API Endpoints Available

### Users (both `/api/users` and `/users` work)
- `GET /api/users?email=user@example.com` - Check if email exists
- `GET /api/users?email=user@example.com&password=pass123` - Login
- `POST /api/users` - Signup
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```

### Products
- `GET /api/products` - Get all products
- `GET /api/products?q=searchterm` - Search products
- `GET /api/products/:id` - Get product by ID

### Orders
- `GET /api/orders?email=user@example.com` - Get user orders
- `POST /api/orders` - Create order

## Data Files
- `data/db.json` - Automatically created with users and orders
- `data/products.json` - Create this file if you want to serve products from the backend

## Troubleshooting

**Port 3000 already in use?**
- Create `.env` file: `PORT=3001`
- Update frontend API config if needed

**Server not starting?**
- Make sure Node.js is installed: `node --version`
- Check if dependencies are installed: `npm install`

