import type { ChatMessage, ChatResponse, Persona } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export async function fetchPersonas(): Promise<Persona[]> {
  const res = await fetch(`${API_BASE}/api/personas`);
  if (!res.ok) throw new Error('Failed to load personas');
  const data = await res.json();
  return data.personas;
}

export async function sendMessage(
  personaId: string,
  messages: ChatMessage[]
): Promise<ChatResponse> {
  const res = await fetch(`${API_BASE}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ personaId, messages }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || 'Chat request failed');
  }

  return data;
}

export async function checkHealth(): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/api/health`);
    return res.ok;
  } catch {
    return false;
  }
}
