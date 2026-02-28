# MongoDB Setup Instructions

## 1. Update .env File

Create a `.env` file in the `ecommerce_server` directory with your MongoDB connection string:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster0.xydozmw.mongodb.net/ecommerce?retryWrites=true&w=majority
ADMIN_SECRET=admin123
```

**Important:** Replace `username` and `password` with your actual MongoDB credentials.

## 2. Install Dependencies

```bash
cd ecommerce_server
npm install
```

## 3. Start the Server

```bash
npm run dev
```

The server will automatically connect to MongoDB when it starts.

## 4. Verify Connection

Check the console for:
```
✅ MongoDB Connected: ...
```

If you see an error, verify:
- Your MongoDB connection string is correct
- Your IP address is whitelisted in MongoDB Atlas
- Your username and password are correct

## 5. Default Admin Credentials

- Username: `admin`
- Password: `admin123`

You can change these in the admin login route or create an admin user in the database.

## Database Collections

The following collections will be created automatically:
- `users` - Store user accounts
- `products` - Store products
- `orders` - Store orders
- `admins` - Store admin accounts (optional)

## Image Storage

Uploaded images are stored in the `uploads/` directory on the server and served at `/uploads/filename.jpg`.

