require('dotenv').config();

const express = require('express');
const cors = require('cors');
const chatRoutes = require('./routes/chat');
const personaRoutes = require('./routes/personas');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    openrouter: !!process.env.OPENROUTER_API_KEY,
    model: process.env.OPENROUTER_MODEL || 'google/gemini-2.5-flash',
  });
});

app.use('/api/personas', personaRoutes);
app.use('/api/chat', chatRoutes);

app.listen(PORT, () => {
  console.log(`PersonaAI backend running on http://localhost:${PORT}`);
});
