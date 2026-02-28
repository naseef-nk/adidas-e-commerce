const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Check if MONGODB_URI is defined
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is not defined in environment variables. Please create a .env file with your MongoDB connection string.');
    }

    // Remove deprecated options (they're not needed in newer mongoose versions)
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📦 Database: ${conn.connection.name}`);
  } catch (error) {
    console.error(`❌ Error connecting to MongoDB: ${error.message}`);
    
    // Provide helpful error messages
    if (error.message.includes('ENOTFOUND') || error.message.includes('querySrv')) {
      console.error('\n💡 Common issues:');
      console.error('   1. Check if your password contains special characters (@, #, %, etc.)');
      console.error('      → Special characters must be URL-encoded in the connection string');
      console.error('      → @ should be %40, # should be %23, % should be %25');
      console.error('   2. Verify your MongoDB Atlas connection string is correct');
      console.error('   3. Make sure your IP is whitelisted in MongoDB Atlas');
      console.error('   4. Check your internet connection');
    } else if (error.message.includes('authentication')) {
      console.error('\n💡 Authentication failed:');
      console.error('   → Double-check your username and password');
      console.error('   → Make sure special characters in password are URL-encoded');
    }
    
    process.exit(1);
  }
};

module.exports = connectDB;

