require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('./src/routes/auth.routes');
const postRoutes = require('./src/routes/post.routes');

const app = express();


app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('MongoDB connected'))
.catch((error) => {
  console.error(' MongoDB connection failed:', error.message);
  process.exit(1);
});


app.use('/users', authRoutes);
app.use('/posts', postRoutes);
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
  });
});
app.get('/', (req, res) => {
  res.json({
    message: 'KiemTraGiuaKi API',
    endpoints: ['/health', '/users', '/posts']
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

module.exports = app;
