const express = require('express');
const router = express.Router();

// TODO (next step): implement comment routes here.
// - Import Comment from '../models/Comment' and `protect` from '../middleware/auth'.
// - POST /:postId  -> add a comment to a post (protected, author = req.user.id)
// - GET  /:postId  -> list all comments for a post (public)
//
// Example shape once implemented:
// router.get('/:postId', getCommentsForPost);
// router.post('/:postId', protect, addComment);

module.exports = router;
