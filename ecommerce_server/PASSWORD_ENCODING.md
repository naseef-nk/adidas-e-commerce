# Password Encoding for MongoDB Connection String

## The Problem

If your MongoDB password contains special characters like `@`, `#`, `%`, etc., they need to be **URL-encoded** in the connection string.

## Your Current Password

Your password is: `Naseef@123`

The `@` symbol is a special character that separates credentials from the host in MongoDB connection strings, so it needs to be encoded.

## Solution: URL-Encode Your Password

### Special Characters Encoding:
- `@` → `%40`
- `#` → `%23`
- `%` → `%25`
- `&` → `%26`
- `+` → `%2B`
- `=` → `%3D`
- `/` → `%2F`
- `?` → `%3F`

### Your Password Encoded

`Naseef@123` should become: `Naseef%40123`

## Update Your .env File

Change this line in your `.env` file:

**Before (WRONG):**
```env
MONGODB_URI=mongodb+srv://naseef098:Naseef@123@cluster0.xydozmw.mongodb.net/ecommerce?retryWrites=true&w=majority
```

**After (CORRECT):**
```env
MONGODB_URI=mongodb+srv://naseef098:Naseef%40123@cluster0.xydozmw.mongodb.net/ecommerce?retryWrites=true&w=majority
```

## Quick Reference

If your password is `Naseef@123`, use this in your `.env`:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb+srv://naseef098:Naseef%40123@cluster0.xydozmw.mongodb.net/ecommerce?retryWrites=true&w=majority
ADMIN_SECRET=admin123
```

## Online URL Encoder

If you have other special characters, you can use an online URL encoder:
- Search for "URL encoder" on Google
- Paste your password
- Copy the encoded version

## After Updating

1. Save the `.env` file
2. Restart your server (Ctrl+C, then `npm run dev`)
3. You should see: `✅ MongoDB Connected: ...`

