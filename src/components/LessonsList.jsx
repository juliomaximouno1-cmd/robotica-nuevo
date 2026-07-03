import React from 'react';
import { useTheme } from '../context/ThemeContext';

export default function LessonsList({ lessons, data, onStartLesson }) {
  const { isDark } = useTheme();

  const cardBg    = isDark ? 'rgba(255,255,255,0.06)' : '#ffffff';
  const cardBord  = isDark ? 'rgba(255,255,255,0.1)'  : '#e2e8f0';
  const textPri   = isDark ? '#ffffff'   : '#0f172a';
  const textSec   = isDark ? '#94a3b8'   : '#475569';
  const textMuted = isDark ? '#64748b'   : '#94a3b8';
  const headerBord= isDark ? 'rgba(255,255,255,0.08)' : '#e2e8f0';

  return (
    <div className="p-8 animate-fade-in select-none">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-8 drop-shadow-md" style={{ color: textPri }}>
          Lecciones Prácticas
        </h1>

        <div className="space-y-8">
          {lessons.map((unit, unitIdx) => {
            return (
              <div key={unit.id}
                className="rounded-3xl shadow-xl p-6 border transition-all duration-300 hover:scale-[1.005]"
                style={{ background: cardBg, borderColor: cardBord, backdropFilter: 'blur(12px)' }}>

                {/* Unit Header */}
                <div className="flex items-center gap-4 mb-6 border-b pb-4" style={{ borderColor: headerBord }}>
                  <div className="text-5xl filter drop-shadow select-none">{unit.icon}</div>
                  <div>
                    <h2 className="text-2xl font-bold" style={{ color: textPri }}>{unit.unit}</h2>
                    <p className="text-sm font-semibold uppercase tracking-wider" style={{ color: textMuted }}>
                      Unidad {unitIdx + 1}
                    </p>
                  </div>
                </div>

                {/* Lessons Grid */}
                <div className="grid gap-4">
                  {unit.lessons.map((lesson, lessonIdx) => {
                    const done   = data.done.includes(lesson.id);
                    const perf   = data.perfect.includes(lesson.id);
                    const locked = lessonIdx > 0 && !data.done.includes(unit.lessons[lessonIdx - 1].id);

                    // Per-state styles
                    let rowBg, rowBord, iconBg, iconColor, arrowColor;

                    if (locked) {
                      rowBg    = isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc';
                      rowBord  = isDark ? 'rgba(255,255,255,0.06)' : '#e2e8f0';
                      iconBg   = isDark ? 'rgba(255,255,255,0.08)' : '#e2e8f0';
                      iconColor= isDark ? '#475569' : '#94a3b8';
                      arrowColor='transparent';
                    } else if (done) {
                      rowBg    = isDark ? 'rgba(16,185,129,0.1)'  : '#f0fdf4';
                      rowBord  = isDark ? 'rgba(16,185,129,0.3)'  : '#bbf7d0';
                      iconBg   = 'linear-gradient(135deg,#10b981,#059669)';
                      iconColor= 'white';
                      arrowColor= isDark ? '#34d399' : '#16a34a';
                    } else {
                      rowBg    = isDark ? 'rgba(59,130,246,0.08)' : '#eff6ff';
                      rowBord  = isDark ? 'rgba(59,130,246,0.25)' : '#bfdbfe';
                      iconBg   = 'linear-gradient(135deg,#3b82f6,#2563eb)';
                      iconColor= 'white';
                      arrowColor= isDark ? '#60a5fa' : '#3b82f6';
                    }

                    return (
                      <button
                        key={lesson.id}
                        disabled={locked}
                        onClick={() => onStartLesson(lesson.id)}
                        className={`w-full flex items-center justify-between p-5 rounded-2xl border-2 transition-all duration-200 text-left ${
                          locked ? 'opacity-50 cursor-not-allowed' : 'hover:scale-[1.01] hover:shadow-lg'
                        }`}
                        style={{ background: rowBg, borderColor: rowBord }}
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl shadow"
                            style={{
                              background: typeof iconBg === 'string' && iconBg.startsWith('linear') ? iconBg : iconBg,
                              color: iconColor
                            }}
                          >
                            <span>{locked ? '🔒' : done ? '✓' : '▶'}</span>
                          </div>
                          <div>
                            <h3 className="font-extrabold text-lg" style={{ color: textPri }}>{lesson.title}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-sm">⭐</span>
                              <span className="text-sm font-bold" style={{ color: textMuted }}>{lesson.xp} XP Puntuación</span>
                              {perf && (
                                <span className="ml-2 text-xs px-2 py-0.5 rounded-full font-bold shadow-sm"
                                  style={{ background: isDark ? 'rgba(251,191,36,0.15)' : '#fef3c7', color: isDark ? '#fbbf24' : '#92400e', border: `1px solid ${isDark ? 'rgba(251,191,36,0.3)' : '#fde68a'}` }}>
                                  ⭐ Perfecto
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {!locked && (
                          <span className="text-2xl font-bold transition-transform" style={{ color: arrowColor }}>→</span>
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
