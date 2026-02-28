# E-Commerce Backend Server

Node.js/Express backend API server for the e-commerce application.

## Features

- User authentication (signup/login)
- Product management
- Order management
- RESTful API endpoints
- CORS enabled for frontend integration

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (optional, defaults to port 3000):
```bash
PORT=3000
NODE_ENV=development
```

3. Start the server:
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Health Check
- `GET /api/health` - Check if server is running

### Users
- `GET /api/users` - Get all users (supports query params: `email`, `password`)
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```

### Products
- `GET /api/products` - Get all products (supports query params: `q` for search, `category` for filtering)
- `GET /api/products/:id` - Get product by ID

### Orders
- `GET /api/orders` - Get all orders (supports query param: `email` for filtering)
- `POST /api/orders` - Create new order
  ```json
  {
    "orderId": "ORD-1234567890",
    "date": "2024-01-01T00:00:00.000Z",
    "items": [...],
    "totalAmount": 1000,
    "paymentMethod": "Card",
    "userEmail": "user@example.com"
  }
  ```

## Data Storage

The server uses JSON files for data storage:
- `data/db.json` - Stores users and orders
- `data/products.json` - Stores products (you'll need to create this or import from frontend)

## Frontend Integration

Update your frontend API calls to use:
- Base URL: `http://localhost:3000/api`
- Example: `http://localhost:3000/api/users`

## Notes

- The server automatically creates the `data` directory and initializes `db.json` if it doesn't exist
- CORS is enabled to allow requests from your React frontend
- All endpoints return JSON responses

