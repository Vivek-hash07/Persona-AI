const express = require('express');
const { getPersona } = require('../personas');
const { chatCompletion } = require('../services/openrouter');

const router = express.Router();

const MAX_HISTORY = 20;

/**
 * POST /api/chat
 * Body: { personaId: string, messages: Array<{role, content}> }
 */
router.post('/', async (req, res) => {
  try {
    const { personaId, messages } = req.body;

    if (!personaId || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: 'personaId and messages (non-empty array) are required',
      });
    }

    const persona = getPersona(personaId);
    if (!persona) {
      return res.status(404).json({ error: `Persona "${personaId}" not found` });
    }

    if (!persona.meta.available) {
      return res.status(503).json({
        error: `${persona.meta.name} persona is coming soon — research in progress`,
        available: false,
      });
    }

    const sanitized = messages
      .filter((m) => m.role === 'user' || m.role === 'assistant')
      .map((m) => ({ role: m.role, content: String(m.content).trim() }))
      .filter((m) => m.content.length > 0)
      .slice(-MAX_HISTORY);

    if (sanitized.length === 0) {
      return res.status(400).json({ error: 'No valid messages provided' });
    }

    const result = await chatCompletion({
      systemPrompt: persona.systemPrompt,
      messages: sanitized,
    });

    res.json({
      message: {
        role: 'assistant',
        content: result.content,
      },
      persona: persona.meta.id,
      model: result.model,
      usage: result.usage,
    });
  } catch (err) {
    console.error('Chat error:', err.message);
    res.status(500).json({ error: err.message || 'Failed to generate response' });
  }
});

module.exports = router;
