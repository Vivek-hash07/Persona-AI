import type { Persona, PersonaId } from '../types';

interface PersonaSwitcherProps {
  personas: Persona[];
  activeId: PersonaId;
  onSwitch: (id: PersonaId) => void;
}

export function PersonaSwitcher({ personas, activeId, onSwitch }: PersonaSwitcherProps) {
  return (
    <div className="persona-switcher">
      {personas.map((p) => (
        <button
          key={p.id}
          className={`persona-card ${activeId === p.id ? 'active' : ''} ${!p.available ? 'disabled' : ''}`}
          onClick={() => p.available && onSwitch(p.id as PersonaId)}
          disabled={!p.available}
          title={p.available ? `Chat with ${p.name}` : 'Coming soon'}
        >
          <span className="persona-avatar">{p.avatar}</span>
          <div className="persona-info">
            <span className="persona-name">{p.name}</span>
            <span className="persona-tagline">{p.tagline}</span>
          </div>
          {!p.available && <span className="coming-soon">Soon</span>}
        </button>
      ))}
    </div>
  );
}
