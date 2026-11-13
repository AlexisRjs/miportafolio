import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import InteractiveTerminal from '../utils/terminal-core';
import { soundEngine } from '../utils/soundEngine';

const KEY_ROWS = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5],
  [1.4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.4],
  [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.85],
  [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25],
  [1, 1, 1, 1.35, 5.2, 1.35, 1, 1, 1, 1],
];

export default function TerminalSection() {
  const terminalInstanceRef = useRef(null);
  const terminalWrapperRef = useRef(null);
  const stageRef = useRef(null);
  const autoBootedRef = useRef(false);
  const typingTimerRef = useRef(null);
  const [isTyping, setIsTyping] = useState(false);

  const isInView = useInView(terminalWrapperRef, { amount: 0.35, once: true });

  useEffect(() => {
    try {
      terminalInstanceRef.current = new InteractiveTerminal();
    } catch (e) {
      console.warn('Terminal initialization note:', e);
    }
    return () => {
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    };
  }, []);

  const triggerKeyPulse = () => {
    setIsTyping(true);
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    typingTimerRef.current = setTimeout(() => setIsTyping(false), 180);
  };

  // Terminal Auto-Prompt: Tipea y ejecuta automáticamente 'help' al entrar en el viewport
  useEffect(() => {
    if (!isInView || autoBootedRef.current) return;
    autoBootedRef.current = true;

    const input = document.getElementById('terminal-input');
    if (!input || !terminalInstanceRef.current) return;

    if (input.value.trim().length > 0 || document.activeElement === input) return;

    const commandText = 'help';
    let charIdx = 0;

    const bootTimer = setTimeout(() => {
      const typeInterval = setInterval(() => {
        if (charIdx < commandText.length) {
          input.value += commandText[charIdx];
          charIdx++;
          triggerKeyPulse();
          try {
            soundEngine.playKey();
          } catch (e) {}
        } else {
          clearInterval(typeInterval);
          setTimeout(() => {
            if (terminalInstanceRef.current) {
              const cmd = input.value.trim();
              input.value = '';
              terminalInstanceRef.current.executeCommand(cmd);
              triggerKeyPulse();
              try {
                soundEngine.playClick();
              } catch (e) {}
            }
          }, 300);
        }
      }, 110);
    }, 500);

    return () => clearTimeout(bootTimer);
  }, [isInView]);

  const handleQuickCmd = (cmd) => {
    const input = document.getElementById('terminal-input');
    if (terminalInstanceRef.current) {
      if (input) input.value = '';
      terminalInstanceRef.current.executeCommand(cmd);
      triggerKeyPulse();
      soundEngine.playClick();
    }
  };

  const handlePointerMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.setProperty('--mb-rx', `${(-ny * 2.2).toFixed(2)}deg`);
    el.style.setProperty('--mb-ry', `${(nx * 3.2).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--mb-rx', '0deg');
    el.style.setProperty('--mb-ry', '0deg');
  };

  const quickCommands = [
    { cmd: 'sabotear codigo', danger: true },
    { cmd: 'help' },
    { cmd: 'skills' },
    { cmd: 'projects' },
    { cmd: 'bio' },
    { cmd: 'contact' },
    { cmd: 'mern' },
    { cmd: 'hack your computer' },
    { cmd: 'joke' },
    { cmd: 'quote' },
    { cmd: 'ping' },
    { cmd: 'secret' },
    { cmd: 'theme' },
    { cmd: 'clear' },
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

        {/* 3D Hairline MacBook Chassis holding the full-screen Terminal */}
        <div
          ref={stageRef}
          className={`macbook-stage ${isTyping ? 'is-typing' : ''}`}
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
        >
          <div className="macbook-rig">
            {/* Upper Display Lid */}
            <div className="macbook-lid-3d">
              <div className="macbook-bezel">
                <div className="macbook-notch" aria-hidden="true">
                  <span className="macbook-camera">
                    <span className="macbook-camera-dot"></span>
                  </span>
                </div>

                {/* Screen fully occupied by our live InteractiveTerminal */}
                <div className="macbook-screen">
                  <div ref={terminalWrapperRef} className="terminal-wrapper">
                    <div className="terminal-header">
                      <div className="terminal-dots">
                        <span className="dot dot-red"></span>
                        <span className="dot dot-yellow"></span>
                        <span className="dot dot-green"></span>
                      </div>
                    </div>

                    <div className="terminal-body" id="terminal-body">
                      <div className="terminal-log">
                        <span className="cyan">alexis-sh (v2.6) - CLI Interactivo</span><br />
                        Escribe <span className="yellow">help</span> para ver la lista de comandos disponibles o ejecuta una acción rápida:
                      </div>
                    </div>

                    <div className="terminal-input-row" style={{ padding: '0 24px 16px' }}>
                      <span className="terminal-prompt">&gt; alexis-sh ~ $</span>
                      <input
                        type="text"
                        className="terminal-input"
                        id="terminal-input"
                        placeholder="Escribe un comando (ej: skills, projects, hack your computer)..."
                        autoComplete="off"
                        spellCheck="false"
                        onKeyDown={() => {
                          triggerKeyPulse();
                          soundEngine.playKey();
                        }}
                      />
                    </div>

                    <div className="terminal-quick-cmds">
                      <span className="quick-label">Acciones:</span>
                      {quickCommands.map((q) => (
                        <button
                          key={q.cmd}
                          className={`quick-btn ${q.danger ? 'quick-btn-danger' : ''}`}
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
              </div>
              <div className="macbook-lid-chin" aria-hidden="true"></div>
            </div>

            {/* Hinge Cylinder */}
            <div className="macbook-hinge" aria-hidden="true"></div>

            {/* Lower 3D Unibody Keyboard & Trackpad Deck */}
            <div className="macbook-deck-perspective" aria-hidden="true">
              <div className="macbook-base-3d">
                <div className="macbook-deck-top">
                  <div className="macbook-speaker macbook-speaker-left"></div>
                  <div className="macbook-keyboard-well">
                    {KEY_ROWS.map((row, rIdx) => (
                      <div key={rIdx} className="macbook-key-row">
                        {row.map((flexVal, kIdx) => (
                          <span
                            key={kIdx}
                            className={`macbook-key ${rIdx === 4 && flexVal > 4 ? 'macbook-key-space' : ''}`}
                            style={{ flex: flexVal }}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                  <div className="macbook-speaker macbook-speaker-right"></div>
                </div>
                <div className="macbook-trackpad"></div>
                <div className="macbook-front-lip">
                  <div className="macbook-thumb-notch"></div>
                </div>
              </div>
              <div className="macbook-desk-shadow"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
