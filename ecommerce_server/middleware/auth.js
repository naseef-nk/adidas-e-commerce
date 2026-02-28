// Simple admin authentication middleware
// In production, use JWT tokens

const checkAdminAuth = (req, res, next) => {
  // For now, we'll use a simple header check
  // In production, implement JWT token verification
  const adminToken = req.headers['admin-token'];
  
  if (adminToken === process.env.ADMIN_SECRET || adminToken === 'admin123') {
    next();
  } else {
    res.status(401).json({ error: 'Unauthorized. Admin access required.' });
  }
};

module.exports = { checkAdminAuth };

