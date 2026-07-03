import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function Achievements({ achievements, data }) {
  const { isDark } = useTheme();

  const cardBg    = isDark ? 'rgba(255,255,255,0.06)' : '#ffffff';
  const cardBord  = isDark ? 'rgba(255,255,255,0.1)'  : '#e2e8f0';
  const textPri   = isDark ? '#ffffff'   : '#0f172a';
  const textSec   = isDark ? '#94a3b8'   : '#475569';
  const textMuted = isDark ? '#64748b'   : '#94a3b8';

  return (
    <div className="p-8 animate-fade-in select-none">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-8 drop-shadow-md" style={{ color: textPri }}>
          Mis Logros y Medallas
        </h1>

        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((ach) => {
            const isUnlocked = data.ach.includes(ach.id);

            const unlockedBg   = isDark
              ? 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(239,68,68,0.1))'
              : 'linear-gradient(135deg, #fffbeb, #fff7ed)';
            const unlockedBord = isDark ? 'rgba(251,191,36,0.35)' : '#fde68a';
            const lockedBg     = isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc';
            const lockedBord   = isDark ? 'rgba(255,255,255,0.07)' : '#e2e8f0';

            return (
              <div
                key={ach.id}
                className={`rounded-3xl shadow-xl p-6 border-2 transition-all duration-300 ${
                  isUnlocked ? 'hover:scale-[1.02] hover:shadow-2xl' : 'opacity-55'
                }`}
                style={{
                  background:   isUnlocked ? unlockedBg   : lockedBg,
                  borderColor:  isUnlocked ? unlockedBord  : lockedBord,
                  backdropFilter: 'blur(12px)',
                }}
              >
                <div className="flex items-start gap-4">
                  <div className={`text-6xl select-none filter drop-shadow ${isUnlocked ? 'animate-pulse' : 'grayscale'}`}>
                    {ach.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-extrabold mb-1" style={{ color: textPri }}>{ach.name}</h3>
                    <p className="text-sm font-medium mb-3" style={{ color: textSec }}>{ach.description}</p>
                    <div
                      className="flex items-center gap-1.5 font-bold text-sm"
                      style={{ color: isUnlocked ? (isDark ? '#34d399' : '#16a34a') : textMuted }}
                    >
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
