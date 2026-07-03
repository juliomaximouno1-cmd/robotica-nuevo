import React, { useState, useEffect } from 'react';

export default function TheoryModule({ module, eduHtml, data, onStartLesson, onCompleteGame }) {
  // Programming game state
  const [robotPos, setRobotPos] = useState({ x: 0, y: 0 });
  const [robotDir, setRobotDir] = useState(0); // 0: Right, 1: Down, 2: Left, 3: Up
  const [commands, setCommands] = useState([]);
  const [executing, setExecuting] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);

  // Link helper for raw HTML click triggers
  useEffect(() => {
    window.startLesson = (lessonId) => {
      onStartLesson(lessonId);
    };
    return () => {
      delete window.startLesson;
    };
  }, [onStartLesson]);

  // Bind integrated game handlers to window for compatibility with embedded theory buttons (if any)
  useEffect(() => {
    window.addGameCommand = (cmd) => {
      if (executing) return;
      setCommands((prev) => [...prev, cmd]);
    };
    window.clearGameCommands = () => {
      if (executing) return;
      setCommands([]);
      setRobotPos({ x: 0, y: 0 });
      setRobotDir(0);
      setCurrentStep(-1);
    };
    window.runGameProgram = async () => {
      if (executing || commands.length === 0) return;
      setExecuting(true);
      
      let curX = 0;
      let curY = 0;
      let curDir = 0;

      setRobotPos({ x: 0, y: 0 });
      setRobotDir(0);

      for (let i = 0; i < commands.length; i++) {
        setCurrentStep(i);
        const cmd = commands[i];
        await new Promise((resolve) => setTimeout(resolve, 500));

        if (cmd === 'LEFT') {
          curDir = (curDir + 3) % 4;
        } else if (cmd === 'RIGHT') {
          curDir = (curDir + 1) % 4;
        } else if (cmd === 'UP') {
          if (curDir === 0 && curX < 4) curX++;
          else if (curDir === 1 && curY < 4) curY++;
          else if (curDir === 2 && curX > 0) curX--;
          else if (curDir === 3 && curY > 0) curY--;
        }

        setRobotPos({ x: curX, y: curY });
        setRobotDir(curDir);
      }

      await new Promise((resolve) => setTimeout(resolve, 400));
      setExecuting(false);
      setCurrentStep(-1);

      if (curX === 4 && curY === 4) {
        alert("¡Misión Cumplida! Has guiado al robot con éxito.");
        onCompleteGame('game_prog', 50); // Award 50 XP
      } else {
        alert("Casi... El robot no llegó a la meta (🏁). ¡Modifica tu secuencia e inténtalo de nuevo!");
      }
    };

    return () => {
      delete window.addGameCommand;
      delete window.clearGameCommands;
      delete window.runGameProgram;
    };
  }, [commands, executing, onCompleteGame]);

  // Sync integrated game HTML references when this component mounts
  useEffect(() => {
    // If the HTML elements exist, we manually mount the React board and stack to their target containers
    // to maintain the layout intact but manage it purely in React!
    const boardContainer = document.getElementById('board-game');
    const stackContainer = document.getElementById('stack-game');

    if (boardContainer && stackContainer) {
      boardContainer.style.display = 'none'; // Hide empty static board
      stackContainer.style.display = 'none'; // Hide empty static stack
    }
  }, [module]);

  const addCmd = (cmd) => {
    if (executing) return;
    setCommands((prev) => [...prev, cmd]);
  };

  const clearCmds = () => {
    if (executing) return;
    setCommands([]);
    setRobotPos({ x: 0, y: 0 });
    setRobotDir(0);
    setCurrentStep(-1);
  };

  const runProgram = async () => {
    if (executing || commands.length === 0) return;
    setExecuting(true);
    
    let curX = 0;
    let curY = 0;
    let curDir = 0;

    setRobotPos({ x: 0, y: 0 });
    setRobotDir(0);

    for (let i = 0; i < commands.length; i++) {
      setCurrentStep(i);
      const cmd = commands[i];
      await new Promise((resolve) => setTimeout(resolve, 500));

      if (cmd === 'LEFT') {
        curDir = (curDir + 3) % 4;
      } else if (cmd === 'RIGHT') {
        curDir = (curDir + 1) % 4;
      } else if (cmd === 'UP') {
        if (curDir === 0 && curX < 4) curX++;
        else if (curDir === 1 && curY < 4) curY++;
        else if (curDir === 2 && curX > 0) curX--;
        else if (curDir === 3 && curY > 0) curY--;
      }

      setRobotPos({ x: curX, y: curY });
      setRobotDir(curDir);
    }

    await new Promise((resolve) => setTimeout(resolve, 400));
    setExecuting(false);
    setCurrentStep(-1);

    if (curX === 4 && curY === 4) {
      alert("¡Misión Cumplida! Has guiado al robot con éxito.");
      onCompleteGame('game_prog', 50); // Award 50 XP
    } else {
      alert("Casi... El robot no llegó a la meta (🏁). ¡Modifica tu secuencia e inténtalo de nuevo!");
    }
  };

  // Find linked practice lesson from user configuration
  const linkedLessonId = data.moduleLinks && data.moduleLinks[module];

  return (
    <div className="p-8 text-gray-800 animate-fade-in select-none">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
        
        {/* HTML Theory Content */}
        <div 
          className="content prose prose-purple max-w-none"
          dangerouslySetInnerHTML={{ __html: eduHtml }}
        />

        {/* Dynamic Programming Game Interface */}
        {module === 'programacion' && (
          <div className="my-8 p-6 bg-blue-50/50 border-2 border-purple-300 rounded-3xl shadow-inner text-gray-800">
            <h3 className="text-2xl font-bold text-center text-purple-700 flex items-center justify-center gap-2 mb-2">
              <span>🎮</span> ¡Juego del Laberinto de Programación!
            </h3>
            <p className="text-sm text-gray-600 text-center mb-6">Usa los comandos del panel para programar una secuencia. ¡Llega a la meta (🏁)!</p>
            
            <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
              {/* Tablero de Juego React */}
              <div 
                className="grid-board relative select-none w-[300px] h-[300px] bg-gray-200 border-4 border-gray-800 rounded-2xl overflow-hidden shadow-lg grid"
                style={{ gridTemplateColumns: 'repeat(5, 1fr)', gridTemplateRows: 'repeat(5, 1fr)' }}
              >
                {/* Robot Emojis */}
                <div 
                  className="text-4xl flex items-center justify-center absolute transition-all duration-300 z-10"
                  style={{
                    width: '60px',
                    height: '60px',
                    left: `${robotPos.x * 58}px`,
                    top: `${robotPos.y * 58}px`,
                    transform: `rotate(${robotDir * 90}deg)`
                  }}
                >
                  🤖
                </div>
                
                {/* 25 cells */}
                {Array.from({ length: 25 }).map((_, i) => {
                  const x = i % 5;
                  const y = Math.floor(i / 5);
                  const isGoal = x === 4 && y === 4;
                  return (
                    <div 
                      key={i} 
                      className={`border border-gray-300/60 flex items-center justify-center text-2xl ${
                        isGoal ? 'bg-green-200 font-bold' : ''
                      }`}
                    >
                      {isGoal && '🏁'}
                    </div>
                  );
                })}
              </div>

              {/* Controles de Juego */}
              <div className="bg-white p-5 rounded-2xl border shadow-md w-full max-w-[280px]">
                <div className="text-xs uppercase font-extrabold text-gray-400 mb-2">Pila de Instrucciones</div>
                <div className="min-h-[50px] border-2 border-dashed border-sky-300 rounded-xl bg-gray-50 p-2 flex flex-wrap gap-1.5 mb-4 items-center">
                  {commands.length === 0 ? (
                    <span className="text-xs text-gray-400 font-semibold px-2">Vacio... Añade flechas</span>
                  ) : (
                    commands.map((cmd, idx) => (
                      <span 
                        key={idx} 
                        className={`px-2.5 py-1 text-white rounded-lg text-xs font-bold transition shadow-sm ${
                          currentStep === idx ? 'bg-yellow-500 scale-110 animate-pulse' : 'bg-sky-600'
                        }`}
                      >
                        {cmd === 'UP' ? '↑' : cmd === 'LEFT' ? '↺' : '↻'}
                      </span>
                    ))
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2 mb-4">
                  <button 
                    type="button" 
                    disabled={executing}
                    onClick={() => addCmd('UP')} 
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold p-3 rounded-xl hover:scale-105 active:scale-95 transition disabled:opacity-50 disabled:pointer-events-none"
                    title="Avanzar adelante"
                  >
                    ↑
                  </button>
                  <button 
                    type="button" 
                    disabled={executing}
                    onClick={() => addCmd('LEFT')} 
                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold p-3 rounded-xl hover:scale-105 active:scale-95 transition disabled:opacity-50 disabled:pointer-events-none"
                    title="Girar Izquierda"
                  >
                    ↺
                  </button>
                  <button 
                    type="button" 
                    disabled={executing}
                    onClick={() => addCmd('RIGHT')} 
                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold p-3 rounded-xl hover:scale-105 active:scale-95 transition disabled:opacity-50 disabled:pointer-events-none"
                    title="Girar Derecha"
                  >
                    ↻
                  </button>
                </div>

                <div className="flex gap-2">
                  <button 
                    type="button" 
                    disabled={executing}
                    onClick={clearCmds} 
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-bold transition active:scale-[0.97] disabled:opacity-50"
                  >
                    Borrar
                  </button>
                  <button 
                    type="button" 
                    disabled={executing || commands.length === 0}
                    onClick={runProgram} 
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-bold transition active:scale-[0.97] shadow disabled:opacity-50"
                  >
                    {executing ? 'Corriendo' : 'Ejecutar'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Practice Navigation Box */}
        {linkedLessonId && (
          <div className="mt-12 p-8 border-t-2 border-dashed border-purple-200 text-center animate-fade-in">
            <h3 className="text-2xl font-bold text-purple-700 mb-2">🚀 ¡Es hora de practicar!</h3>
            <p className="text-gray-600 mb-6 font-medium">Has completado la teoría. ¿Estás listo para el desafío práctico?</p>
            <button
              onClick={() => onStartLesson(parseInt(linkedLessonId))}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-10 py-5 rounded-3xl font-extrabold text-xl hover:scale-105 transition-transform duration-300 shadow-xl active:scale-[0.98]"
            >
              <span>▶ EMPEZAR ACTIVIDAD</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
