# Context Management Approach

## Overview

PersonaAI uses a **client-managed conversation history** model. The frontend holds the full message list and sends it with each request. The backend is stateless — no database, no sessions.

## How It Works

```
┌──────────┐    messages[]     ┌──────────┐    system + history    ┌────────────┐
│ Frontend │ ──────────────►  │ Backend  │ ─────────────────────►  │ OpenRouter │
│ (React)  │ ◄──────────────  │ (Express)│ ◄──────────────────────  │ (LLM API)  │
└──────────┘   assistant reply └──────────┘    generated response    └────────────┘
```

### Request Flow

1. User types a message in the frontend
2. Frontend appends `{ role: 'user', content: '...' }` to local state
3. Frontend sends the **entire conversation** to `POST /api/chat`:

```json
{
  "personaId": "hitesh",
  "messages": [
    { "role": "user", "content": "React kaise seekhu?" },
    { "role": "assistant", "content": "Haan ji, simple si baat hai..." },
    { "role": "user", "content": "Hooks samjhao" }
  ]
}
```

4. Backend prepends the persona's system prompt and forwards to OpenRouter
5. OpenRouter returns the assistant response
6. Frontend appends the response to local state

### Message Assembly (Backend)

```javascript
messages: [
  { role: 'system', content: personaSystemPrompt },  // always first
  ...sanitizedUserHistory,                            // up to 20 messages
]
```

## Context Window Management

### History Limit

- **Max 20 messages** (10 turns) sent to the LLM
- Implemented via `.slice(-MAX_HISTORY)` on the backend
- Prevents token overflow and keeps costs predictable

### Why 20?

| Factor | Consideration |
|--------|---------------|
| System prompt size | ~800 tokens for Hitesh persona |
| Average message | ~100-200 tokens |
| 20 messages | ~2000-4000 tokens of history |
| Model context | Gemini Flash supports 1M tokens — 20 is conservative and cost-friendly |

### Persona Switching

When the user switches persona (Hitesh → Piyush):
- **Conversation resets** — messages array cleared
- Each persona starts fresh (no cross-contamination of style/context)
- Prevents Hitesh's Hinglish from bleeding into Piyush's responses

## Sanitization

Backend validates and cleans messages before sending to OpenRouter:

1. **Role filter** — only `user` and `assistant` roles accepted
2. **Content trim** — whitespace stripped
3. **Empty filter** — blank messages removed
4. **Type coercion** — content cast to string

## What We Don't Do (Yet)

| Feature | Status | Why |
|---------|--------|-----|
| Server-side session storage | Not implemented | Simplicity; stateless is fine for demo |
| Conversation persistence | Not implemented | No database; refresh = new chat |
| Summarization of old messages | Not implemented | 20-message window is sufficient for now |
| RAG / knowledge retrieval | Not implemented | Persona knowledge is in the system prompt |

## Future Context Improvements

1. **Sliding window + summary** — summarize messages 1-10, keep 11-20 verbatim
2. **localStorage persistence** — save chats client-side across refreshes
3. **Token counting** — dynamically adjust history length based on message sizes
4. **Per-persona memory** — remember user preferences within a session ("you mentioned you're a beginner")

## Error Handling

- If a chat request fails, the frontend **rolls back** the user message (doesn't leave orphaned user messages without responses)
- Network errors show a banner: "Backend se connect nahi ho paaya"
- Persona unavailable (Piyush) returns HTTP 503 with a clear message
