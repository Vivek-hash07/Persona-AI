import { useCallback, useEffect, useState } from 'react';
import { fetchPersonas, sendMessage } from './api';
import type { ChatMessage, Persona, PersonaId } from './types';
import { ChatInput } from './components/ChatInput';
import { ChatWindow } from './components/ChatWindow';
import { PersonaSwitcher } from './components/PersonaSwitcher';
import './App.css';

function App() {
  const [personas, setPersonas] = useState<Persona[]>([]);
  const [activePersona, setActivePersona] = useState<PersonaId>('hitesh');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPersonas()
      .then(setPersonas)
      .catch(() => setError('Backend se connect nahi ho paaya — server check karo'));
  }, []);

  const active = personas.find((p) => p.id === activePersona);

  const handleSwitch = useCallback((id: PersonaId) => {
    setActivePersona(id);
    setMessages([]);
    setError(null);
  }, []);

  const handleSend = useCallback(
    async (text: string) => {
      const userMsg: ChatMessage = { role: 'user', content: text };
      const updated = [...messages, userMsg];
      setMessages(updated);
      setIsLoading(true);
      setError(null);

      try {
        const res = await sendMessage(activePersona, updated);
        setMessages((prev) => [...prev, res.message]);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Kuch gadbad ho gayi');
        setMessages(messages);
      } finally {
        setIsLoading(false);
      }
    },
    [activePersona, messages]
  );

  return (
    <div className="app">
      <header className="header">
        <div className="header-brand">
          <h1>PersonaAI</h1>
          <p>Chat with your favorite coding educators</p>
        </div>
        {personas.length > 0 && (
          <PersonaSwitcher
            personas={personas}
            activeId={activePersona}
            onSwitch={handleSwitch}
          />
        )}
      </header>

      <main className="chat-container">
        {error && <div className="error-banner">{error}</div>}
        <ChatWindow
          messages={messages}
          isLoading={isLoading}
          personaAvatar={active?.avatar || '☕'}
          personaName={active?.name || 'Hitesh Choudhary'}
        />
        <ChatInput onSend={handleSend} disabled={isLoading} />
      </main>

      <footer className="footer">
        <span>
          Powered by OpenRouter · Persona simulation for educational purposes
        </span>
      </footer>
    </div>
  );
}

export default App;
