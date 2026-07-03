import React from 'react';
import { useTheme } from '../context/ThemeContext';

const MENU_ITEMS = [
  { id: 'inicio',   icon: '🏠', label: 'Inicio' },
  { id: 'nosotros', icon: '💡', label: 'Nosotros' },
  {
    id: 'lecciones',
    icon: '📚',
    label: 'Lecciones',
    isDropdown: true,
    subitems: [
      { id: 'historia',     icon: '📜', label: 'Historia' },
      { id: 'leyes',        icon: '⚖️', label: 'Leyes de Asimov' },
      { id: 'queEsRobot',   icon: '🤖', label: '¿Qué es un Robot?' },
      { id: 'partesRobot',  icon: '🔧', label: 'Partes del Robot' },
      { id: 'programacion', icon: '💻', label: 'Programación' },
    ],
  },
  { id: 'progreso', icon: '📈', label: 'Progreso' },
  { id: 'logros',   icon: '🏆', label: 'Logros' },
  { id: 'admin',    icon: '⚙️', label: 'Admin', adminOnly: true },
];

export default function Sidebar({ data, module, leccionesOpen, onToggleLecciones, onNav, onLogout, onShowAvatarModal }) {
  const { isDark, toggleTheme } = useTheme();

  const renderAvatar = () => {
    if (data.avatar) {
      if (data.avatar.length <= 4) {
        return (
          <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl border-2"
            style={{ background: 'rgba(255,255,255,0.15)', borderColor: 'rgba(255,255,255,0.4)' }}>
            {data.avatar}
          </div>
        );
      }
      return (
        <img src={data.avatar} alt="avatar" className="w-12 h-12 rounded-full object-cover border-2"
          style={{ borderColor: 'rgba(255,255,255,0.5)' }} />
      );
    }
    return (
      <div className="w-12 h-12 rounded-full flex items-center justify-center text-white text-xl font-black shadow-inner border-2"
        style={{ background: 'rgba(255,255,255,0.2)', borderColor: 'rgba(255,255,255,0.4)' }}>
        {data.name ? data.name[0].toUpperCase() : '👤'}
      </div>
    );
  };

  const isSubActive  = (subId)  => module === subId;
  const isItemActive = (itemId) => module === itemId;

  return (
    <div className="w-64 flex flex-col h-full select-none z-10"
      style={{ background: 'linear-gradient(180deg, #0f172a 0%, #1e1b4b 100%)', borderRight: '1px solid rgba(255,255,255,0.08)' }}>

      {/* ── Logo Header ── */}
      <div className="p-5 flex items-center gap-3"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="text-4xl" style={{ animation: 'rk-pulse 2s ease-in-out infinite' }}>🤖</div>
        <div>
          <h1 className="text-xl font-black text-white tracking-wide">RoboKids</h1>
          <p className="text-xs font-semibold" style={{ color: '#60a5fa' }}>Plataforma Educativa</p>
        </div>
      </div>

      {/* ── User Info ── */}
      <div className="p-4 flex items-center gap-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <button onClick={onShowAvatarModal} title="Cambiar avatar"
          className="p-0 bg-transparent border-0 cursor-pointer hover:scale-110 transition-transform focus:outline-none">
          {renderAvatar()}
        </button>
        <div className="flex-1 min-w-0">
          <p className="font-black text-sm text-white truncate">{data.name || 'Explorador'}</p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="text-xs font-bold px-2 py-0.5 rounded-full"
              style={{ background: 'rgba(59,130,246,0.3)', color: '#93c5fd', border: '1px solid rgba(59,130,246,0.4)' }}>
              Nivel {data.level}
            </span>
            <span className="text-xs font-bold" style={{ color: '#fbbf24' }}>⭐ {data.xp} XP</span>
          </div>
        </div>
        <button onClick={() => onNav('perfil')}
          className="text-xs font-black px-2 py-1 rounded-lg transition-all hover:scale-105"
          style={{ background: 'rgba(59,130,246,0.2)', color: '#93c5fd', border: '1px solid rgba(59,130,246,0.3)' }}>
          Ver
        </button>
      </div>

      {/* ── XP Progress mini bar ── */}
      <div className="px-4 py-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="flex justify-between text-xs font-semibold mb-1" style={{ color: 'rgba(255,255,255,0.4)' }}>
          <span>Próximo nivel</span>
          <span style={{ color: '#fbbf24' }}>{data.xp % 50}/{50} XP</span>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
          <div className="h-full rounded-full transition-all duration-500"
            style={{ width: `${((data.xp % 50) / 50) * 100}%`, background: 'linear-gradient(90deg, #3b82f6, #fbbf24)' }} />
        </div>
      </div>

      {/* ── Navigation ── */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1 scrollbar-thin">
        {MENU_ITEMS.filter(item => !item.adminOnly || data.isAdmin).map(item => {
          if (item.isDropdown) {
            const anyActive = item.subitems.some(s => isSubActive(s.id));
            return (
              <div key={item.id}>
                <button onClick={onToggleLecciones}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 font-bold text-sm ${
                    anyActive
                      ? 'text-white'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                  style={anyActive ? { background: 'rgba(59,130,246,0.2)', border: '1px solid rgba(59,130,246,0.4)' } : {}}>
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{item.icon}</span>
                    <span>{item.label}</span>
                  </div>
                  <span className={`text-xs transition-transform duration-200 ${leccionesOpen ? 'rotate-180' : ''}`}>▼</span>
                </button>

                {leccionesOpen && (
                  <div className="ml-4 mt-1 pl-2 space-y-0.5 animate-fade-in" style={{ borderLeft: '2px solid rgba(59,130,246,0.3)' }}>
                    {item.subitems.map(sub => {
                      const active = isSubActive(sub.id);
                      return (
                        <button key={sub.id} onClick={() => onNav(sub.id)}
                          className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition-all duration-150 ${
                            active ? 'text-white' : 'text-gray-500 hover:text-gray-200 hover:bg-white/5'
                          }`}
                          style={active ? { background: 'rgba(59,130,246,0.25)', color: '#93c5fd' } : {}}>
                          <span>{sub.icon}</span>
                          <span>{sub.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          // ── Admin item special styling ──────────────────────────────────
          if (item.adminOnly) {
            const active = isItemActive(item.id);
            return (
              <div key={item.id} className="pt-2 mt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <button onClick={() => onNav(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-bold text-sm ${
                    active ? 'text-white' : 'text-amber-400 hover:text-white hover:bg-amber-500/10'
                  }`}
                  style={active
                    ? { background: 'rgba(245,158,11,0.25)', border: '1px solid rgba(245,158,11,0.5)' }
                    : { border: '1px solid rgba(245,158,11,0.2)' }
                  }>
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.label}</span>
                  <span className="ml-auto text-[9px] font-black px-1.5 py-0.5 rounded-full"
                    style={{ background: 'rgba(245,158,11,0.25)', color: '#fbbf24' }}>
                    ADMIN
                  </span>
                </button>
              </div>
            );
          }

          const active = isItemActive(item.id);
          return (
            <button key={item.id} onClick={() => onNav(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-bold text-sm ${
                active ? 'text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
              style={active ? { background: 'rgba(59,130,246,0.2)', border: '1px solid rgba(59,130,246,0.4)' } : {}}>
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
              {active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-400" />}
            </button>
          );
        })}
      </nav>

      {/* ── Theme Toggle + Logout ── */}
      <div className="p-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>

        {/* Dark / Light toggle */}
        <button onClick={toggleTheme}
          className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl mb-2 transition-all duration-200 font-bold text-sm"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.75)' }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}>
          <div className="flex items-center gap-2">
            <span className="text-lg">{isDark ? '☀️' : '🌙'}</span>
            <span>{isDark ? 'Modo Claro' : 'Modo Oscuro'}</span>
          </div>
          {/* Toggle pill */}
          <div className="relative w-10 h-5 rounded-full transition-colors duration-300 flex-shrink-0"
            style={{ background: isDark ? '#7c3aed' : '#f59e0b' }}>
            <div className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-md transition-all duration-300"
              style={{ left: isDark ? '22px' : '2px' }} />
          </div>
        </button>

        {/* Logout */}
        <button onClick={onLogout}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-bold text-sm"
          style={{ color: '#f87171', border: '1px solid rgba(248,113,113,0.2)' }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
          <span>🚪</span>
          <span>Cerrar Sesión</span>
        </button>
      </div>

      <style>{`
        @keyframes rk-pulse {
          0%, 100% { transform: scale(1); }
          50%       { transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
}
