# Admin Login Setup

## Admin Login with Email

The admin system now uses **email** instead of username for login.

## Default Admin Credentials

- **Email:** `admin@example.com`
- **Password:** `admin123`

## How to Login

1. Go to: `http://localhost:5173/admin/login` (or your frontend URL)
2. Enter your admin email
3. Enter your password
4. Click Login

## Creating New Admin Users

You can create new admin users via API:

**Endpoint:** `POST /api/admin/create`

**Request Body:**
```json
{
  "email": "newadmin@example.com",
  "password": "securepassword123",
  "name": "Admin Name"
}
```

**Example using curl:**
```bash
curl -X POST http://localhost:3000/api/admin/create \
  -H "Content-Type: application/json" \
  -d '{
    "email": "newadmin@example.com",
    "password": "securepassword123",
    "name": "New Admin"
  }'
```

## Admin Model

Admins are stored in MongoDB with:
- `email` (required, unique)
- `password` (required)
- `name` (optional, defaults to "Admin")

## Security Notes

⚠️ **Important:** This is a basic implementation. For production:

1. **Hash passwords** using bcrypt
2. **Use JWT tokens** for authentication
3. **Implement session management**
4. **Add rate limiting** to prevent brute force attacks
5. **Use HTTPS** for all admin routes
6. **Add two-factor authentication** (2FA)

## Changing Default Admin

To change the default admin email/password, update the login route in:
`ecommerce_server/routes/admin.js`

Look for:
```javascript
const defaultAdminEmail = 'admin@example.com';
if (email.toLowerCase() === defaultAdminEmail && password === 'admin123') {
```

