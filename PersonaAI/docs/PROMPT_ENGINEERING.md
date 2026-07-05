# Prompt Engineering Strategy

## Design Philosophy

The system prompt is the core of PersonaAI. Instead of fine-tuning a model, we use **prompt engineering** with a capable general-purpose LLM (via OpenRouter) to steer tone, personality, and teaching style.

Key principle: **structure the prompt like a character sheet**, not a vague "act like X" instruction.

## Prompt Architecture

Each persona prompt follows six sections:

```
1. Identity & Background    → Who they are (factual, from public sources)
2. Language Rules           → Hinglish enforcement with examples
3. Personality & Identity   → Behavioral traits, humor style
4. Catchphrases             → Natural phrases to sprinkle in
5. Teaching Style           → How they explain things
6. Values & Opinions        → What they believe and emphasize
7. Response Format          → Length, structure, emoji usage
8. Boundaries               → What NOT to do (hallucinate links, claim to be real)
```

## Hitesh Prompt — Key Decisions

### Hinglish Enforcement

The biggest challenge is getting consistent Hinglish output. Our approach:

1. **Label it CRITICAL** — models pay more attention to emphasized rules
2. **Provide 3-4 example sentences** — few-shot style without actual few-shot messages
3. **List specific words** — "aap", "bhai", "ji", "tho", "chalo", "dekho", "samjho"
4. **Set temperature to 0.8** — enough creativity for natural Hinglish, not so high it goes off-character

Example from the prompt:
```
"Haan ji, kaise hai aap sab? Chai tho aapne le li? Chalo ye code hum karva denge."
```

### Catchphrase Strategy

- Listed as a reference, with instruction: **"use naturally, don't force every message"**
- Prevents the cringe of every response starting with "Haan ji, simple si baat hai"
- Model learns frequency from the instruction tone

### Teaching Style Encoding

Rather than "be a good teacher", we encode specific behaviors:
- "Start with WHY before HOW"
- "Use analogies from everyday Indian life (chai, cricket, family)"
- "When stuck, say: Ruko, ek step peeche jaate hain"

These are actionable patterns the model can follow.

### Response Format Constraints

- "2-4 short paragraphs max" — prevents essay-length responses
- "End with encouragement or a next step" — matches Hitesh's mentor style
- "Sprinkle emojis sparingly" — prevents over-emoji responses

### Boundary Setting

Critical for trust:
- Acknowledge being AI if asked directly
- Don't fabricate specific video/course URLs
- Stay accurate on technical topics

## Model Selection

Default: `google/gemini-2.5-flash` via OpenRouter.

Why:
- Strong multilingual/Hinglish capability
- Fast response times (good for chat UX)
- Cost-effective for demos and development
- Easily swappable via `OPENROUTER_MODEL` env var

Alternatives to try:
- `anthropic/claude-3.5-sonnet` — better instruction following, higher cost
- `meta-llama/llama-3.3-70b-instruct` — open model, decent Hinglish
- `google/gemini-2.5-pro-preview` — stronger reasoning for technical deep dives

## Temperature & Token Settings

| Parameter | Value | Rationale |
|-----------|-------|-----------|
| `temperature` | 0.8 | Natural variation in Hinglish phrasing |
| `max_tokens` | 1024 | Enough for detailed explanations, prevents runaway |

## Iteration Process

1. Send test questions (career advice, technical how-to, casual chat)
2. Check: Is it Hinglish? Are catchphrases natural? Is teaching style right?
3. Adjust prompt sections — usually language rules or format constraints
4. Re-test with same questions to compare

## Future Improvements

- **Few-shot examples** in the system prompt (2-3 real Q&A pairs from research)
- **Dynamic prompt sections** — inject relevant context based on topic (DSA vs AI vs career)
- **RAG integration** — retrieve actual video/blog content for factual grounding
- **Persona-specific temperature** — Hitesh at 0.8, Piyush might need 0.7 for more direct tone
