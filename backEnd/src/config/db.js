const mongoose = require('mongoose');

module.exports = async function connectDB(){
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/broadapp';
  await mongoose.connect(uri, { useNewUrlParser:true, useUnifiedTopology:true });
  console.log('Mongo connected');
};
