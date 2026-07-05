import { useEffect, useRef } from 'react';
import type { ChatMessage } from '../types';

interface ChatWindowProps {
  messages: ChatMessage[];
  isLoading: boolean;
  personaAvatar: string;
  personaName: string;
}

export function ChatWindow({ messages, isLoading, personaAvatar, personaName }: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (messages.length === 0 && !isLoading) {
    return (
      <div className="chat-empty">
        <span className="empty-avatar">{personaAvatar}</span>
        <h2>Haan ji, kaise hai aap?</h2>
        <p>
          {personaName} se baat karo — coding, career, AI, ya kuch bhi pucho.
          <br />
          Chai le lo, chalo shuru karte hain ☕
        </p>
      </div>
    );
  }

  return (
    <div className="chat-messages">
      {messages.map((msg, i) => (
        <div key={i} className={`message ${msg.role}`}>
          {msg.role === 'assistant' && (
            <span className="msg-avatar">{personaAvatar}</span>
          )}
          <div className="msg-bubble">
            <p>{msg.content}</p>
          </div>
        </div>
      ))}
      {isLoading && (
        <div className="message assistant">
          <span className="msg-avatar">{personaAvatar}</span>
          <div className="msg-bubble typing">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}
