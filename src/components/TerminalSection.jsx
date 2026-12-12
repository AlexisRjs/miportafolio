import React, { useEffect, useRef } from 'react';
import InteractiveTerminal from '../utils/terminal-core';
import { soundEngine } from '../utils/soundEngine';

export default function TerminalSection() {
  const terminalInstanceRef = useRef(null);

  useEffect(() => {
    try {
      terminalInstanceRef.current = new InteractiveTerminal();
    } catch (e) {
      console.warn('Terminal initialization note:', e);
    }
  }, []);

  const handleQuickCmd = (cmd) => {
    const input = document.getElementById('terminal-input');
    if (terminalInstanceRef.current) {
      if (input) input.value = '';
      terminalInstanceRef.current.executeCommand(cmd);
      soundEngine.playClick();
    }
  };

  const quickCommands = [
    { cmd: 'ayuda' },
    { cmd: 'habilidades' },
    { cmd: 'proyectos' },
    { cmd: 'bio' },
    { cmd: 'contacto' },
    { cmd: 'mern' },
    { cmd: 'hackear pc' },
    { cmd: 'chiste' },
    { cmd: 'frase' },
    { cmd: 'ping' },
    { cmd: 'secreto' },
    { cmd: 'tema' },
    { cmd: 'limpiar' },
  ];

  return (
    <section className="terminal-section" id="terminal">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Terminal Interactiva</h2>
          <p className="section-description">
            Explora mis habilidades, proyectos y comandos interactivos directamente desde la línea de comandos.
          </p>
        </div>

        <div className="terminal-wrapper">
          <div className="terminal-header">
            <div className="terminal-dots">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
            </div>
          </div>

          <div className="terminal-body" id="terminal-body">
            <div className="terminal-log">
              Escribe <span className="yellow">ayuda</span> para ver la lista de comandos disponibles o ejecuta una acción rápida:
            </div>
          </div>

          <div className="terminal-input-row" style={{ padding: '0 24px 16px' }}>
            <span className="terminal-prompt">&gt; alexis-sh ~ $</span>
            <input
              type="text"
              className="terminal-input"
              id="terminal-input"
              placeholder="Escribe un comando (ej: habilidades, proyectos, hackear pc)..."
              autoComplete="off"
              spellCheck="false"
              onKeyDown={() => soundEngine.playKey()}
            />
          </div>

          <div className="terminal-quick-cmds">
            <span className="quick-label">Acciones:</span>
            {quickCommands.map((q) => (
              <button
                key={q.cmd}
                className="quick-btn"
                data-cmd={q.cmd}
                onClick={() => handleQuickCmd(q.cmd)}
                onMouseEnter={() => soundEngine.playHover()}
              >
                {q.cmd}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
