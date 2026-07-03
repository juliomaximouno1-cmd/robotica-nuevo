import React from 'react';

export default function Achievements({ achievements, data }) {
  return (
    <div className="p-8 text-gray-800 animate-fade-in select-none">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-8 text-white drop-shadow-md">Mis Logros y Medallas</h1>
        
        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((ach) => {
            const isUnlocked = data.ach.includes(ach.id);
            return (
              <div 
                key={ach.id} 
                className={`rounded-3xl shadow-xl p-6 transition-all duration-300 border-2 ${
                  isUnlocked 
                    ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-300 transform hover:scale-[1.02]' 
                    : 'bg-white border-gray-200 opacity-60'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`text-6xl select-none filter drop-shadow ${isUnlocked ? 'animate-pulse' : 'grayscale'}`}>
                    {ach.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-extrabold text-gray-800 mb-1">{ach.name}</h3>
                    <p className="text-gray-600 text-sm font-medium mb-3">{ach.description}</p>
                    <div className={`flex items-center gap-1.5 font-bold text-sm ${isUnlocked ? 'text-green-600' : 'text-gray-400'}`}>
                      <span className="text-lg">{isUnlocked ? '✓' : '🔒'}</span>
                      {isUnlocked ? '¡Desbloqueado!' : 'Bloqueado'}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
