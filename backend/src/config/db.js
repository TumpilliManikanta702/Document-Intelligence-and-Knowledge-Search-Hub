const mongoose = require('mongoose');

const connectDB = async () => {
  const connString = process.env.MONGO_URI || 'mongodb://localhost:27017/doc_intelligence_hub';
  
  const connectWithRetry = async () => {
    try {
      const conn = await mongoose.connect(connString, {
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
      });
      console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
      console.error(`MongoDB Connection Error: ${error.message}`);
      console.error('Make sure your IP is whitelisted in MongoDB Atlas and the URI is correct.');
      console.log('Retrying in 5 seconds...');
      setTimeout(connectWithRetry, 5000);
    }
  };

  mongoose.connection.on('error', err => {
    console.error(`MongoDB Runtime Error: ${err}`);
  });

  mongoose.connection.on('disconnected', () => {
    console.log('MongoDB Disconnected. Attempting to reconnect...');
    connectWithRetry();
  });

  connectWithRetry();
};

module.exports = connectDB;
