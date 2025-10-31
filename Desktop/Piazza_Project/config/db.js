const mongoose = require('mongoose');

async function connectDB() {
  const url = process.env.MONGO_URL;
  if (!url) throw new Error('MONGO_URL not set');
  mongoose.set('strictQuery', true);
  await mongoose.connect(url, { });
  console.log('Connected to MongoDB');
}

module.exports = { connectDB };
