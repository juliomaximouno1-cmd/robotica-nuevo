import React from 'react';

export default function LessonsList({ lessons, data, onStartLesson }) {
  return (
    <div className="p-8 text-gray-800 animate-fade-in select-none">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-8 text-white drop-shadow-md">Lecciones Prácticas</h1>
        
        <div className="space-y-8">
          {lessons.map((unit, unitIdx) => {
            return (
              <div key={unit.id} className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100 transform hover:scale-[1.005] transition-all duration-300">
                
                {/* Unit Header */}
                <div className="flex items-center gap-4 mb-6 border-b pb-4">
                  <div className="text-5xl filter drop-shadow select-none">{unit.icon}</div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">{unit.unit}</h2>
                    <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Unidad {unitIdx + 1}</p>
                  </div>
                </div>

                {/* Lessons Grid */}
                <div className="grid gap-4">
                  {unit.lessons.map((lesson, lessonIdx) => {
                    const done = data.done.includes(lesson.id);
                    const perf = data.perfect.includes(lesson.id);
                    
                    // Locked logic: A lesson is locked if it's not the first one AND the previous lesson wasn't completed
                    const locked = lessonIdx > 0 && !data.done.includes(unit.lessons[lessonIdx - 1].id);

                    let btnClass = "";
                    let iconBg = "";
                    let iconContent = "";

                    if (locked) {
                      btnClass = "bg-gray-50 border-gray-200 opacity-60 cursor-not-allowed";
                      iconBg = "bg-gray-300 text-gray-600";
                      iconContent = "🔒";
                    } else if (done) {
                      btnClass = "bg-green-50/50 border-green-200 hover:bg-green-50 hover:border-green-300 hover:scale-[1.01]";
                      iconBg = "bg-green-500 text-white";
                      iconContent = "✓";
                    } else {
                      btnClass = "bg-blue-50/40 border-blue-200 hover:bg-blue-50 hover:border-blue-300 hover:scale-[1.01]";
                      iconBg = "bg-blue-500 text-white";
                      iconContent = "▶";
                    }

                    return (
                      <button
                        key={lesson.id}
                        disabled={locked}
                        onClick={() => onStartLesson(lesson.id)}
                        className={`w-full flex items-center justify-between p-5 rounded-2xl border-2 transition-all duration-200 text-left ${btnClass}`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl shadow ${iconBg}`}>
                            <span>{iconContent}</span>
                          </div>
                          <div>
                            <h3 className="font-extrabold text-lg text-gray-800">{lesson.title}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-sm">⭐</span>
                              <span className="text-sm font-bold text-gray-500">{lesson.xp} XP Puntuación</span>
                              {perf && (
                                <span className="ml-2 text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full font-bold shadow-sm border border-yellow-200">
                                  ⭐ Perfecto
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        {!locked && (
                          <span className="text-2xl text-gray-400 group-hover:text-blue-500 font-bold transition-transform group-hover:translate-x-1">
                            →
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
