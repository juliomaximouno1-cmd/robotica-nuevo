import React, { useState, useEffect } from 'react';

const FEATURES = [
  { icon: '🤖', title: 'Aprende Robótica', desc: 'Lecciones interactivas diseñadas para mentes curiosas de 6 a 14 años.' },
  { icon: '🎮', title: 'Aprendizaje Lúdico', desc: 'Juegos educativos, desafíos y simuladores que hacen la tecnología divertida.' },
  { icon: '🏆', title: 'Logros y Premios', desc: 'Gana XP, sube de nivel y desbloquea medallas por cada misión completada.' },
  { icon: '💻', title: 'Programación Visual', desc: 'Aprende a programar paso a paso con nuestro editor de bloques interactivo.' },
  { icon: '📊', title: 'Progreso en Tiempo Real', desc: 'Padres y maestros pueden ver el avance detallado de cada alumno.' },
  { icon: '🌐', title: 'Acceso desde Cualquier Lugar', desc: 'Aprende en casa, en la escuela o donde tú estés con tu dispositivo.' },
];

const STATS = [
  { value: '500+', label: 'Alumnos Activos' },
  { value: '50+', label: 'Lecciones Disponibles' },
  { value: '10+', label: 'Módulos Educativos' },
  { value: '98%', label: 'Satisfacción' },
];

export default function LandingPage({ onEnter }) {
  const [activeSection, setActiveSection] = useState('hero');
  const [stars, setStars] = useState([]);

  // Generate random stars
  useEffect(() => {
    const generated = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 8 + 4,
      delay: Math.random() * 3,
      duration: Math.random() * 2 + 2,
    }));
    setStars(generated);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Inicio' },
    { id: 'mision', label: 'Misión' },
    { id: 'vision', label: 'Visión' },
    { id: 'historia', label: 'Historia' },
    { id: 'caracteristicas', label: 'Características' },
  ];

  const scrollTo = (id) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="rk-landing min-h-screen font-sans overflow-x-hidden">
      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3"
        style={{ background: 'rgba(15,23,42,0.85)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="flex items-center gap-3">
          <span className="text-3xl">🤖</span>
          <span className="text-white font-black text-xl tracking-wide">RoboKids</span>
        </div>
        <div className="hidden md:flex items-center gap-1">
          {navItems.map(item => (
            <button key={item.id} onClick={() => scrollTo(item.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeSection === item.id
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}>
              {item.label}
            </button>
          ))}
        </div>
        <button onClick={onEnter}
          className="px-5 py-2.5 rounded-full font-bold text-sm text-white transition-all duration-200 hover:scale-105 active:scale-95"
          style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', boxShadow: '0 4px 20px rgba(59,130,246,0.4)' }}>
          🚀 Acceder
        </button>
      </nav>

      {/* ── HERO ── */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
        style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)' }}>

        {/* Animated stars background */}
        {stars.map(star => (
          <div key={star.id} className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`, top: `${star.y}%`,
              width: star.size, height: star.size,
              opacity: 0.6,
              animation: `rk-twinkle ${star.duration}s ${star.delay}s ease-in-out infinite alternate`,
            }} />
        ))}

        {/* Circuit grid overlay */}
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle, #60a5fa 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-bold"
              style={{ background: 'rgba(59,130,246,0.2)', border: '1px solid rgba(59,130,246,0.4)', color: '#93c5fd' }}>
              ✨ Plataforma Educativa de Robótica
            </div>
            <h1 className="text-6xl lg:text-7xl font-black text-white leading-tight mb-6"
              style={{ textShadow: '0 0 40px rgba(139,92,246,0.5)' }}>
              ¡Aprende<br />
              <span style={{ background: 'linear-gradient(90deg, #60a5fa, #a78bfa, #f472b6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Robótica
              </span><br />
              Jugando! 🤖
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto">
              La plataforma más divertida e interactiva para que niños de <strong className="text-blue-400">6 a 14 años</strong> descubran el fascinante mundo de la robótica y la programación.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={onEnter}
                className="px-8 py-4 rounded-2xl text-white font-black text-lg transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-2xl"
                style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', boxShadow: '0 8px 32px rgba(59,130,246,0.4)' }}>
                🚀 ¡Comenzar Aventura!
              </button>
              <button onClick={() => scrollTo('historia')}
                className="px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105"
                style={{ background: 'rgba(255,255,255,0.08)', border: '2px solid rgba(255,255,255,0.2)', color: 'white' }}>
                📖 Nuestra Historia
              </button>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="absolute bottom-0 left-0 right-0 py-6"
          style={{ background: 'rgba(255,255,255,0.04)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-6">
            {STATS.map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-black text-white">{s.value}</div>
                <div className="text-sm text-gray-400 font-semibold">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MISIÓN ── */}
      <section id="mision" className="py-24 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1e3a5f 0%, #0f2e4a 100%)' }}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #3b82f6 0%, transparent 50%)', }} />
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-bold"
              style={{ background: 'rgba(59,130,246,0.2)', border: '1px solid rgba(59,130,246,0.4)', color: '#93c5fd' }}>
              🎯 Nuestra Misión
            </div>
            <h2 className="text-5xl font-black text-white mb-6 leading-tight">
              Transformar el<br />
              <span style={{ color: '#60a5fa' }}>Aprendizaje</span><br />
              con Tecnología
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Nuestra misión es <strong className="text-white">democratizar la educación tecnológica</strong> para niños y jóvenes, brindando una plataforma interactiva, divertida y accesible que inspire a la próxima generación de ingenieros, programadores y creadores de robots.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Creemos que <strong className="text-blue-300">cada niño tiene el potencial</strong> de convertirse en un innovador. A través del juego, la práctica y el aprendizaje activo, convertimos conceptos complejos de robótica en experiencias emocionantes y comprensibles.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {['Aprendizaje por descubrimiento', 'Metodología lúdica', 'Contenido graduado por edad', 'Seguimiento personalizado'].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-gray-300 text-sm font-semibold">
                  <span className="text-blue-400 text-lg">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl w-full max-w-lg"
              style={{ border: '2px solid rgba(59,130,246,0.3)' }}>
              <img src="/mision_illustration.png" alt="Misión RoboKids" className="w-full h-80 object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.style.background = 'linear-gradient(135deg, #1d4ed8, #7c3aed)';
                  e.target.parentElement.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:320px;font-size:100px;">🎯</div>';
                }} />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(15,46,74,0.8) 0%, transparent 60%)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── VISIÓN ── */}
      <section id="vision" className="py-24 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #2d1b69 0%, #1a0f3d 100%)' }}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, #8b5cf6 0%, transparent 50%)' }} />
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          {/* Vision cards */}
          <div className="grid gap-6">
            {[
              { icon: '🌎', title: 'Alcance Global', desc: 'Ser la plataforma de robótica educativa más utilizada en América Latina para el año 2030.' },
              { icon: '🧠', title: 'Pensamiento Computacional', desc: 'Que cada niño desarrolle habilidades de lógica, creatividad y resolución de problemas desde temprana edad.' },
              { icon: '🤝', title: 'Comunidad Unida', desc: 'Construir una red de estudiantes, maestros y padres comprometidos con el futuro tecnológico.' },
              { icon: '♾️', title: 'Educación Sin Límites', desc: 'Que ningún niño quede sin acceso a educación tecnológica de calidad, independientemente de su contexto.' },
            ].map((item, i) => (
              <div key={i} className="flex gap-5 p-5 rounded-2xl transition-all duration-300 hover:scale-[1.02]"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="text-4xl flex-shrink-0">{item.icon}</div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-bold"
              style={{ background: 'rgba(139,92,246,0.2)', border: '1px solid rgba(139,92,246,0.4)', color: '#c4b5fd' }}>
              🔭 Nuestra Visión
            </div>
            <h2 className="text-5xl font-black text-white mb-6 leading-tight">
              Un Futuro donde<br />
              <span style={{ color: '#a78bfa' }}>Todos los Niños</span><br />
              Crean Tecnología
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Visualizamos un mundo donde la brecha tecnológica se cierra desde la infancia. Donde programar un robot sea tan natural como leer o escribir, y donde cada estudiante tenga las herramientas para <strong className="text-white">ser creador, no solo consumidor</strong> de tecnología.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              RoboKids será el puente entre la educación tradicional y el futuro digital, formando líderes tecnológicos comprometidos con el bienestar de su comunidad y del planeta.
            </p>
          </div>
        </div>
      </section>

      {/* ── HISTORIA ── */}
      <section id="historia" className="py-24 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0f2e1e 0%, #1a3a2e 50%, #0f2e1e 100%)' }}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #10b981 0%, transparent 60%)' }} />
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-bold"
              style={{ background: 'rgba(16,185,129,0.2)', border: '1px solid rgba(16,185,129,0.4)', color: '#6ee7b7' }}>
              📖 Nuestra Historia
            </div>
            <h2 className="text-5xl font-black text-white mb-4 leading-tight">
              ¿Cómo Nació <span style={{ color: '#34d399' }}>RoboKids</span>?
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
              Una historia de pasión, creatividad y el deseo de transformar la educación de los niños a través de la tecnología.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2"
              style={{ background: 'linear-gradient(to bottom, #10b981, #3b82f6, #8b5cf6)' }} />

            {[
              {
                year: '2022', side: 'left', icon: '💡',
                title: 'La Chispa Inicial',
                desc: 'Todo comenzó con un grupo de educadores y entusiastas de la tecnología que notaron algo preocupante: los niños consumían tecnología pero no sabían crearla. Nació la idea de una plataforma que cambiara eso.',
              },
              {
                year: '2023', side: 'right', icon: '🏗️',
                title: 'Construcción del Sueño',
                desc: 'Con mucho esfuerzo y dedicación, se desarrollaron los primeros módulos educativos. Maestros locales, padres comprometidos y estudiantes piloto ayudaron a dar forma a la plataforma con sus valiosas opiniones.',
              },
              {
                year: '2023', side: 'left', icon: '🚀',
                title: 'Primer Lanzamiento',
                desc: 'RoboKids abrió sus puertas a los primeros 50 estudiantes. La respuesta fue inmediata y emocionante: niños que nunca habían tocado un robot estaban programando sus primeras secuencias de movimiento.',
              },
              {
                year: '2024', side: 'right', icon: '🌱',
                title: 'Crecimiento Comunitario',
                desc: 'La plataforma creció gracias al boca a boca de familias que veían el impacto real. Se añadieron más lecciones, el sistema de logros, y la gamificación que hace el aprendizaje irresistible.',
              },
              {
                year: '2025', side: 'left', icon: '🏆',
                title: 'Reconocimiento y Expansión',
                desc: 'Con más de 500 alumnos activos, RoboKids se posicionó como una referencia en educación tecnológica infantil. Hoy seguimos creciendo con el mismo compromiso del primer día: que cada niño ame aprender.',
              },
              {
                year: 'Hoy', side: 'right', icon: '🌟',
                title: 'El Futuro es Ahora',
                desc: 'Seguimos innovando, añadiendo nuevos contenidos, mejorando la experiencia de usuario y expandiendo nuestra misión. El viaje apenas comienza y tú eres parte de él.',
              },
            ].map((item, i) => (
              <div key={i} className={`relative flex items-center mb-12 ${item.side === 'right' ? 'flex-row-reverse' : ''}`}>
                {/* Content */}
                <div className={`w-5/12 ${item.side === 'right' ? 'pl-8 text-left' : 'pr-8 text-right'}`}>
                  <div className="p-5 rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
                    style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <div className={`flex items-center gap-2 mb-2 ${item.side === 'right' ? '' : 'justify-end'}`}>
                      <span className="text-2xl">{item.icon}</span>
                      <span className="text-green-400 font-black text-sm px-2 py-0.5 rounded-full"
                        style={{ background: 'rgba(16,185,129,0.2)' }}>{item.year}</span>
                    </div>
                    <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center z-10 shadow-lg"
                  style={{ background: 'linear-gradient(135deg, #10b981, #3b82f6)', border: '3px solid #0f2e1e' }}>
                  <span className="text-sm">{item.icon}</span>
                </div>

                {/* Spacer */}
                <div className="w-5/12" />
              </div>
            ))}
          </div>

          {/* History image */}
          <div className="mt-12 rounded-3xl overflow-hidden shadow-2xl"
            style={{ border: '2px solid rgba(16,185,129,0.3)' }}>
            <img src="/historia_illustration.png" alt="Historia de RoboKids" className="w-full h-64 object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:256px;background:linear-gradient(135deg,#065f46,#1e40af);font-size:80px;">🚀</div>';
              }} />
          </div>
        </div>
      </section>

      {/* ── CARACTERÍSTICAS ── */}
      <section id="caracteristicas" className="py-24 relative"
        style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-bold"
              style={{ background: 'rgba(245,158,11,0.2)', border: '1px solid rgba(245,158,11,0.4)', color: '#fcd34d' }}>
              ⚡ Características
            </div>
            <h2 className="text-5xl font-black text-white mb-4">
              Todo lo que Necesitas para<br />
              <span style={{ color: '#fbbf24' }}>Aprender y Divertirte</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              RoboKids combina pedagogía moderna con gamificación para crear una experiencia de aprendizaje única e irresistible.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat, i) => (
              <div key={i} className="p-6 rounded-2xl group transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl cursor-default"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(59,130,246,0.5)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'}>
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{feat.icon}</div>
                <h3 className="text-white font-bold text-xl mb-2">{feat.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="py-24 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #1e1b4b 100%)' }}>
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(139,92,246,0.3) 0%, transparent 70%)' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="text-8xl mb-6" style={{ animation: 'rk-float 3s ease-in-out infinite' }}>🤖</div>
          <h2 className="text-5xl font-black text-white mb-4 leading-tight">
            ¿Listo para la<br />
            <span style={{ color: '#c4b5fd' }}>Gran Aventura?</span>
          </h2>
          <p className="text-gray-300 text-xl mb-10 max-w-xl mx-auto leading-relaxed">
            Únete a más de <strong className="text-white">500 niños</strong> que ya están aprendiendo a crear el futuro con robótica y programación.
          </p>
          <button onClick={onEnter}
            className="px-12 py-5 rounded-2xl text-white font-black text-xl transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-2xl"
            style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899)', boxShadow: '0 8px 40px rgba(139,92,246,0.5)' }}>
            🚀 ¡Comenzar Gratis Ahora!
          </button>
          <p className="text-gray-500 text-sm mt-4">Sin costo • Sin tarjeta de crédito • Acceso inmediato</p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-8 text-center"
        style={{ background: '#0a0f1e', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-2xl">🤖</span>
          <span className="text-white font-bold">RoboKids</span>
        </div>
        <p className="text-gray-600 text-sm">© 2025 RoboKids — Plataforma Educativa de Robótica para Niños</p>
        <p className="text-gray-700 text-xs mt-1">Hecho con ❤️ para la próxima generación de innovadores</p>
      </footer>

      <style>{`
        @keyframes rk-twinkle {
          from { opacity: 0.2; transform: scale(0.8); }
          to   { opacity: 0.9; transform: scale(1.2); }
        }
        @keyframes rk-float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-12px); }
        }
      `}</style>
    </div>
  );
}
