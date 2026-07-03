import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

const QUICK_LINKS = [
  { id: 'modulos-educativos', icon: '📚', title: 'Lecciones',  desc: 'Aprende robótica interactiva',  grad: 'linear-gradient(135deg,#3b82f6,#06b6d4)' },
  { id: 'lecciones',          icon: '🎮', title: 'Practicar',  desc: 'Juegos y actividades',           grad: 'linear-gradient(135deg,#8b5cf6,#ec4899)' },
  { id: 'progreso',           icon: '📈', title: 'Progreso',   desc: 'Ver mis estadísticas',           grad: 'linear-gradient(135deg,#10b981,#3b82f6)' },
  { id: 'logros',             icon: '🏅', title: 'Logros',     desc: 'Tus premios y medallas',         grad: 'linear-gradient(135deg,#f59e0b,#ef4444)' },
];

const MOTIVATIONAL = [
  '¡Hoy es un gran día para aprender! 🚀',
  '¡Los robots del futuro te necesitan! 🤖',
  '¡Cada lección te hace más inteligente! 🧠',
  '¡Eres un genio de la robótica! ⚡',
  '¡Sigue así, pequeño ingeniero! 🔧',
];

export default function Dashboard({ data, lessons, onNav }) {
  const { isDark } = useTheme();
  const [robotY, setRobotY]   = useState(0);
  const [motivMsg]            = useState(() => MOTIVATIONAL[Math.floor(Math.random() * MOTIVATIONAL.length)]);

  // Theme helpers
  const cardBg    = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.9)';
  const cardBord  = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.8)';
  const textPri   = isDark ? '#ffffff'   : '#0f172a';
  const textSec   = isDark ? '#cbd5e1'   : '#334155';
  const textMuted = isDark ? '#64748b'   : '#94a3b8';

  const totalLessons     = lessons.reduce((s, u) => s + u.lessons.length, 0);
  const completedLessons = data.done.length;
  const progressPercent  = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  // Floating mascot animation
  useEffect(() => {
    let t = 0;
    const interval = setInterval(() => {
      t += 0.04;
      setRobotY(Math.sin(t) * 8);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const statCards = [
    { id: 'xp',        value: data.xp,              label: 'XP Total',       icon: '⭐', grad: 'linear-gradient(135deg,#7c3aed,#a855f7)', glow: 'rgba(124,58,237,0.4)' },
    { id: 'level',     value: `Nv.${data.level}`,   label: 'Nivel',          icon: '🏆', grad: 'linear-gradient(135deg,#1d4ed8,#3b82f6)', glow: 'rgba(59,130,246,0.4)' },
    { id: 'streak',    value: data.streak,           label: 'Días Seguidos',  icon: '🔥', grad: 'linear-gradient(135deg,#c2410c,#f97316)', glow: 'rgba(249,115,22,0.4)' },
    { id: 'completed', value: completedLessons,      label: 'Completadas',    icon: '✅', grad: 'linear-gradient(135deg,#065f46,#10b981)', glow: 'rgba(16,185,129,0.4)' },
  ];

  return (
    <div className="p-6 lg:p-8 animate-fade-in" style={{ color: textPri }}>
      <div className="max-w-5xl mx-auto">

        {/* ── Header ── */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-4xl lg:text-5xl font-black mb-2 drop-shadow-sm">
              ¡Hola, <span style={{ color: '#fbbf24' }}>{data.name}</span>! 👋
            </h1>
            <p className="text-lg font-semibold" style={{ color: textSec }}>{motivMsg}</p>
          </div>
          {/* Floating mascot */}
          <div className="hidden lg:block"
            style={{ transform: `translateY(${robotY}px)`, transition: 'transform 0.1s ease-out' }}>
            <img src="/robobot_mascot.png" alt="RoboBot" className="w-20 h-20 object-contain drop-shadow-xl"
              onError={e => { e.target.style.display='none'; e.target.nextSibling.style.display='block'; }} />
            <span style={{ display:'none', fontSize:'56px' }}>🤖</span>
          </div>
        </div>

        {/* ── Stats Grid ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {statCards.map(card => (
            <div key={card.id} className="rounded-2xl p-5 text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              style={{ background: card.grad, boxShadow: `0 6px 20px ${card.glow}` }}>
              <div className="text-3xl mb-2">{card.icon}</div>
              <div className="text-3xl font-black">{card.value}</div>
              <div className="text-xs font-bold opacity-90 mt-1">{card.label}</div>
            </div>
          ))}
        </div>

        {/* ── Progress Bar ── */}
        <div className="rounded-2xl p-5 mb-6 transition-all duration-300"
          style={{ background: cardBg, border: `1px solid ${cardBord}`, backdropFilter: 'blur(12px)' }}>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-xl font-black" style={{ color: textPri }}>🎯 Progreso General</h2>
            <span className="text-sm font-black px-3 py-1 rounded-full"
              style={{ background: isDark ? 'rgba(59,130,246,0.2)' : '#dbeafe', color: '#3b82f6' }}>
              {Math.min(progressPercent, 100)}%
            </span>
          </div>
          <div className="h-5 rounded-full overflow-hidden"
            style={{ background: isDark ? 'rgba(0,0,0,0.4)' : '#e2e8f0' }}>
            <div className="h-full rounded-full relative overflow-hidden transition-all duration-700"
              style={{
                width: `${Math.max(Math.min(progressPercent, 100), 3)}%`,
                background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #ec4899)',
                boxShadow: '0 0 10px rgba(139,92,246,0.5)'
              }}>
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent)', animation: 'rk-shimmer 2s linear infinite' }} />
            </div>
          </div>
          <p className="text-sm font-semibold mt-2" style={{ color: textMuted }}>
            {completedLessons} de {totalLessons} lecciones completadas
          </p>
        </div>

        {/* ── Hero banner image ── */}
        <div className="rounded-2xl overflow-hidden mb-6 relative" style={{ height: '180px' }}>
          <img src="/hero_banner.png" alt="Aprende Robótica" className="w-full h-full object-cover"
            onError={e => {
              e.target.style.display = 'none';
              e.target.parentElement.style.background = 'linear-gradient(135deg,#1e3a5f,#2d1b69)';
            }} />
          <div className="absolute inset-0 flex items-center px-8"
            style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.65) 0%, transparent 70%)' }}>
            <div>
              <h3 className="text-xl font-black text-white mb-1">¡Continúa Aprendiendo! 🚀</h3>
              <p className="text-white/80 text-sm font-semibold">Robótica, Programación y mucho más te espera</p>
            </div>
          </div>
        </div>

        {/* ── Quick Links ── */}
        <h2 className="text-lg font-black mb-4" style={{ color: textPri }}>🎮 ¿Qué quieres hacer hoy?</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {QUICK_LINKS.map(link => (
            <button key={link.id} onClick={() => onNav(link.id)}
              className="text-white rounded-2xl p-5 text-left transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95"
              style={{ background: link.grad }}>
              <div className="text-3xl mb-3">{link.icon}</div>
              <div className="text-base font-black mb-0.5">{link.title}</div>
              <div className="text-xs font-semibold opacity-80">{link.desc}</div>
              <div className="mt-3 text-xs font-black opacity-80">Ir ahora →</div>
            </button>
          ))}
        </div>

      </div>

      <style>{`
        @keyframes rk-shimmer {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
      `}</style>
    </div>
  );
}
