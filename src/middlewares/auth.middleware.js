const User = require('../models/user.model');

const authenticateApiKey = async (req, res, next) => {
  try {
    const apiKey = req.query.apiKey;
    
    if (!apiKey) {
      return res.status(401).json({ 
        error: 'API Key is required' 
      });
    }

    
    if (!apiKey.startsWith('mern-')) {
      return res.status(401).json({ 
        error: 'Invalid API Key format' 
      });
    }

    const user = await User.findOne({ apiKey: apiKey });
    
    if (!user) {
      return res.status(401).json({ 
        error: 'Invalid API Key' 
      });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(500).json({ 
      error: 'Authentication failed' 
    });
  }
};

module.exports = { authenticateApiKey };
