const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: {type:String, unique:true, required:true},
  password: {type:String, required:true},
  name: String,
  role: {type:String, enum:['admin','user'], default:'admin'}
});

userSchema.pre('save', async function(next){
  if(!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.compare = function(password){ return bcrypt.compare(password, this.password); }

module.exports = mongoose.model('User', userSchema);
