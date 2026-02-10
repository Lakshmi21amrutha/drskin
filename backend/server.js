// backend/server.js
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const jsonDB = require('./jsonDB');

const app = express();//create bkend server
const JWT_SECRET = 'drskin-secret-key-2026';//secret key for jwt

// ================= MIDDLEWARE =================
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'],
  credentials: true
}));
app.use(express.json());

// ================= AUTH MIDDLEWARE =================
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // 👇 Beginner-friendly logs
  console.log('🔑 Authorization Header:', authHeader);

  if (!authHeader) {
    return res.status(401).json({ error: 'Authorization header missing' });
  }

  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Invalid token format' });
  }

  const token = authHeader.split(' ')[1];//Extract token
  //verify token
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    console.error('❌ Token verification failed');
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
};

// ================= AUTH ROUTES =================

// SIGNUP
app.post('/api/auth/signup', async (req, res) => {
  const { name, email, password, phone } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email and password required' });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }

  if (jsonDB.findUserByEmail(email)) {
    return res.status(400).json({ error: 'Email already registered' });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = jsonDB.addUser({ name, email, password: hashedPassword, phone });
  // Token generation
    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Signup successful',
      token,
      user: { id: user.id, name: user.name, email: user.email }
    });
  } catch {
    res.status(500).json({ error: 'Signup failed' });
  }
});

// LOGIN
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  const user = jsonDB.findUserByEmail(email);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

  const token = jwt.sign(
    { id: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.json({
    message: 'Login successful',
    token,
    user: { id: user.id, name: user.name, email: user.email }
  });
});

// ================= APPOINTMENTS (PROTECTED) =================
app.post('/api/appointments', authenticateToken, (req, res) => {
  const { name, email, phone, date, time, service, message } = req.body;

  if (!name || !email || !phone || !date || !time || !service) {
    return res.status(400).json({ error: 'All fields required' });
  }

  const appointment = jsonDB.addAppointment({
    userId: req.user.id,
    name,
    email,
    phone,
    date,
    time,
    service,
    message
  });

  res.status(201).json({
    message: 'Appointment booked successfully',
    appointment
  });
});

app.get('/api/appointments', authenticateToken, (req, res) => {
  const appointments = jsonDB.getUserAppointments(req.user.id);
  res.json(appointments);
});

// ================= OTHER ROUTES =================
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', db: 'JSON DB working' });
});

app.post('/api/contact', (req, res) => {
  jsonDB.addContact(req.body);
  res.status(201).json({ message: 'Message sent successfully' });
});

app.get('/api/testimonials', (req, res) => {
  res.json([
    { id: 1, name: 'Sarah Johnson', rating: 5, text: 'Amazing results!', treatment: 'Acne' },
    { id: 2, name: 'Michael Chen', rating: 5, text: 'Highly professional', treatment: 'Anti-Aging' }
  ]);
});

app.get('/api/services', (req, res) => {
  res.json([
    { id: 1, name: 'Acne Treatment', price: 'From 1500' },
    { id: 2, name: 'Anti-Aging', price: 'From 2500' }
  ]);
});

// ================= SERVER =================
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
