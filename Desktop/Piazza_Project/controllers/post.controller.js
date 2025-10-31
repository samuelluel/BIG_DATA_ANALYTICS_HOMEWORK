const Post = require('../models/Post');
const { createPostSchema, commentSchema } = require('../utils/validation');

function computeTimeLeftSeconds(expiresAt) {
  const ms = new Date(expiresAt).getTime() - Date.now();
  return Math.max(0, Math.floor(ms/1000));
}

async function createPost(req, res, next) {
  try {
    const { value, error } = createPostSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.message });
    const { title, topics, body, expiresInMinutes } = value;
    const expiresAt = new Date(Date.now() + expiresInMinutes*60*1000);
    const post = await Post.create({
      title, topics, body,
      ownerId: req.user.id, ownerName: req.user.name,
      expiresAt
    });
    return res.status(201).json({
      _id: post._id, status: post.status, expiresAt: post.expiresAt,
      title: post.title, topics: post.topics, body: post.body,
      ownerName: post.ownerName, createdAt: post.createdAt
    });
  } catch (e) { next(e); }
}

async function listPosts(req, res, next) {
  try {
    const { topic, status } = req.query;
    const q = {};
    if (topic) q.topics = topic;
    let posts = await Post.find(q).sort({ createdAt: -1 }).lean();
    posts = posts.map(p => ({
      ...p,
      status: (new Date() < new Date(p.expiresAt)) ? 'Live' : 'Expired',
      likesCount: (p.likes || []).length,
      dislikesCount: (p.dislikes || []).length,
      commentsCount: (p.comments || []).length,
      timeLeftSeconds: computeTimeLeftSeconds(p.expiresAt)
    }));
    if (status === 'Live' || status === 'Expired') {
      posts = posts.filter(p => p.status === status);
    }
    return res.json(posts);
  } catch (e) { next(e); }
}

async function getPost(req, res, next) {
  try {
    const post = await Post.findById(req.params.id).lean();
    if (!post) return res.status(404).json({ error: 'Post not found' });
    const status = (new Date() < new Date(post.expiresAt)) ? 'Live' : 'Expired';
    return res.json({
      ...post,
      status,
      likesCount: (post.likes||[]).length,
      dislikesCount: (post.dislikes||[]).length,
      commentsCount: (post.comments||[]).length,
      timeLeftSeconds: computeTimeLeftSeconds(post.expiresAt)
    });
  } catch (e) { next(e); }
}

async function likePost(req, res, next) {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    if (post.status === 'Expired') return res.status(400).json({ error: 'Post is expired' });
    if (post.ownerId.toString() === req.user.id) return res.status(400).json({ error: 'Owner cannot like their own post' });

    // remove from dislikes if present, add to likes (ensure one reaction per user)
    post.dislikes = post.dislikes.filter(u => u.toString() !== req.user.id);
    if (!post.likes.find(u => u.toString() === req.user.id)) post.likes.push(req.user.id);
    await post.save();
    return res.json({
      ok: true,
      likes: post.likes.length,
      dislikes: post.dislikes.length,
      timeLeftSeconds: computeTimeLeftSeconds(post.expiresAt)
    });
  } catch (e) { next(e); }
}

async function dislikePost(req, res, next) {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    if (post.status === 'Expired') return res.status(400).json({ error: 'Post is expired' });

    // remove from likes if present, add to dislikes
    post.likes = post.likes.filter(u => u.toString() !== req.user.id);
    if (!post.dislikes.find(u => u.toString() === req.user.id)) post.dislikes.push(req.user.id);
    await post.save();
    return res.json({
      ok: true,
      likes: post.likes.length,
      dislikes: post.dislikes.length,
      timeLeftSeconds: computeTimeLeftSeconds(post.expiresAt)
    });
  } catch (e) { next(e); }
}

async function commentPost(req, res, next) {
  try {
    const { value, error } = commentSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.message });
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    if (post.status === 'Expired') return res.status(400).json({ error: 'Post is expired' });

    post.comments.push({ userId: req.user.id, name: req.user.name, text: value.text });
    await post.save();
    return res.json({
      ok: true,
      commentsCount: post.comments.length,
      timeLeftSeconds: computeTimeLeftSeconds(post.expiresAt)
    });
  } catch (e) { next(e); }
}

module.exports = {
  createPost,
  listPosts,
  getPost,
  likePost,
  dislikePost,
  commentPost
};
