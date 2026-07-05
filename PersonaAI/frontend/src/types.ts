export type PersonaId = 'hitesh' | 'piyush';

export interface Persona {
  id: PersonaId;
  name: string;
  tagline: string;
  avatar: string;
  available: boolean;
  website?: string;
  channels?: string[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatResponse {
  message: ChatMessage;
  persona: PersonaId;
  model: string;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}
