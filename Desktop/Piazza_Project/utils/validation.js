const Joi = require('joi');
const { allowedTopics } = require('../models/Post');

const registerSchema = Joi.object({
  name: Joi.string().min(2).max(60).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).max(128).required()
});

const tokenSchema = Joi.object({
  grant_type: Joi.string().valid('password').required(),
  client_id: Joi.string().required(),
  client_secret: Joi.string().required(),
  username: Joi.string().email().required(),
  password: Joi.string().required()
});

const createPostSchema = Joi.object({
  title: Joi.string().min(1).max(140).required(),
  topics: Joi.array().items(Joi.string().valid(...allowedTopics)).min(1).required(),
  body: Joi.string().min(1).max(1000).required(),
  expiresInMinutes: Joi.number().integer().min(1).max(24*60).required()
});

const commentSchema = Joi.object({
  text: Joi.string().min(1).max(500).required()
});

module.exports = {
  registerSchema,
  tokenSchema,
  createPostSchema,
  commentSchema
};
