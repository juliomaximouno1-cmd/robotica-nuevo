import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function TheoryModule({ module, eduHtml, data, onStartLesson, onCompleteGame }) {
  const { isDark } = useTheme();

  // Programming game state
  const [robotPos, setRobotPos]   = useState({ x: 0, y: 0 });
  const [robotDir, setRobotDir]   = useState(0);
  const [commands, setCommands]   = useState([]);
  const [executing, setExecuting] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);

  // Theme tokens
  const cardBg    = isDark ? 'rgba(255,255,255,0.06)' : '#ffffff';
  const cardBord  = isDark ? 'rgba(255,255,255,0.1)'  : '#e2e8f0';
  const textPri   = isDark ? '#ffffff'   : '#0f172a';
  const textSec   = isDark ? '#94a3b8'   : '#475569';
  const gameBg    = isDark ? 'rgba(139,92,246,0.08)' : '#f5f3ff';
  const gameBord  = isDark ? 'rgba(139,92,246,0.3)'  : '#c4b5fd';
  const stackBg   = isDark ? 'rgba(255,255,255,0.04)' : '#f8fafc';
  const stackBord = isDark ? 'rgba(99,102,241,0.4)'   : '#a5b4fc';
  const ctaBord   = isDark ? 'rgba(139,92,246,0.3)'   : '#ddd6fe';
  const ctaBg     = isDark ? 'rgba(139,92,246,0.1)'   : '#faf5ff';

  // Link helper for raw HTML click triggers
  useEffect(() => {
    window.startLesson = (lessonId) => { onStartLesson(lessonId); };
    return () => { delete window.startLesson; };
  }, [onStartLesson]);

  useEffect(() => {
    window.addGameCommand   = (cmd) => { if (executing) return; setCommands((prev) => [...prev, cmd]); };
    window.clearGameCommands = () => { if (executing) return; setCommands([]); setRobotPos({ x: 0, y: 0 }); setRobotDir(0); setCurrentStep(-1); };
    window.runGameProgram   = async () => {
      if (executing || commands.length === 0) return;
      await execProgram();
    };
    return () => { delete window.addGameCommand; delete window.clearGameCommands; delete window.runGameProgram; };
  }, [commands, executing, onCompleteGame]);

  useEffect(() => {
    const boardContainer = document.getElementById('board-game');
    const stackContainer = document.getElementById('stack-game');
    if (boardContainer) boardContainer.style.display = 'none';
    if (stackContainer) stackContainer.style.display = 'none';
  }, [module]);

  const addCmd  = (cmd) => { if (!executing) setCommands((prev) => [...prev, cmd]); };
  const clearCmds = () => {
    if (executing) return;
    setCommands([]); setRobotPos({ x: 0, y: 0 }); setRobotDir(0); setCurrentStep(-1);
  };

  const execProgram = async () => {
    setExecuting(true);
    let curX = 0, curY = 0, curDir = 0;
    setRobotPos({ x: 0, y: 0 }); setRobotDir(0);

    for (let i = 0; i < commands.length; i++) {
      setCurrentStep(i);
      const cmd = commands[i];
      await new Promise((r) => setTimeout(r, 500));
      if (cmd === 'LEFT')       curDir = (curDir + 3) % 4;
      else if (cmd === 'RIGHT') curDir = (curDir + 1) % 4;
      else if (cmd === 'UP') {
        if (curDir === 0 && curX < 4) curX++;
        else if (curDir === 1 && curY < 4) curY++;
        else if (curDir === 2 && curX > 0) curX--;
        else if (curDir === 3 && curY > 0) curY--;
      }
      setRobotPos({ x: curX, y: curY }); setRobotDir(curDir);
    }
    await new Promise((r) => setTimeout(r, 400));
    setExecuting(false); setCurrentStep(-1);

    if (curX === 4 && curY === 4) {
      alert('¡Misión Cumplida! Has guiado al robot con éxito.');
      onCompleteGame('game_prog', 50);
    } else {
      alert('Casi... El robot no llegó a la meta (🏁). ¡Modifica tu secuencia e inténtalo de nuevo!');
    }
  };

  const runProgram = () => { if (!executing && commands.length > 0) execProgram(); };

  const linkedLessonId = data.moduleLinks && data.moduleLinks[module];

  return (
    <div className="p-8 animate-fade-in select-none">
      <div className="max-w-4xl mx-auto rounded-3xl shadow-xl p-8 border"
        style={{ background: cardBg, borderColor: cardBord, backdropFilter: 'blur(12px)' }}>

        {/* HTML Theory Content — inherits CSS .content rules from index.css */}
        <div
          className="content prose prose-purple max-w-none"
          style={{ color: textPri }}
          dangerouslySetInnerHTML={{ __html: eduHtml }}
        />

        {/* Dynamic Programming Game */}
        {module === 'programacion' && (
          <div className="my-8 p-6 rounded-3xl border-2"
            style={{ background: gameBg, borderColor: gameBord }}>
            <h3 className="text-2xl font-bold text-center flex items-center justify-center gap-2 mb-2"
              style={{ color: isDark ? '#c4b5fd' : '#7c3aed' }}>
              <span>🎮</span> ¡Juego del Laberinto de Programación!
            </h3>
            <p className="text-sm text-center mb-6" style={{ color: textSec }}>
              Usa los comandos del panel para programar una secuencia. ¡Llega a la meta (🏁)!
            </p>

            <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
              {/* Game Board */}
              <div
                className="relative select-none rounded-2xl overflow-hidden shadow-lg"
                style={{
                  width: 300, height: 300,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(5, 1fr)',
                  gridTemplateRows:    'repeat(5, 1fr)',
                  background: isDark ? '#1e293b' : '#f1f5f9',
                  border: `4px solid ${isDark ? '#334155' : '#1e293b'}`,
                }}
              >
                {/* Robot */}
                <div
                  className="text-4xl flex items-center justify-center absolute transition-all duration-300 z-10"
                  style={{
                    width: 60, height: 60,
                    left: `${robotPos.x * 58}px`,
                    top:  `${robotPos.y * 58}px`,
                    transform: `rotate(${robotDir * 90}deg)`,
                  }}
                >🤖</div>

                {/* Grid cells */}
                {Array.from({ length: 25 }).map((_, i) => {
                  const x = i % 5, y = Math.floor(i / 5);
                  const isGoal = x === 4 && y === 4;
                  return (
                    <div
                      key={i}
                      className="flex items-center justify-center text-2xl"
                      style={{
                        border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : '#e2e8f0'}`,
                        background: isGoal ? (isDark ? 'rgba(16,185,129,0.3)' : '#bbf7d0') : 'transparent',
                        fontWeight: isGoal ? 'bold' : 'normal',
                      }}
                    >
                      {isGoal && '🏁'}
                    </div>
                  );
                })}
              </div>

              {/* Controls */}
              <div className="p-5 rounded-2xl border shadow-md w-full max-w-[280px]"
                style={{ background: cardBg, borderColor: cardBord }}>
                <div className="text-xs uppercase font-extrabold mb-2" style={{ color: textSec }}>
                  Pila de Instrucciones
                </div>
                <div className="min-h-[50px] border-2 border-dashed rounded-xl p-2 flex flex-wrap gap-1.5 mb-4 items-center"
                  style={{ background: stackBg, borderColor: stackBord }}>
                  {commands.length === 0 ? (
                    <span className="text-xs font-semibold px-2" style={{ color: textSec }}>
                      Vacío... Añade flechas
                    </span>
                  ) : (
                    commands.map((cmd, idx) => (
                      <span
                        key={idx}
                        className={`px-2.5 py-1 text-white rounded-lg text-xs font-bold transition shadow-sm ${
                          currentStep === idx ? 'scale-110 animate-pulse' : ''
                        }`}
                        style={{ background: currentStep === idx ? '#f59e0b' : '#6366f1' }}
                      >
                        {cmd === 'UP' ? '↑' : cmd === 'LEFT' ? '↺' : '↻'}
                      </span>
                    ))
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2 mb-4">
                  {[
                    { cmd: 'UP',    label: '↑', bg: '#3b82f6', hover: '#2563eb', title: 'Avanzar' },
                    { cmd: 'LEFT',  label: '↺', bg: '#f97316', hover: '#ea580c', title: 'Girar Izquierda' },
                    { cmd: 'RIGHT', label: '↻', bg: '#f97316', hover: '#ea580c', title: 'Girar Derecha' },
                  ].map(({ cmd, label, bg, title }) => (
                    <button
                      key={cmd}
                      type="button"
                      disabled={executing}
                      onClick={() => addCmd(cmd)}
                      title={title}
                      className="text-white font-bold p-3 rounded-xl hover:scale-105 active:scale-95 transition disabled:opacity-50 disabled:pointer-events-none"
                      style={{ background: bg }}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={executing}
                    onClick={clearCmds}
                    className="flex-1 py-3 rounded-xl font-bold transition active:scale-[0.97] disabled:opacity-50"
                    style={{ background: isDark ? 'rgba(255,255,255,0.08)' : '#f1f5f9', color: isDark ? '#cbd5e1' : '#475569' }}
                  >
                    Borrar
                  </button>
                  <button
                    type="button"
                    disabled={executing || commands.length === 0}
                    onClick={runProgram}
                    className="flex-1 py-3 rounded-xl font-bold transition active:scale-[0.97] shadow disabled:opacity-50"
                    style={{ background: 'linear-gradient(135deg,#10b981,#059669)', color: 'white' }}
                  >
                    {executing ? 'Corriendo…' : 'Ejecutar'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Practice Navigation CTA */}
        {linkedLessonId && (
          <div className="mt-12 p-8 rounded-2xl border-2 border-dashed text-center animate-fade-in"
            style={{ background: ctaBg, borderColor: ctaBord }}>
            <h3 className="text-2xl font-bold mb-2" style={{ color: isDark ? '#c4b5fd' : '#7c3aed' }}>
              🚀 ¡Es hora de practicar!
            </h3>
            <p className="mb-6 font-medium" style={{ color: textSec }}>
              Has completado la teoría. ¿Estás listo para el desafío práctico?
            </p>
            <button
              onClick={() => onStartLesson(parseInt(linkedLessonId))}
              className="inline-flex items-center gap-3 text-white px-10 py-5 rounded-3xl font-extrabold text-xl hover:scale-105 transition-transform duration-300 shadow-xl active:scale-[0.98]"
              style={{ background: 'linear-gradient(135deg,#7c3aed,#ec4899)', boxShadow: '0 8px 30px rgba(139,92,246,0.4)' }}
            >
              <span>▶ EMPEZAR ACTIVIDAD</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
