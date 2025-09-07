require('dotenv').config();
const express = require('express');
const http = require('http');
const {Server} = require('socket.io');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const templateRoutes = require('./routes/templates');
const contactRoutes = require('./routes/contacts');
const broadcastRoutes = require('./routes/broadcasts');

connectDB();

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());

// pass io to req for controllers that emit events
app.use((req,res,next)=>{ req.io = io; next(); });

app.use('/api/auth', authRoutes);
app.use('/api/templates', templateRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/broadcasts', broadcastRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({error: err.message});
});

const PORT = process.env.PORT || 5000;
server.listen(PORT,()=>console.log(`Server running on ${PORT}`));
