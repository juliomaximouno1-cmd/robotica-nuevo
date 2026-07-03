import React from 'react';

export default function ProgressStats({ data, lessons, achievements }) {
  const totalLessons = lessons.reduce((sum, unit) => sum + unit.lessons.length, 0);
  const completedCount = data.done.length;
  const progressPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
  
  const xpToNext = 50;
  const xpCurrentLevel = data.xp % xpToNext;
  const xpProgressPercent = Math.round((xpCurrentLevel / xpToNext) * 100);

  const stats = [
    { label: 'XP Total', value: data.xp, bg: 'bg-purple-50 text-purple-700' },
    { label: 'Lecciones Completadas', value: `${completedCount}/${totalLessons}`, bg: 'bg-blue-50 text-blue-700' },
    { label: 'Desafíos Perfectos', value: data.perfect.length, bg: 'bg-yellow-50 text-yellow-700' },
    { label: 'Logros Obtenidos', value: `${data.ach.length}/${achievements.length}`, bg: 'bg-green-50 text-green-700' }
  ];

  return (
    <div className="p-8 text-gray-800 animate-fade-in select-none">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-8 text-white drop-shadow-md">Mi Panel de Progreso</h1>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Level Progress */}
          <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100 transform hover:scale-[1.01] transition-transform">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">🏆</span>
              <h2 className="text-xl font-bold text-gray-800">Nivel {data.level}</h2>
            </div>
            <div className="bg-gray-100 rounded-full h-4 overflow-hidden border mb-2 shadow-inner">
              <div 
                className="bg-gradient-to-r from-yellow-400 to-orange-500 h-full rounded-full transition-all duration-500" 
                style={{ width: `${Math.max(xpProgressPercent, 5)}%` }}
              ></div>
            </div>
            <p className="text-sm font-semibold text-gray-500">
              {xpCurrentLevel} / {xpToNext} XP para subir al nivel {data.level + 1}
            </p>
          </div>

          {/* Daily Streak */}
          <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100 transform hover:scale-[1.01] transition-transform">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">🔥</span>
              <h2 className="text-xl font-bold text-gray-800">Racha de {data.streak} {data.streak === 1 ? 'Día' : 'Días'}</h2>
            </div>
            <p className="text-gray-500 font-medium text-sm">
              ¡Increíble! Sigue ingresando y completando desafíos cada día para no perder tu racha de aprendizaje.
            </p>
          </div>
        </div>

        {/* General Progress Meter */}
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-8 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Cobertura del Plan de Estudios</h2>
          <div className="flex items-center gap-4 mb-2">
            <div className="flex-1 bg-gray-100 rounded-full h-6 p-0.5 overflow-hidden border shadow-inner">
              <div 
                className="bg-gradient-to-r from-blue-500 to-pink-500 h-full flex items-center justify-center text-white text-xs font-extrabold rounded-full transition-all duration-500 pr-2" 
                style={{ width: `${Math.max(progressPercent, 5)}%` }}
              >
                {progressPercent}%
              </div>
            </div>
          </div>
          <p className="text-gray-500 text-sm font-medium">
            Has completado exitosamente {completedCount} de {totalLessons} lecciones didácticas.
          </p>
        </div>

        {/* Breakdown Statistics */}
        <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Estadísticas Detalladas</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, idx) => (
              <div key={idx} className={`text-center p-4 rounded-2xl ${stat.bg} shadow-sm border border-black/5`}>
                <div className="text-3xl font-extrabold tracking-tight">{stat.value}</div>
                <div className="text-xs font-bold uppercase opacity-85 mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
