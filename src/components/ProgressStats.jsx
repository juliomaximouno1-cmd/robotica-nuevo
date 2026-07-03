import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function ProgressStats({ data, lessons, achievements }) {
  const { isDark } = useTheme();

  const totalLessons     = lessons.reduce((sum, unit) => sum + unit.lessons.length, 0);
  const completedCount   = data.done.length;
  const progressPercent  = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const xpToNext          = 50;
  const xpCurrentLevel    = data.xp % xpToNext;
  const xpProgressPercent = Math.round((xpCurrentLevel / xpToNext) * 100);

  // Theme tokens
  const cardBg   = isDark ? 'rgba(255,255,255,0.06)' : '#ffffff';
  const cardBord = isDark ? 'rgba(255,255,255,0.1)'  : '#e2e8f0';
  const textPri  = isDark ? '#ffffff'   : '#0f172a';
  const textSec  = isDark ? '#94a3b8'   : '#475569';
  const textMuted= isDark ? '#64748b'   : '#94a3b8';
  const barTrack = isDark ? 'rgba(255,255,255,0.1)' : '#e2e8f0';

  const stats = [
    {
      label: 'XP Total',
      value: data.xp,
      bg: isDark ? 'rgba(124,58,237,0.2)'  : '#f5f3ff',
      color: isDark ? '#a78bfa' : '#6d28d9',
    },
    {
      label: 'Lecciones Completadas',
      value: `${completedCount}/${totalLessons}`,
      bg: isDark ? 'rgba(59,130,246,0.2)'  : '#eff6ff',
      color: isDark ? '#60a5fa' : '#1d4ed8',
    },
    {
      label: 'Desafíos Perfectos',
      value: data.perfect.length,
      bg: isDark ? 'rgba(245,158,11,0.2)'  : '#fffbeb',
      color: isDark ? '#fbbf24' : '#92400e',
    },
    {
      label: 'Logros Obtenidos',
      value: `${data.ach.length}/${achievements.length}`,
      bg: isDark ? 'rgba(16,185,129,0.2)'  : '#ecfdf5',
      color: isDark ? '#34d399' : '#065f46',
    },
  ];

  const Card = ({ children }) => (
    <div className="rounded-3xl shadow-xl p-6 border transition-all duration-300 hover:scale-[1.01]"
      style={{ background: cardBg, borderColor: cardBord, backdropFilter: 'blur(12px)' }}>
      {children}
    </div>
  );

  return (
    <div className="p-8 animate-fade-in select-none">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-8 drop-shadow-md" style={{ color: textPri }}>
          Mi Panel de Progreso
        </h1>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Level Progress */}
          <Card>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">🏆</span>
              <h2 className="text-xl font-bold" style={{ color: textPri }}>Nivel {data.level}</h2>
            </div>
            <div className="rounded-full h-4 overflow-hidden mb-2" style={{ background: barTrack }}>
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.max(xpProgressPercent, 5)}%`,
                  background: 'linear-gradient(90deg,#f59e0b,#f97316)'
                }}
              />
            </div>
            <p className="text-sm font-semibold" style={{ color: textMuted }}>
              {xpCurrentLevel} / {xpToNext} XP para subir al nivel {data.level + 1}
            </p>
          </Card>

          {/* Daily Streak */}
          <Card>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">🔥</span>
              <h2 className="text-xl font-bold" style={{ color: textPri }}>
                Racha de {data.streak} {data.streak === 1 ? 'Día' : 'Días'}
              </h2>
            </div>
            <p className="font-medium text-sm" style={{ color: textSec }}>
              ¡Increíble! Sigue ingresando y completando desafíos cada día para no perder tu racha de aprendizaje.
            </p>
          </Card>
        </div>

        {/* General Progress Meter */}
        <Card>
          <h2 className="text-xl font-bold mb-4" style={{ color: textPri }}>Cobertura del Plan de Estudios</h2>
          <div className="rounded-full h-6 overflow-hidden mb-2 p-0.5" style={{ background: barTrack }}>
            <div
              className="h-full flex items-center justify-center text-white text-xs font-extrabold rounded-full transition-all duration-500"
              style={{
                width: `${Math.max(progressPercent, 5)}%`,
                background: 'linear-gradient(90deg,#3b82f6,#8b5cf6,#ec4899)',
                minWidth: '2.5rem'
              }}
            >
              {progressPercent}%
            </div>
          </div>
          <p className="text-sm font-medium mt-1" style={{ color: textMuted }}>
            Has completado exitosamente {completedCount} de {totalLessons} lecciones didácticas.
          </p>
        </Card>

        {/* Breakdown Statistics */}
        <div className="mt-6 rounded-3xl shadow-xl p-6 border" style={{ background: cardBg, borderColor: cardBord, backdropFilter: 'blur(12px)' }}>
          <h2 className="text-xl font-bold mb-6" style={{ color: textPri }}>Estadísticas Detalladas</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="text-center p-4 rounded-2xl border"
                style={{ background: stat.bg, borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)' }}
              >
                <div className="text-3xl font-extrabold tracking-tight" style={{ color: stat.color }}>{stat.value}</div>
                <div className="text-xs font-bold uppercase mt-2" style={{ color: stat.color, opacity: 0.8 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
