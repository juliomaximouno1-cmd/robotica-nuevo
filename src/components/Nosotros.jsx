import React from 'react';
import { useTheme } from '../context/ThemeContext';

const MISION_ITEMS = [
  'Aprendizaje por descubrimiento',
  'Metodología lúdica y gamificada',
  'Contenido graduado por edad',
  'Seguimiento personalizado del alumno',
];

const VISION_CARDS = [
  { icon: '🌎', title: 'Alcance Regional', desc: 'Ser la referencia en educación robótica en América Latina para 2030.' },
  { icon: '🧠', title: 'Pensamiento Computacional', desc: 'Desarrollar habilidades de lógica y creatividad desde temprana edad.' },
  { icon: '🤝', title: 'Comunidad Unida', desc: 'Una red de estudiantes, maestros y padres comprometidos con la tecnología.' },
  { icon: '♾️', title: 'Sin Barreras', desc: 'Educación tecnológica de calidad sin importar el contexto del alumno.' },
];

const TIMELINE = [
  { year: '2022', icon: '💡', title: 'La Chispa Inicial', desc: 'Educadores notaron que los niños consumían tecnología sin crearla. Nació la idea de RoboKids.' },
  { year: '2023', icon: '🏗️', title: 'Construcción', desc: 'Se desarrollaron los primeros módulos con ayuda de maestros, padres y estudiantes piloto.' },
  { year: '2023', icon: '🚀', title: 'Primer Lanzamiento', desc: '50 estudiantes ingresaron. Niños sin experiencia empezaron a programar sus primeros robots.' },
  { year: '2024', icon: '🌱', title: 'Crecimiento', desc: 'Más lecciones, el sistema de logros y la gamificación que hace el aprendizaje irresistible.' },
  { year: '2025', icon: '🏆', title: '+500 Alumnos', desc: 'RoboKids se convirtió en referencia de educación tecnológica infantil.' },
  { year: 'Hoy', icon: '🌟', title: 'El Futuro', desc: 'Seguimos innovando con el mismo compromiso: que cada niño ame aprender.' },
];

const STATS = [
  { value: '500+', label: 'Alumnos Activos' },
  { value: '50+', label: 'Lecciones' },
  { value: '10+', label: 'Módulos' },
  { value: '98%', label: 'Satisfacción' },
];

export default function Nosotros() {
  const { isDark } = useTheme();

  // Colores según tema
  const bg       = isDark ? '#0f172a'    : '#f8fafc';
  const cardBg   = isDark ? 'rgba(255,255,255,0.06)' : '#ffffff';
  const cardBord = isDark ? 'rgba(255,255,255,0.1)'  : '#e2e8f0';
  const textPri  = isDark ? '#ffffff'    : '#0f172a';
  const textSec  = isDark ? '#94a3b8'    : '#475569';
  const textMuted= isDark ? '#64748b'    : '#94a3b8';

  return (
    <div className="animate-fade-in overflow-y-auto" style={{ color: textPri, minHeight: '100%' }}>

      {/* ── HERO ── */}
      <div className="relative py-16 px-8 text-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)' }}>
        {/* Stars */}
        {[...Array(16)].map((_, i) => (
          <div key={i} className="absolute rounded-full bg-white/30"
            style={{
              width: Math.random() * 4 + 2, height: Math.random() * 4 + 2,
              left: `${(i * 6.25) % 100}%`, top: `${(i * 13 + 10) % 80}%`,
              animation: `rk-twinkle ${2 + (i % 3)}s ${(i * 0.3) % 2}s ease-in-out infinite alternate`,
            }} />
        ))}
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-bold"
            style={{ background: 'rgba(59,130,246,0.2)', border: '1px solid rgba(59,130,246,0.4)', color: '#93c5fd' }}>
            💡 Conoce nuestra plataforma
          </div>
          <h1 className="text-5xl font-black text-white mb-4 leading-tight"
            style={{ textShadow: '0 0 40px rgba(139,92,246,0.5)' }}>
            Sobre <span style={{ background: 'linear-gradient(90deg,#60a5fa,#a78bfa)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>RoboKids</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto leading-relaxed">
            La plataforma educativa de robótica más divertida para niños de <strong className="text-blue-400">6 a 14 años</strong>.
          </p>
          {/* Stats row */}
          <div className="grid grid-cols-4 gap-6 mt-10 pt-10 border-t border-white/10">
            {STATS.map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-black text-white">{s.value}</div>
                <div className="text-xs font-semibold text-gray-400 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12" style={{ background: bg }}>

        {/* ── MISIÓN ── */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-10 rounded-full" style={{ background: 'linear-gradient(to bottom, #3b82f6, #8b5cf6)' }} />
            <div>
              <div className="text-xs font-black uppercase tracking-widest" style={{ color: '#60a5fa' }}>🎯 Misión</div>
              <h2 className="text-3xl font-black" style={{ color: textPri }}>Transformar el Aprendizaje</h2>
            </div>
          </div>
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-lg leading-relaxed mb-4" style={{ color: textSec }}>
                Nuestra misión es <strong style={{ color: textPri }}>democratizar la educación tecnológica</strong> para niños y jóvenes,
                brindando una plataforma interactiva, divertida y accesible que inspire a la próxima generación de ingenieros, programadores y creadores de robots.
              </p>
              <p className="text-lg leading-relaxed mb-6" style={{ color: textSec }}>
                Creemos que <strong style={{ color: '#60a5fa' }}>cada niño tiene el potencial</strong> de convertirse en un innovador.
                A través del juego y el aprendizaje activo, convertimos conceptos complejos en experiencias emocionantes.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {MISION_ITEMS.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm font-semibold" style={{ color: textSec }}>
                    <span className="text-blue-400 text-lg flex-shrink-0">✓</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl"
              style={{ border: `2px solid ${cardBord}` }}>
              <img src="/mision_illustration.png" alt="Misión" className="w-full h-56 object-cover"
                onError={e => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:224px;background:linear-gradient(135deg,#1d4ed8,#7c3aed);font-size:80px">🎯</div>';
                }} />
            </div>
          </div>
        </section>

        {/* ── VISIÓN ── */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-10 rounded-full" style={{ background: 'linear-gradient(to bottom, #8b5cf6, #ec4899)' }} />
            <div>
              <div className="text-xs font-black uppercase tracking-widest" style={{ color: '#a78bfa' }}>🔭 Visión</div>
              <h2 className="text-3xl font-black" style={{ color: textPri }}>Un Futuro sin Barreras Tecnológicas</h2>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VISION_CARDS.map((card, i) => (
              <div key={i} className="p-5 rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
                style={{ background: cardBg, border: `1px solid ${cardBord}` }}>
                <div className="text-3xl mb-3">{card.icon}</div>
                <h3 className="font-bold text-base mb-1" style={{ color: textPri }}>{card.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: textSec }}>{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── HISTORIA ── */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-10 rounded-full" style={{ background: 'linear-gradient(to bottom, #10b981, #3b82f6)' }} />
            <div>
              <div className="text-xs font-black uppercase tracking-widest" style={{ color: '#34d399' }}>📖 Historia</div>
              <h2 className="text-3xl font-black" style={{ color: textPri }}>¿Cómo Nació RoboKids?</h2>
            </div>
          </div>

          {/* Timeline */}
          <div className="relative pl-8">
            <div className="absolute left-3 top-0 bottom-0 w-0.5"
              style={{ background: 'linear-gradient(to bottom, #10b981, #3b82f6, #8b5cf6)' }} />
            <div className="space-y-6">
              {TIMELINE.map((item, i) => (
                <div key={i} className="relative flex gap-4 group">
                  {/* Dot */}
                  <div className="absolute -left-5 w-4 h-4 rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-1"
                    style={{ background: 'linear-gradient(135deg,#10b981,#3b82f6)', border: `2px solid ${bg}` }}>
                  </div>
                  {/* Card */}
                  <div className="flex-1 p-4 rounded-xl transition-all duration-200 group-hover:scale-[1.01]"
                    style={{ background: cardBg, border: `1px solid ${cardBord}` }}>
                    <div className="flex items-center gap-2 mb-1">
                      <span>{item.icon}</span>
                      <span className="text-xs font-black px-2 py-0.5 rounded-full"
                        style={{ background: isDark ? 'rgba(16,185,129,0.2)' : '#d1fae5', color: '#059669' }}>
                        {item.year}
                      </span>
                      <span className="font-bold text-sm" style={{ color: textPri }}>{item.title}</span>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: textSec }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Historia image */}
          <div className="mt-8 rounded-2xl overflow-hidden shadow-xl"
            style={{ border: `2px solid ${cardBord}` }}>
            <img src="/historia_illustration.png" alt="Historia de RoboKids" className="w-full h-48 object-cover"
              onError={e => {
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:192px;background:linear-gradient(135deg,#065f46,#1e40af);font-size:60px">🚀</div>';
              }} />
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="text-center py-10 rounded-3xl"
          style={{ background: isDark ? 'rgba(139,92,246,0.15)' : 'linear-gradient(135deg,#eff6ff,#faf5ff)', border: `1px solid ${isDark ? 'rgba(139,92,246,0.3)' : '#ddd6fe'}` }}>
          <div className="text-5xl mb-4" style={{ animation: 'rk-float 3s ease-in-out infinite' }}>🤖</div>
          <h3 className="text-2xl font-black mb-2" style={{ color: textPri }}>¡Somos RoboKids!</h3>
          <p className="text-sm mb-6 max-w-sm mx-auto" style={{ color: textSec }}>
            Comprometidos con hacer que cada niño ame aprender robótica y programación.
          </p>
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full text-sm font-bold"
            style={{ background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', color: 'white', boxShadow: '0 4px 20px rgba(139,92,246,0.4)' }}>
            🚀 Aprendiendo juntos desde 2022
          </div>
        </section>
      </div>

      <style>{`
        @keyframes rk-twinkle { from { opacity:0.2; } to { opacity:0.8; } }
        @keyframes rk-float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
      `}</style>
    </div>
  );
}
