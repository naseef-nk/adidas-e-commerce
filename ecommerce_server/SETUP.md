# Backend Server Setup Guide

## Quick Start

1. **Navigate to the server directory:**
   ```bash
   cd ecommerce_server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   # Development mode (auto-reload on changes)
   npm run dev

   # Or production mode
   npm start
   ```

4. **Verify the server is running:**
   - Open your browser and go to: `http://localhost:3000/api/health`
   - You should see: `{"status":"OK","message":"Server is running"}`

## Frontend Configuration

The frontend is already configured to use the backend API. Make sure:

1. The backend server is running on port 3000 (or update the API_BASE_URL in `shoe-e-commerce/src/config/api.js`)

2. If you want to use a different port, create a `.env` file in the `shoe-e-commerce` folder:
   ```
   VITE_API_BASE_URL=http://localhost:3000/api
   ```

## API Endpoints

### Users
- `GET /api/users?email=user@example.com` - Get users by email
- `GET /api/users?email=user@example.com&password=pass123` - Login (get user by email and password)
- `POST /api/users` - Create new user (signup)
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
- `GET /api/products?category=men` - Filter by category
- `GET /api/products/:id` - Get product by ID

### Orders
- `GET /api/orders?email=user@example.com` - Get orders by user email
- `POST /api/orders` - Create new order

## Data Storage

- Users and orders are stored in `data/db.json`
- Products can be stored in `data/products.json` (create this file if needed)

## Troubleshooting

### Port already in use
If port 3000 is already in use, update the `.env` file:
```
PORT=3001
```

And update the frontend API config accordingly.

### CORS errors
The server has CORS enabled by default. If you still see CORS errors, make sure:
- The frontend is making requests to the correct API URL
- The server is running and accessible

### Database not found
The server will automatically create `data/db.json` with initial data if it doesn't exist.

