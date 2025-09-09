const Post = require('../models/post.model');


const createPost = async (req, res) => {
  try {
    const { content } = req.body;
    const userId = req.user._id.toString();

    
    if (!content) {
      return res.status(400).json({
        error: 'Content is required'
      });
    }

    const newPost = new Post({
      userId,
      content
    });

    await newPost.save();

    res.status(201).json({
      message: 'Post created successfully',
      post: newPost
    });

  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({
      error: 'Failed to create post'
    });
  }
};


const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;
    const userId = req.user._id.toString();

   
    if (!content) {
      return res.status(400).json({
        error: 'Content is required'
      });
    }

    
    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({
        error: 'Post not found'
      });
    }

    
    if (post.userId !== userId) {
      return res.status(403).json({
        error: 'You can only update your own posts'
      });
    }

   
    post.content = content;
    post.updatedAt = new Date();
    await post.save();

    res.status(200).json({
      message: 'Post updated successfully',
      post: post
    });

  } catch (error) {
    console.error('Update post error:', error);
    res.status(500).json({
      error: 'Failed to update post'
    });
  }
};

module.exports = { createPost, updatePost };
