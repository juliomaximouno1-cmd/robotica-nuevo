import React, { useState } from 'react';

export default function Profile({ data, lessons, achievements, onUpdateAvatar, onShowAvatarModal }) {
  const totalLessons = lessons.reduce((sum, u) => sum + u.lessons.length, 0);
  const completedCount = data.done.length;
  const modulesTotal = lessons.length;
  const modulesCompleted = lessons.filter(u => u.lessons.every(l => data.done.includes(l.id))).length;
  
  const xpToNext = 50;
  const xpProgress = Math.round((data.xp % xpToNext) / xpToNext * 100);
  const lessonsProgress = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
  const perfectProgress = totalLessons > 0 ? Math.round((data.perfect.length / totalLessons) * 100) : 0;
  const achProgress = achievements.length > 0 ? Math.round((data.ach.length / achievements.length) * 100) : 0;
  const modulesProgress = modulesTotal > 0 ? Math.round((modulesCompleted / modulesTotal) * 100) : 0;

  const renderBigAvatar = () => {
    if (data.avatar) {
      if (data.avatar.length <= 4) {
        return (
          <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-6xl border-4 border-white shadow-lg select-none">
            {data.avatar}
          </div>
        );
      } else {
        return (
          <img
            src={data.avatar}
            alt="avatar"
            className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
          />
        );
      }
    }
    return (
      <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center text-white text-5xl font-bold border-4 border-white shadow-lg">
        👤
      </div>
    );
  };

  return (
    <div className="p-8 text-gray-800 animate-fade-in select-none max-w-4xl mx-auto">
      <h1 className="text-4xl font-extrabold mb-8 text-white drop-shadow-md">Mi Perfil</h1>

      <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
        
        {/* User profile row */}
        <div className="flex flex-col md:flex-row items-center gap-6 mb-8 border-b pb-6 text-center md:text-left">
          <button 
            onClick={onShowAvatarModal}
            title="Cambiar avatar"
            className="p-0 bg-transparent border-0 hover:scale-105 active:scale-95 transition cursor-pointer focus:outline-none"
          >
            {renderBigAvatar()}
          </button>
          
          <div className="flex-1">
            <h2 className="text-3xl font-extrabold text-gray-800">{data.name}</h2>
            <p className="text-gray-500 font-semibold">{data.email}</p>
            <span className="bg-blue-100 text-blue-800 px-4 py-1 rounded-full text-xs font-extrabold mt-3 inline-block shadow-sm">
              Nivel {data.level}
            </span>
          </div>

          <div className="bg-gray-50 border p-4 rounded-2xl text-center md:text-right shrink-0">
            <div className="text-xs font-bold text-gray-400 uppercase tracking-wide">Módulos Completos</div>
            <div className="text-3xl font-black text-gray-800 my-1">{modulesCompleted} / {modulesTotal}</div>
            <div className="bg-gray-200 rounded-full h-2 w-36 overflow-hidden border shadow-inner">
              <div className="bg-green-500 h-full rounded-full transition-all duration-500" style={{ width: `${Math.max(modulesProgress, 5)}%` }}></div>
            </div>
          </div>
        </div>

        {/* Detailed Stats */}
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-extrabold mb-4 text-gray-800 flex items-center gap-1.5">
              <span>📈</span> Estadísticas de Aprendizaje
            </h3>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5 text-gray-500">
                  <span>Puntos de Experiencia (XP)</span>
                  <span className="text-purple-600 font-extrabold">{data.xp} XP</span>
                </div>
                <div className="bg-gray-100 rounded-full h-3.5 p-0.5 overflow-hidden border shadow-inner">
                  <div className="bg-purple-500 h-full rounded-full transition-all duration-500" style={{ width: `${Math.max(xpProgress, 5)}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5 text-gray-500">
                  <span>Lecciones Completadas</span>
                  <span className="text-blue-600 font-extrabold">{completedCount} / {totalLessons}</span>
                </div>
                <div className="bg-gray-100 rounded-full h-3.5 p-0.5 overflow-hidden border shadow-inner">
                  <div className="bg-blue-500 h-full rounded-full transition-all duration-500" style={{ width: `${Math.max(lessonsProgress, 5)}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5 text-gray-500">
                  <span>Desafíos Perfectos</span>
                  <span className="text-yellow-600 font-extrabold">{data.perfect.length} / {totalLessons}</span>
                </div>
                <div className="bg-gray-100 rounded-full h-3.5 p-0.5 overflow-hidden border shadow-inner">
                  <div className="bg-yellow-400 h-full rounded-full transition-all duration-500" style={{ width: `${Math.max(perfectProgress, 5)}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5 text-gray-500">
                  <span>Logros Desbloqueados</span>
                  <span className="text-green-600 font-extrabold">{data.ach.length} / {achievements.length}</span>
                </div>
                <div className="bg-gray-100 rounded-full h-3.5 p-0.5 overflow-hidden border shadow-inner">
                  <div className="bg-green-500 h-full rounded-full transition-all duration-500" style={{ width: `${Math.max(achProgress, 5)}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Module-by-module breakdown */}
          <div>
            <h3 className="text-lg font-extrabold mb-4 text-gray-800 flex items-center gap-1.5">
              <span>📚</span> Avance por Módulo
            </h3>
            
            <div className="space-y-3.5 max-h-[260px] overflow-y-auto pr-1 scrollbar-thin">
              {lessons.map((unit) => {
                const doneCount = unit.lessons.filter(l => data.done.includes(l.id)).length;
                const unitTotal = unit.lessons.length;
                const pct = unitTotal > 0 ? Math.round((doneCount / unitTotal) * 100) : 0;
                
                return (
                  <div key={unit.id} className="p-3 bg-gray-50/70 hover:bg-gray-50 border rounded-2xl shadow-sm transition">
                    <div className="flex justify-between items-center mb-1">
                      <div className="font-extrabold text-sm text-gray-800 flex items-center gap-1.5">
                        <span>{unit.icon}</span>
                        <span>{unit.unit}</span>
                      </div>
                      <span className="text-xs font-bold text-gray-500">{doneCount} / {unitTotal}</span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-2 overflow-hidden border shadow-inner">
                      <div className="bg-blue-600 h-full rounded-full transition-all duration-500" style={{ width: `${Math.max(pct, 5)}%` }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
