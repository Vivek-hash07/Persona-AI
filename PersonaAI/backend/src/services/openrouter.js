const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

/**
 * Send chat completion request to OpenRouter.
 * @param {object} opts
 * @param {string} opts.systemPrompt
 * @param {Array<{role: string, content: string}>} opts.messages - conversation history (user/assistant only)
 * @param {string} [opts.model]
 */
async function chatCompletion({ systemPrompt, messages, model }) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY is not configured');
  }

  const resolvedModel = model || process.env.OPENROUTER_MODEL || 'google/gemini-2.5-flash';

  const body = {
    model: resolvedModel,
    messages: [
      { role: 'system', content: systemPrompt },
      ...messages,
    ],
    temperature: 0.8,
    max_tokens: 1024,
  };

  const response = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': process.env.FRONTEND_URL || 'http://localhost:5173',
      'X-Title': 'PersonaAI',
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`OpenRouter API error (${response.status}): ${errText}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error('Empty response from OpenRouter');
  }

  return {
    content,
    model: data.model || resolvedModel,
    usage: data.usage,
  };
}

module.exports = { chatCompletion };
