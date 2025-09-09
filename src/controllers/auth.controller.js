const User = require('../models/user.model');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');


const register = async (req, res) => {
  try {
    const { userName, email, password } = req.body;

    
    if (!userName || !email || !password) {
      return res.status(400).json({
        error: 'userName, email, and password are required'
      });
    }

    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        error: 'Email already exists'
      });
    }

    
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    
    const newUser = new User({
      userName,
      email,
      password: hashedPassword
    });

    await newUser.save();

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: newUser._id,
        userName: newUser.userName,
        email: newUser.email
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      error: 'Registration failed'
    });
  }
};


const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    
    if (!email || !password) {
      return res.status(400).json({
        error: 'Email and password are required'
      });
    }

    
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        error: 'Invalid email or password'
      });
    }

    
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({
        error: 'Invalid email or password'
      });
    }

    
    const randomString = uuidv4();
    const apiKey = `mern-${user._id}-${email}-${randomString}`;

    
    user.apiKey = apiKey;
    await user.save();

    res.status(200).json({
      message: 'Login successful',
      apiKey: apiKey,
      user: {
        id: user._id,
        userName: user.userName,
        email: user.email
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      error: 'Login failed'
    });
  }
};

module.exports = { register, login };
