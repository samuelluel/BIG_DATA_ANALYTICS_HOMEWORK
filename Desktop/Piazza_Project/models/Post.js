const mongoose = require('mongoose');
const allowedTopics = ['Politics','Health','Sport','Tech'];

const commentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
}, { _id: true });

const postSchema = new mongoose.Schema({
  title: { type: String, required: true },
  topics: { type: [String], required: true, validate: v => v.length>0 && v.every(t => allowedTopics.includes(t)) },
  body: { type: String, required: true },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  ownerName: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  expiresAt: { type: Date, required: true },
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  dislikes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  comments: [commentSchema]
}, { toJSON: { virtuals: true }, toObject: { virtuals: true } });

postSchema.virtual('status').get(function() {
  return (new Date() < this.expiresAt) ? 'Live' : 'Expired';
});

postSchema.index({ topics: 1, expiresAt: 1 });
postSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Post', postSchema);
module.exports.allowedTopics = allowedTopics;
