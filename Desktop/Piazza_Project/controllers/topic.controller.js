const Post = require('../models/Post');

function isLive(post) { return new Date() < new Date(post.expiresAt); }

async function mostActive(req, res, next) {
  try {
    const topic = req.params.topic;
    const posts = await Post.find({ topics: topic }).lean();
    const live = posts
      .map(p => ({
        ...p,
        score: (p.likes?.length || 0) + (p.dislikes?.length || 0)
      }))
      .filter(p => new Date() < new Date(p.expiresAt));
    if (live.length === 0) return res.status(404).json({ error: 'No active posts for topic' });
    live.sort((a,b)=> b.score - a.score);
    const top = live[0];
    return res.json({
      _id: top._id, title: top.title, ownerName: top.ownerName,
      likes: top.likes?.length || 0, dislikes: top.dislikes?.length || 0,
      status: 'Live'
    });
  } catch (e) { next(e); }
}

async function expiredByTopic(req, res, next) {
  try {
    const topic = req.params.topic;
    const posts = await Post.find({ topics: topic }).lean();
    const expired = posts.filter(p => new Date() >= new Date(p.expiresAt)).map(p => ({
      _id: p._id, title: p.title, ownerName: p.ownerName,
      expiredAt: p.expiresAt, likes: p.likes?.length || 0, dislikes: p.dislikes?.length || 0
    }));
    return res.json(expired);
  } catch (e) { next(e); }
}

module.exports = { mostActive, expiredByTopic };
