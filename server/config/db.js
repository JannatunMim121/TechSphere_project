const mongoose = require('mongoose');
const dns = require('dns');

const connectDB = async () => {
  try {
    console.log('Connecting to MongoDB...');
    dns.setServers(['1.1.1.1', '8.8.8.8']);
    const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/teachsphere';
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;