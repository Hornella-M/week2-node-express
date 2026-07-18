require('dotenv').config();
const express = require('express');
const path = require('path');
const requestLogger = require('./middleware/logger');

const app = express();
const PORT = process.env.PORT || 3000;

// ---- Middleware ----
app.use(express.json());       // JSON body parsing
app.use(requestLogger);        // Bonus: custom request logger

// Serve static HTML page at "/" (this page displays "My Week 2 API!")
app.use(express.static(path.join(__dirname, 'public')));

// ---- Routes ----

// GET / -> handled by static index.html above.
// (Express serves public/index.html automatically for GET /)

// POST /user -> accepts { name, email }, responds "Hello, [name]!"
app.post('/user', (req, res) => {
  const { name, email } = req.body || {};

  if (!name || !email) {
    return res.status(400).json({ error: 'Both "name" and "email" are required.' });
  }

  res.status(200).json({ message: `Hello, ${name}!` });
});

// GET /user/:id -> "User [id] profile"
app.get('/user/:id', (req, res) => {
  const { id } = req.params;
  res.status(200).send(`User ${id} profile`);
});

// ---- 404 handler ----
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ---- Error handler (catches JSON parse errors, etc.) ----
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(400).json({ error: 'Bad request: ' + err.message });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
