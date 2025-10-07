require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();
app.use(cors());
app.use(express.json());

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/skillsync';
mongoose.connect(MONGO).then(()=> console.log('MongoDB connected')).catch(e=> console.error(e));

const User = require('./models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

app.post('/api/auth/register', async (req,res)=>{
  try{
    const {name,email,password} = req.body;
    if(!name||!email||!password) return res.status(400).json({message:'Missing fields'});
    const existing = await User.findOne({email}); if(existing) return res.status(400).json({message:'User exists'});
    const hash = await bcrypt.hash(password,10);
    const user = new User({name,email,password:hash}); await user.save();
    res.json({ok:true, message:'Registered'});
  }catch(err){ res.status(500).json({message: err.message}); }
});

app.post('/api/auth/login', async (req,res)=>{
  try{
    const {email,password} = req.body;
    const user = await User.findOne({email}); if(!user) return res.status(400).json({message:'Invalid credentials'});
    const match = await bcrypt.compare(password, user.password); if(!match) return res.status(400).json({message:'Invalid credentials'});
    const token = jwt.sign({id:user._id, email:user.email}, JWT_SECRET, {expiresIn: '7d'});
    res.json({ok:true, token});
  }catch(err){ res.status(500).json({message: err.message}); }
});

const auth = (req,res,next)=>{
  const authHeader = req.headers.authorization || '';
  const token = authHeader.split(' ')[1];
  if(!token) return res.status(401).json({message:'No token'});
  try{ const data = jwt.verify(token, JWT_SECRET); req.user = data; next(); }catch(e){ return res.status(401).json({message:'Invalid token'}); }
};

app.get('/api/profile/me', auth, async (req,res)=>{
  const user = await User.findById(req.user.id).select('-password'); if(!user) return res.status(404).json({message:'User not found'});
  res.json({user});
});

app.get('/api/profile/fetch', auth, async (req,res)=>{
  res.json({solved: 180, platforms:['leetcode','codechef','github']});
});

const axios = require('axios');
app.post('/api/ai/analyze', auth, async (req,res)=>{
  try{
    if(process.env.OPENAI_API_KEY){
      const prompt = `User stats: ${JSON.stringify(req.body)}`;
      const resp = await axios.post('https://api.openai.com/v1/chat/completions', {model:'gpt-4o-mini', messages:[{role:'user', content:prompt}]}, {headers:{Authorization:'Bearer '+process.env.OPENAI_API_KEY}});
      return res.json({ok:true, ai: resp.data});
    }else{
      const resp = await axios.post(process.env.AI_SERVICE_URL || 'http://localhost:7000/analyze', req.body, {timeout:10000});
      return res.json(resp.data);
    }
  }catch(err){ res.status(500).json({error:'AI service error', details: err.message}); }
});

app.get('/api/health',(req,res)=> res.json({message:'SkillSync API running'}));

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log('Server running on', PORT));
