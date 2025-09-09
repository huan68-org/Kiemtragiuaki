const express = require('express');
const router = express.Router();
const { createPost, updatePost } = require('../controllers/post.controller');
const { authenticateApiKey } = require('../middlewares/auth.middleware');

router.post('/', authenticateApiKey, createPost);
router.put('/:id', authenticateApiKey, updatePost);

module.exports = router;
