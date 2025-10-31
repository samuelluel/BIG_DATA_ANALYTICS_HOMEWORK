const express = require('express');
const { requireAuth } = require('../middleware/auth');
const {
  createPost, listPosts, getPost, likePost, dislikePost, commentPost
} = require('../controllers/post.controller');

const router = express.Router();

router.use(requireAuth); // All below require JWT

router.post('/', createPost);
router.get('/', listPosts);
router.get('/:id', getPost);
router.post('/:id/like', likePost);
router.post('/:id/dislike', dislikePost);
router.post('/:id/comments', commentPost);

module.exports = router;
