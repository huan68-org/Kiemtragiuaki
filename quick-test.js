require('dotenv').config();
const mongoose = require('mongoose');

async function quickTest() {
  try {
    console.log('Testing MongoDB Atlas connection');
    
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    
    console.log('SUCCESS! Connected to MongoDB Atlas');
    console.log('Database:', mongoose.connection.name);
    console.log('Host:', mongoose.connection.host);
    console.log('Connection state:', mongoose.connection.readyState);
    
    await mongoose.connection.close();
    console.log('Connection closed');
    
  } catch (error) {
    console.error(' FAILED:', error.message);
    
    if (error.message.includes('nhận diện không hợpk lệ ahihi')) {
      console.error('kiểm tra lại mk/tk nhé');
    }
    
    if (error.message.includes('network')) {
      console.error(' kết nối ổn định');
    }
  }
}

quickTest();
