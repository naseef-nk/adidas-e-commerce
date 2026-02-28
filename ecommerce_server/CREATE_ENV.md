# How to Create .env File

## Step 1: Create .env file

In the `ecommerce_server` directory, create a new file named `.env` (with the dot at the beginning).

## Step 2: Add your MongoDB connection string

Copy the following content into your `.env` file and **replace `YOUR_PASSWORD_HERE` with your actual MongoDB password**:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb+srv://naseef098:YOUR_PASSWORD_HERE@cluster0.xydozmw.mongodb.net/ecommerce?retryWrites=true&w=majority
ADMIN_SECRET=admin123
```

## Important Notes:

1. **Replace `YOUR_PASSWORD_HERE`** with your actual MongoDB Atlas password
2. The database name is set to `ecommerce` - MongoDB will create it automatically if it doesn't exist
3. Make sure there are **no spaces** around the `=` sign
4. Make sure there are **no quotes** around the values

## Example:

If your password is `mypassword123`, your `.env` file should look like:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb+srv://naseef098:mypassword123@cluster0.xydozmw.mongodb.net/ecommerce?retryWrites=true&w=majority
ADMIN_SECRET=admin123
```

## After creating .env:

1. Save the file
2. Restart your server (stop with Ctrl+C and run `npm run dev` again)
3. You should see: `✅ MongoDB Connected: ...`

## Troubleshooting:

- **If you get "MONGODB_URI is not defined"**: Make sure the file is named exactly `.env` (not `.env.txt` or `env`)
- **If connection fails**: Check your MongoDB Atlas password and make sure your IP is whitelisted
- **If you see "authentication failed"**: Double-check your username and password in the connection string

