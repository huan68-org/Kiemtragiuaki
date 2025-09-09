require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose')
const authRoutes = require('./routes/auth.routes');
const postRoutes = require('./routes/post.routes');

const app = express();
app.use(express.json());
console.log('Starting KiemTraGiuaKi server...');
console.log('Connecting to MongoDB Atlas...')
mongoose.connect(process.env.MONGODB_URI)
.then(() => {
  console.log('MongoDB Atlas connected successfully!');
  console.log('Database:', mongoose.connection.name);
  console.log('Cluster:', mongoose.connection.host);
  console.log('KiemTraGiuaKi API ready to accept requests!');
})
.catch((error) => {
  console.error('MongoDB Atlas connection failed:', error.message);
  console.error('Please check your .env file and Database Access settings');
  process.exit(1);
});
app.use('/users', authRoutes);
app.use('/posts', postRoutes);
app.get('/health', (req, res) => {
  const dbState = mongoose.connection.readyState;
  const states = ['Disconnected', 'Connected', 'Connecting', 'Disconnecting'];
  
  res.json({
    status: 'OK',
    server: 'Running',
    project: 'KiemTraGiuaKi',
    database: {
      status: states[dbState],
      name: mongoose.connection.name || 'Not connected',
      host: mongoose.connection.host || 'Not connected'
    },
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});
app.get('/', (req, res) => {
  res.json({
    message: 'KiemTraGiuaKi API Server',
    version: '1.0.0',
    project: 'Kiểm tra giữa kì Backend',
    endpoints: {
      health: '/health',
      users: '/users',
      posts: '/posts'
    },
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(` KiemTraGiuaKi Server running on port ${PORT}`);
  console.log(` Health check: http://localhost:${PORT}/health`);
  console.log(`API Root: http://localhost:${PORT}/`);
  console.log(` Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;
