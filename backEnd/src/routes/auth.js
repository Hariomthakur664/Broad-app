const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

router.post('/login', async (req,res)=>{
  const {email,password} = req.body;
  const user = await User.findOne({email});
  if(!user) return res.status(401).json({msg:'Invalid credentials'});
  const ok = await user.compare(password);
  if(!ok) return res.status(401).json({msg:'Invalid credentials'});
  const token = jwt.sign({id:user._id, role:user.role}, process.env.JWT_SECRET||'secret', {expiresIn:'8h'});
  res.json({token, user:{email:user.email, name:user.name, role:user.role}});
});

module.exports = router;
