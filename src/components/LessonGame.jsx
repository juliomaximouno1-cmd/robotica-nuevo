import React, { useState, useEffect } from 'react';

export default function LessonGame({ lesson, onNav, onComplete }) {
  const [act, setAct] = useState(0); // Current activity index
  const [score, setScore] = useState(0); // Number of correct answers
  
  // Feedback banners
  const [feed, setFeed] = useState(false); // Feedback visible
  const [correct, setCorrect] = useState(false); // Selected answer is correct
  
  // Dynamic activity state
  const [selOption, setSelOption] = useState(null); // Selected option in quiz
  const [seqItems, setSeqItems] = useState([]); // Array of ordered items for sequence
  const [draggedIdx, setDraggedIdx] = useState(null); // DRAG AND DROP SEQUENCE INDEX
  
  // RobotSim activity state
  const [robotPos, setRobotPos] = useState({ x: 0, y: 0 });
  const [robotDir, setRobotDir] = useState(0); // 0: Up, 1: Right, 2: Down, 3: Left
  const [robotCmds, setRobotCmds] = useState([]);
  const [robotExec, setRobotExec] = useState(false);
  const [robotHasStar, setRobotHasStar] = useState(false);
  const [robotCurCmd, setRobotCurCmd] = useState(-1);

  // Labeling matching activity state
  const [labels, setLabels] = useState({}); // e.g. { top: 'Sensores', mid: 'Cerebro' }
  const [selectedLabel, setSelectedLabel] = useState(null); // Click-to-place active label

  const [hintVisible, setHintVisible] = useState(false);
  const [showFinished, setShowFinished] = useState(false);

  const activities = lesson.activities || [];
  const currentActivity = activities[act] || {};
  const total = activities.length;

  // Initialize activity states
  useEffect(() => {
    setFeed(false);
    setCorrect(false);
    setSelOption(null);
    setHintVisible(false);
    setSelectedLabel(null);

    if (currentActivity.type === 'sequence') {
      // Shuffle sequence items initially
      const shuffled = [...(currentActivity.items || [])].sort(() => Math.random() - 0.5);
      setSeqItems(shuffled);
    } else if (currentActivity.type === 'robotsim') {
      setRobotPos({ ...(currentActivity.robotStart || { x: 0, y: 0 }) });
      setRobotDir(0);
      setRobotCmds([]);
      setRobotExec(false);
      setRobotHasStar(false);
      setRobotCurCmd(-1);
    } else if (currentActivity.type === 'labeling') {
      setLabels({});
    }
  }, [act, lesson, currentActivity.type]);

  const toggleHint = () => setHintVisible(!hintVisible);

  // 1. QUIZ / SELECTION HANDLER
  const handleSelectOption = (idx) => {
    if (feed) return;
    setSelOption(idx);
    const isCorrect = idx === currentActivity.correct;
    setCorrect(isCorrect);
    setFeed(true);
    if (isCorrect) setScore((prev) => prev + 1);
  };

  // 2. SEQUENCE HANDLERS (Arrow clicks + Drag & Drop)
  const moveSeqItem = (idx, direction) => {
    if (feed) return;
    const newItems = [...seqItems];
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= newItems.length) return;
    
    // Swap
    const temp = newItems[idx];
    newItems[idx] = newItems[targetIdx];
    newItems[targetIdx] = temp;
    setSeqItems(newItems);
  };

  // HTML5 Drag and drop for sequence
  const handleSeqDragStart = (idx) => {
    if (feed) return;
    setDraggedIdx(idx);
  };

  const handleSeqDrop = (idx) => {
    if (feed || draggedIdx === null) return;
    const newItems = [...seqItems];
    const [draggedItem] = newItems.splice(draggedIdx, 1);
    newItems.splice(idx, 0, draggedItem);
    setSeqItems(newItems);
    setDraggedIdx(null);
  };

  const checkSequence = () => {
    if (feed) return;
    const isCorrect = seqItems.every((item, idx) => item === currentActivity.items[idx]);
    setCorrect(isCorrect);
    setFeed(true);
    if (isCorrect) setScore((prev) => prev + 1);
  };

  // 3. ROBOTSIM HANDLERS (Animated step pathing)
  const addRobotCmd = (cmd) => {
    if (feed || robotExec) return;
    setRobotCmds((prev) => [...prev, cmd]);
  };

  const clearRobot = () => {
    if (feed || robotExec) return;
    setRobotPos({ ...(currentActivity.robotStart || { x: 0, y: 0 }) });
    setRobotDir(0);
    setRobotCmds([]);
    setRobotHasStar(false);
    setRobotCurCmd(-1);
  };

  const executeRobot = async () => {
    if (feed || robotExec || robotCmds.length === 0) return;
    setRobotExec(true);

    let curX = currentActivity.robotStart?.x || 0;
    let curY = currentActivity.robotStart?.y || 0;
    let curDir = 0; // 0: Up, 1: Right, 2: Down, 3: Left
    let hasStar = false;

    setRobotPos({ x: curX, y: curY });
    setRobotDir(curDir);
    setRobotHasStar(false);

    for (let i = 0; i < robotCmds.length; i++) {
      setRobotCurCmd(i);
      const cmd = robotCmds[i];
      await new Promise((resolve) => setTimeout(resolve, 400));

      if (cmd === 'adelante') {
        if (curDir === 0 && curY > 0) curY--;
        else if (curDir === 1 && curX < (currentActivity.gridSize - 1)) curX++;
        else if (curDir === 2 && curY < (currentActivity.gridSize - 1)) curY++;
        else if (curDir === 3 && curX > 0) curX--;
      } else if (cmd === 'derecha') {
        curDir = (curDir + 1) % 4;
      } else if (cmd === 'izquierda') {
        curDir = (curDir + 3) % 4;
      }

      // Check if stepped on star ⭐
      if (currentActivity.star && curX === currentActivity.star.x && curY === currentActivity.star.y && !hasStar) {
        hasStar = true;
        setRobotHasStar(true);
      }

      setRobotPos({ x: curX, y: curY });
      setRobotDir(curDir);
    }

    setRobotCurCmd(-1);
    setRobotExec(false);

    // Verify success
    let success = false;
    if (currentActivity.finish) {
      success = hasStar && curX === currentActivity.finish.x && curY === currentActivity.finish.y;
    } else if (currentActivity.star) {
      success = curX === currentActivity.star.x && curY === currentActivity.star.y;
    }

    setCorrect(success);
    setFeed(true);
    if (success) setScore((prev) => prev + 1);
  };

  // 4. MATCHING / LABELING HANDLERS
  const handleSelectLabelToPlace = (label) => {
    if (feed) return;
    setSelectedLabel(selectedLabel === label ? null : label);
  };

  const handlePlaceLabel = (targetId) => {
    if (feed) return;
    if (selectedLabel) {
      setLabels((prev) => ({ ...prev, [targetId]: selectedLabel }));
      setSelectedLabel(null);
    }
  };

  // HTML5 Drag and drop for labeling
  const handleLabelDragStart = (e, label) => {
    if (feed) return;
    e.dataTransfer.setData('text', label);
  };

  const handleLabelDrop = (e, targetId) => {
    if (feed) return;
    e.preventDefault();
    const label = e.dataTransfer.getData('text');
    if (label) {
      setLabels((prev) => ({ ...prev, [targetId]: label }));
    }
  };

  const resetLabeling = () => {
    if (feed) return;
    setLabels({});
    setSelectedLabel(null);
  };

  const checkLabeling = () => {
    if (feed) return;
    
    // Check that all labels are placed
    const targetCount = currentActivity.targets?.length || 0;
    if (Object.keys(labels).length < targetCount) {
      alert('¡Coloca todas las partes del robot antes de verificar!');
      return;
    }

    // Verify correct labels placed in targets
    let allCorrect = true;
    currentActivity.targets.forEach((tgt) => {
      if (labels[tgt.id] !== tgt.label) {
        allCorrect = false;
      }
    });

    setCorrect(allCorrect);
    setFeed(true);
    if (allCorrect) setScore((prev) => prev + 1);
  };

  // LESSON FEEDBACK CONTROLLER
  const handleNext = () => {
    if (act < total - 1) {
      setAct((prev) => prev + 1);
    } else {
      setShowFinished(true);
    }
  };

  const handleFinish = () => {
    const perfect = score === total;
    onComplete(lesson.id, lesson.xp, perfect, score, total);
  };

  // FINISHED QUIZ RENDER
  if (showFinished) {
    const perfect = score === total;
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4 select-none">
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full text-center animate-fade-in border border-gray-100">
          <div className="text-8xl mb-6 select-none filter drop-shadow">{perfect ? '🏆' : '💪'}</div>
          <h2 className="text-3xl font-extrabold text-gray-800 mb-2">{perfect ? '¡Desafío Perfecto!' : '¡Excelente Intento!'}</h2>
          <p className="text-xl text-gray-500 font-bold mb-6">{score} de {total} respuestas correctas</p>
          
          {perfect ? (
            <div className="bg-purple-100 rounded-2xl p-5 mb-8 border border-purple-200 shadow-inner">
              <div className="flex items-center justify-center gap-2 text-2xl font-black text-purple-600">
                <span>⭐</span> +{lesson.xp} Puntos XP obtenidos
              </div>
            </div>
          ) : (
            <p className="text-red-500 font-extrabold text-sm mb-8 bg-red-50 p-4 border rounded-xl">
              ¡Casi! Para superar la lección y ganar los puntos XP debes obtener la calificación perfecta sin errores. ¡Reinténtalo!
            </p>
          )}
          
          <button
            onClick={handleFinish}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-extrabold py-4 rounded-xl text-lg hover:scale-105 active:scale-95 transition shadow-lg"
          >
            {perfect ? 'Obtener Premio y Continuar' : 'Volver a Intentarlo'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 select-none">
      
      {/* Header Navigator Bar */}
      <div className="bg-white shadow-md border-b-4 border-blue-400 p-4 sticky top-0 z-20">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <button
            onClick={() => {
              if (confirm('¿Abandonar el desafío actual? Perderás tu avance de hoy.')) {
                onNav('lecciones');
              }
            }}
            className="text-gray-500 hover:text-gray-800 font-bold transition flex items-center gap-1"
          >
            <span>←</span> Salir
          </button>
          
          {/* Progress Indicator */}
          <div className="flex-1 mx-6">
            <div className="bg-gray-200 rounded-full h-3.5 p-0.5 overflow-hidden shadow-inner border">
              <div
                className="bg-gradient-to-r from-blue-500 to-pink-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${((act + 1) / total) * 100}%` }}
              ></div>
            </div>
          </div>
          
          <div className="text-sm font-extrabold bg-blue-100 text-blue-700 px-3 py-1 rounded-full shrink-0">
            {act + 1} / {total}
          </div>
        </div>
      </div>

      {/* Main Activity Board Container */}
      <div className="max-w-4xl mx-auto p-6 md:p-8">
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-gray-100 animate-fade-in relative min-h-[400px]">
          
          {/* Question Text */}
          <h2 className="text-2xl font-extrabold text-gray-800 mb-6 flex items-start gap-2">
            <span className="text-blue-600">🎯</span>
            <span>{currentActivity.question}</span>
          </h2>

          {/* DYNAMIC HINT SECTION */}
          {currentActivity.hint && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <button
                  type="button"
                  onClick={toggleHint}
                  className="px-3.5 py-1.5 bg-yellow-100 hover:bg-yellow-200 text-yellow-800 rounded-xl font-bold text-xs border border-yellow-300 shadow-sm transition"
                >
                  💡 Pista
                </button>
                {!hintVisible && (
                  <span className="text-xs text-gray-400 font-semibold">¿Necesitas ayuda? Haz clic en el botón.</span>
                )}
              </div>
              {hintVisible && (
                <div className="p-4 bg-yellow-50/70 border border-yellow-200 rounded-2xl text-xs font-semibold text-yellow-900 animate-fade-in">
                  {currentActivity.hint}
                </div>
              )}
            </div>
          )}

          {/* CORE ACTIVITY RENDERERS */}
          <div className="min-h-[200px]">
            
            {/* TYPE A: QUIZ SELECTION */}
            {currentActivity.type === 'selection' && (
              <div className="grid gap-4">
                {(currentActivity.options || []).map((opt, idx) => {
                  let optStyle = "bg-white border-gray-200 hover:border-blue-400 hover:bg-blue-50/30";
                  
                  if (feed) {
                    if (idx === currentActivity.correct) {
                      optStyle = "bg-green-100 border-green-500 font-bold text-green-800";
                    } else if (selOption === idx) {
                      optStyle = "bg-red-100 border-red-500 font-bold text-red-800";
                    } else {
                      optStyle = "bg-gray-50 border-gray-200 opacity-60";
                    }
                  } else if (selOption === idx) {
                    optStyle = "bg-blue-50 border-blue-500 text-blue-700 font-bold shadow";
                  }

                  return (
                    <button
                      key={idx}
                      disabled={feed}
                      onClick={() => handleSelectOption(idx)}
                      className={`p-5 rounded-2xl border-2 text-left font-bold text-base transition-all duration-200 ${optStyle}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}

            {/* TYPE B: SEQUENCE SORTING */}
            {currentActivity.type === 'sequence' && (
              <div className="grid gap-4">
                <div className="space-y-3 mb-6">
                  {seqItems.map((item, idx) => {
                    const isCorrectSpot = feed && item === currentActivity.items[idx];
                    let seqStyle = "bg-blue-50 border-blue-200";
                    
                    if (feed) {
                      seqStyle = isCorrectSpot ? "bg-green-50 border-green-300" : "bg-red-50 border-red-300";
                    }

                    return (
                      <div
                        key={idx}
                        draggable={!feed}
                        onDragStart={() => handleSeqDragStart(idx)}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => handleSeqDrop(idx)}
                        className={`flex items-center justify-between p-4 border-2 rounded-2xl cursor-grab active:cursor-grabbing transition duration-200 ${seqStyle}`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-extrabold text-sm shadow">
                            {idx + 1}
                          </div>
                          <span className="font-extrabold text-gray-800 text-base">{item}</span>
                        </div>
                        
                        {/* Mobile and tablet sorting arrows */}
                        {!feed && (
                          <div className="flex gap-1">
                            <button
                              type="button"
                              onClick={() => moveSeqItem(idx, -1)}
                              disabled={idx === 0}
                              className="px-2 py-1 bg-white hover:bg-gray-100 border text-gray-500 font-bold rounded-lg text-xs disabled:opacity-30"
                              title="Subir"
                            >
                              ▲
                            </button>
                            <button
                              type="button"
                              onClick={() => moveSeqItem(idx, 1)}
                              disabled={idx === seqItems.length - 1}
                              className="px-2 py-1 bg-white hover:bg-gray-100 border text-gray-500 font-bold rounded-lg text-xs disabled:opacity-30"
                              title="Bajar"
                            >
                              ▼
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {!feed && (
                  <button
                    onClick={checkSequence}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-4 rounded-xl text-lg transition active:scale-95 shadow"
                  >
                    Verificar Secuencia
                  </button>
                )}
              </div>
            )}

            {/* TYPE C: ROBOTSIM ANIMATED GRID */}
            {currentActivity.type === 'robotsim' && (
              <div className="robot-sim w-full max-w-[380px] mx-auto animate-fade-in">
                
                {/* Robot Simulator Grid */}
                <div
                  className="grid gap-1.5 mb-6 bg-gray-100 border-3 border-gray-700 p-2.5 rounded-2xl shadow-inner"
                  style={{
                    gridTemplateColumns: `repeat(${currentActivity.gridSize}, 1fr)`,
                    gridTemplateRows: `repeat(${currentActivity.gridSize}, 1fr)`
                  }}
                >
                  {Array.from({ length: currentActivity.gridSize * currentActivity.gridSize }).map((_, i) => {
                    const x = i % currentActivity.gridSize;
                    const y = Math.floor(i / currentActivity.gridSize);
                    
                    const isRobot = robotPos.x === x && robotPos.y === y;
                    const isStar = currentActivity.star && currentActivity.star.x === x && currentActivity.star.y === y;
                    const isFinish = currentActivity.finish && currentActivity.finish.x === x && currentActivity.finish.y === y;

                    return (
                      <div
                        key={i}
                        className={`aspect-square border border-gray-300 rounded-lg flex items-center justify-center text-2xl bg-white shadow-sm relative ${
                          isFinish ? 'bg-yellow-50 border-yellow-300' : ''
                        }`}
                      >
                        {isRobot && (
                          <span
                            className="robot-emoji text-3xl select-none filter drop-shadow z-10"
                            data-dir={robotDir}
                          >
                            🤖
                          </span>
                        )}
                        {isStar && !robotHasStar && (
                          <span className="star-emoji text-2xl select-none filter drop-shadow">⭐</span>
                        )}
                        {isFinish && (
                          <span
                            className={`target-emoji text-2xl select-none filter drop-shadow ${
                              robotHasStar ? '' : 'opacity-30'
                            }`}
                          >
                            🏁
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Commands Keyboard buttons */}
                <div className="flex gap-2 mb-4">
                  {(currentActivity.commands || ['adelante', 'derecha', 'izquierda']).map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      disabled={feed || robotExec}
                      onClick={() => addRobotCmd(cmd)}
                      className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-extrabold py-2.5 rounded-xl text-xs shadow active:scale-95 transition disabled:opacity-50 disabled:scale-100"
                    >
                      {cmd === 'adelante' ? '↑ Adelante' : cmd === 'derecha' ? '→ Derecha' : '← Izquierda'}
                    </button>
                  ))}
                </div>

                {/* Live commands stacking */}
                <div className="bg-gray-50 border rounded-2xl p-3 min-h-[56px] flex flex-wrap gap-1.5 mb-6 items-center shadow-inner">
                  {robotCmds.length === 0 ? (
                    <span className="text-xs text-gray-400 font-semibold px-2">Vacio... Añade instrucciones arriba</span>
                  ) : (
                    robotCmds.map((c, idx) => (
                      <span
                        key={idx}
                        className={`px-2.5 py-1 text-white rounded-full text-xs font-bold transition shadow-sm ${
                          robotCurCmd === idx ? 'bg-yellow-400 text-black scale-110 animate-pulse' : 'bg-purple-600'
                        }`}
                      >
                        {idx + 1}. {c === 'adelante' ? '↑' : c === 'derecha' ? '→' : '←'}
                      </span>
                    ))
                  )}
                </div>

                {/* Execution commands */}
                <div className="flex gap-3">
                  <button
                    type="button"
                    disabled={feed || robotExec}
                    onClick={clearRobot}
                    className="flex-1 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-extrabold rounded-xl transition active:scale-95 shadow-sm disabled:opacity-50"
                  >
                    Borrar
                  </button>
                  <button
                    type="button"
                    disabled={feed || robotExec || robotCmds.length === 0}
                    onClick={executeRobot}
                    className="flex-1 py-3 bg-green-500 hover:bg-green-600 text-white font-extrabold rounded-xl shadow active:scale-95 transition disabled:opacity-50"
                  >
                    {robotExec ? 'Programando...' : 'Ejecutar'}
                  </button>
                </div>
              </div>
            )}

            {/* TYPE D: DRAG AND DROP LABELING */}
            {currentActivity.type === 'labeling' && (
              <div className="labeling-game animate-fade-in">
                <div className="bg-gradient-to-br from-blue-50/50 to-purple-50/50 p-6 rounded-3xl border border-blue-200 shadow-inner flex flex-col lg:flex-row gap-6 justify-center items-center">
                  
                  {/* Robot body canvas targets */}
                  <div className="relative w-[280px] h-[340px] bg-white rounded-3xl border-2 border-blue-300 shadow-lg flex items-center justify-center overflow-hidden shrink-0 select-none">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-[170px] select-none opacity-[0.06] select-none">🤖</div>
                    </div>
                    
                    {/* Dynamic Targets dropzones */}
                    {(currentActivity.targets || []).map((tgt) => {
                      const placedValue = labels[tgt.id];
                      const isCorrectTarget = feed && placedValue === tgt.label;
                      
                      let boxStyle = "border-dashed border-gray-400 bg-white/70";
                      if (placedValue) {
                        boxStyle = "border-purple-500 bg-purple-100 text-purple-800 scale-105";
                      }
                      if (feed) {
                        boxStyle = isCorrectTarget ? "bg-green-100 border-green-600 ring-2 ring-green-300" : "bg-red-100 border-red-600 ring-2 ring-red-300";
                      }

                      return (
                        <div
                          key={tgt.id}
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={(e) => handleLabelDrop(e, tgt.id)}
                          onClick={() => handlePlaceLabel(tgt.id)}
                          className={`absolute px-2.5 py-1.5 border-2 rounded-xl flex items-center justify-center text-xs font-bold transition-all duration-200 shadow-sm cursor-pointer hover:shadow hover:scale-105 ${boxStyle}`}
                          style={{
                            left: `${tgt.x}%`,
                            top: `${tgt.y}%`,
                            transform: 'translate(-50%, -50%)',
                            minWidth: '100px',
                            minHeight: '40px'
                          }}
                        >
                          <div className="text-center font-extrabold">
                            {placedValue ? (
                              <div>
                                <div>{placedValue}</div>
                                {feed && (
                                  <div className={`text-[8px] mt-0.5 ${isCorrectTarget ? 'text-green-600' : 'text-red-600'}`}>
                                    {isCorrectTarget ? '✓ Bien' : '✗ Error'}
                                  </div>
                                )}
                              </div>
                            ) : (
                              <span className="text-gray-400 text-[10px]">Suelta aquí</span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Right options labels container */}
                  <div className="flex-1 w-full max-w-[280px]">
                    <div className="bg-white rounded-2xl p-5 shadow border">
                      <h4 className="text-base font-extrabold text-purple-700 mb-2 flex items-center gap-1.5">
                        <span>🧩</span> Partes del Robot
                      </h4>
                      <p className="text-xs text-gray-500 mb-4 leading-relaxed font-semibold">
                        Arrastra las partes a sus dropzones correspondientes o haz clic en una parte y luego en una dropzone para ubicarla.
                      </p>

                      <div className="grid grid-cols-2 gap-2 mb-4">
                        {(currentActivity.labels || []).map((lbl) => {
                          const isPlaced = Object.values(labels).includes(lbl);
                          const isSelected = selectedLabel === lbl;
                          
                          let cardStyle = "bg-gradient-to-br from-purple-600 to-pink-500 text-white hover:scale-105 cursor-grab";
                          if (isPlaced) {
                            cardStyle = "opacity-30 grayscale cursor-not-allowed scale-95";
                          } else if (isSelected) {
                            cardStyle = "bg-yellow-400 text-black border-2 border-yellow-600 ring-2 ring-yellow-300 scale-105";
                          }

                          return (
                            <div
                              key={lbl}
                              draggable={!isPlaced && !feed}
                              onDragStart={(e) => handleSeqDragStart(e, lbl)} // fallback
                              onDragStartCapture={(e) => handleLabelDragStart(e, lbl)}
                              onClick={() => handleSelectLabelToPlace(lbl)}
                              className={`p-3 rounded-xl font-bold border shadow text-center select-none text-xs transition duration-200 ${cardStyle}`}
                            >
                              <div>{lbl}</div>
                              {isPlaced && <div className="text-[8px] opacity-75 font-semibold mt-0.5">Colocado ✓</div>}
                            </div>
                          );
                        })}
                      </div>

                      {Object.keys(labels).length > 0 && !feed && (
                        <button
                          type="button"
                          onClick={resetLabeling}
                          className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5"
                        >
                          <span>🔄</span> Reiniciar Zonas
                        </button>
                      )}
                    </div>
                  </div>

                </div>

                {!feed && (
                  <button
                    onClick={checkLabeling}
                    className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-4 rounded-xl text-lg transition shadow"
                  >
                    Verificar Respuestas
                  </button>
                )}
              </div>
            )}

          </div>

          {/* DYNAMIC FEEDBACK BANNER ON ANSWER CHECKED */}
          {feed && (
            <div className="mt-8 border-t pt-6 animate-fade-in">
              <div className={`p-5 rounded-2xl flex items-start gap-4 border ${
                correct ? 'bg-green-100/70 border-green-300 text-green-900' : 'bg-red-100/70 border-red-300 text-red-900'
              }`}>
                <span className="text-4xl filter drop-shadow select-none">{correct ? '✅' : '❌'}</span>
                <div>
                  <h3 className="text-xl font-extrabold">{correct ? '¡Es Correcto! ¡Estupendo!' : 'Inténtalo de Nuevo'}</h3>
                  {currentActivity.explanation && (
                    <p className="text-sm font-medium mt-1 opacity-90">{currentActivity.explanation}</p>
                  )}
                </div>
              </div>

              <button
                onClick={handleNext}
                className="mt-6 w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-extrabold py-4.5 rounded-xl text-lg shadow-lg active:scale-95 transition"
              >
                {act < total - 1 ? 'Siguiente Pregunta →' : 'Finalizar Desafío'}
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
