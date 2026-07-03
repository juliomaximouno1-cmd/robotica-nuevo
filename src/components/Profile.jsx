import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function Profile({ data, lessons, achievements, onUpdateAvatar, onShowAvatarModal }) {
  const { isDark } = useTheme();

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

  // Theme tokens
  const cardBg   = isDark ? 'rgba(255,255,255,0.06)' : '#ffffff';
  const cardBord = isDark ? 'rgba(255,255,255,0.1)'  : '#e2e8f0';
  const textPri  = isDark ? '#ffffff'   : '#0f172a';
  const textSec  = isDark ? '#94a3b8'   : '#475569';
  const textMuted= isDark ? '#64748b'   : '#94a3b8';
  const barTrack = isDark ? 'rgba(255,255,255,0.1)' : '#e2e8f0';
  const subCardBg= isDark ? 'rgba(255,255,255,0.04)' : '#f8fafc';

  const renderBigAvatar = () => {
    if (data.avatar) {
      if (data.avatar.length <= 4) {
        return (
          <div className="w-24 h-24 rounded-full flex items-center justify-center text-6xl border-4 shadow-lg select-none"
            style={{ background: isDark ? 'rgba(59,130,246,0.2)' : '#dbeafe', borderColor: isDark ? 'rgba(59,130,246,0.4)' : '#bfdbfe' }}>
            {data.avatar}
          </div>
        );
      } else {
        return (
          <img
            src={data.avatar}
            alt="avatar"
            className="w-24 h-24 rounded-full object-cover border-4 shadow-lg"
            style={{ borderColor: isDark ? 'rgba(59,130,246,0.4)' : '#bfdbfe' }}
          />
        );
      }
    }
    return (
      <div className="w-24 h-24 rounded-full flex items-center justify-center text-5xl font-bold border-4 shadow-lg"
        style={{ background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'white' }}>
        👤
      </div>
    );
  };

  const ProgressBar = ({ percent, color }) => (
    <div className="rounded-full h-3 overflow-hidden" style={{ background: barTrack }}>
      <div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.max(percent, 5)}%`, background: color }} />
    </div>
  );

  return (
    <div className="p-8 animate-fade-in select-none max-w-4xl mx-auto">
      <h1 className="text-4xl font-extrabold mb-8 drop-shadow-md" style={{ color: textPri }}>Mi Perfil</h1>

      <div className="rounded-3xl shadow-xl p-8 border" style={{ background: cardBg, borderColor: cardBord, backdropFilter: 'blur(12px)' }}>

        {/* User profile row */}
        <div className="flex flex-col md:flex-row items-center gap-6 mb-8 border-b pb-6 text-center md:text-left"
          style={{ borderColor: cardBord }}>
          <button
            onClick={onShowAvatarModal}
            title="Cambiar avatar"
            className="p-0 bg-transparent border-0 hover:scale-105 active:scale-95 transition cursor-pointer focus:outline-none"
          >
            {renderBigAvatar()}
          </button>

          <div className="flex-1">
            <h2 className="text-3xl font-extrabold" style={{ color: textPri }}>{data.name}</h2>
            <p className="font-semibold mt-1" style={{ color: textMuted }}>{data.email}</p>
            <span className="px-4 py-1 rounded-full text-xs font-extrabold mt-3 inline-block shadow-sm"
              style={{ background: isDark ? 'rgba(59,130,246,0.2)' : '#dbeafe', color: isDark ? '#93c5fd' : '#1d4ed8' }}>
              Nivel {data.level}
            </span>
          </div>

          <div className="p-4 rounded-2xl text-center shrink-0 border"
            style={{ background: subCardBg, borderColor: cardBord }}>
            <div className="text-xs font-bold uppercase tracking-wide mb-1" style={{ color: textMuted }}>Módulos Completos</div>
            <div className="text-3xl font-black my-1" style={{ color: textPri }}>{modulesCompleted} / {modulesTotal}</div>
            <div className="rounded-full h-2 w-36 overflow-hidden" style={{ background: barTrack }}>
              <div className="bg-green-500 h-full rounded-full transition-all duration-500" style={{ width: `${Math.max(modulesProgress, 5)}%` }} />
            </div>
          </div>
        </div>

        {/* Detailed Stats */}
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-extrabold mb-4 flex items-center gap-1.5" style={{ color: textPri }}>
              <span>📈</span> Estadísticas de Aprendizaje
            </h3>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5" style={{ color: textMuted }}>
                  <span>Puntos de Experiencia (XP)</span>
                  <span style={{ color: '#a78bfa' }}>{data.xp} XP</span>
                </div>
                <ProgressBar percent={xpProgress} color="linear-gradient(90deg,#7c3aed,#a855f7)" />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5" style={{ color: textMuted }}>
                  <span>Lecciones Completadas</span>
                  <span style={{ color: '#60a5fa' }}>{completedCount} / {totalLessons}</span>
                </div>
                <ProgressBar percent={lessonsProgress} color="linear-gradient(90deg,#3b82f6,#06b6d4)" />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5" style={{ color: textMuted }}>
                  <span>Desafíos Perfectos</span>
                  <span style={{ color: '#fbbf24' }}>{data.perfect.length} / {totalLessons}</span>
                </div>
                <ProgressBar percent={perfectProgress} color="linear-gradient(90deg,#f59e0b,#fbbf24)" />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5" style={{ color: textMuted }}>
                  <span>Logros Desbloqueados</span>
                  <span style={{ color: '#34d399' }}>{data.ach.length} / {achievements.length}</span>
                </div>
                <ProgressBar percent={achProgress} color="linear-gradient(90deg,#10b981,#34d399)" />
              </div>
            </div>
          </div>

          {/* Module-by-module breakdown */}
          <div>
            <h3 className="text-lg font-extrabold mb-4 flex items-center gap-1.5" style={{ color: textPri }}>
              <span>📚</span> Avance por Módulo
            </h3>

            <div className="space-y-3 max-h-[260px] overflow-y-auto pr-1 scrollbar-thin">
              {lessons.map((unit) => {
                const doneCount = unit.lessons.filter(l => data.done.includes(l.id)).length;
                const unitTotal = unit.lessons.length;
                const pct = unitTotal > 0 ? Math.round((doneCount / unitTotal) * 100) : 0;

                return (
                  <div key={unit.id} className="p-3 rounded-2xl border transition hover:scale-[1.01]"
                    style={{ background: subCardBg, borderColor: cardBord }}>
                    <div className="flex justify-between items-center mb-1.5">
                      <div className="font-extrabold text-sm flex items-center gap-1.5" style={{ color: textPri }}>
                        <span>{unit.icon}</span>
                        <span>{unit.unit}</span>
                      </div>
                      <span className="text-xs font-bold" style={{ color: textMuted }}>{doneCount} / {unitTotal}</span>
                    </div>
                    <div className="rounded-full h-2 overflow-hidden" style={{ background: barTrack }}>
                      <div className="bg-blue-500 h-full rounded-full transition-all duration-500" style={{ width: `${Math.max(pct, 5)}%` }} />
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
