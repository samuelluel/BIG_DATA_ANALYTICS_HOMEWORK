const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { registerSchema, tokenSchema } = require('../utils/validation');

async function register(req, res, next) {
  try {
    const { value, error } = registerSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.message });
    const { name, email, password } = value;
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ error: 'Email already registered' });
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash });
    return res.status(201).json({ userId: user._id, name: user.name, email: user.email, createdAt: user.createdAt });
  } catch (e) { next(e); }
}

// OAuth2-style token endpoint (Password Grant) issuing JWT
async function token(req, res, next) {
  try {
    const { value, error } = tokenSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.message });
    const { client_id, client_secret, username, password } = value;
    if (client_id !== process.env.OAUTH_CLIENT_ID || client_secret !== process.env.OAUTH_CLIENT_SECRET) {
      return res.status(401).json({ error: 'Invalid client credentials' });
    }
    const user = await User.findOne({ email: username });
    if (!user) return res.status(401).json({ error: 'Invalid user credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: 'Invalid user credentials' });

    const ttl = parseInt(process.env.ACCESS_TOKEN_TTL_SECONDS || '3600', 10);
    const payload = { sub: user._id.toString(), name: user.name, email: user.email };
    const access = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: ttl });
    return res.json({ access_token: access, token_type: 'Bearer', expires_in: ttl });
  } catch (e) { next(e); }
}

module.exports = { register, token };
