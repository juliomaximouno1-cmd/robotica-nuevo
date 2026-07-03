import React, { useState } from 'react';

export default function Login({ onLogin, onRegister, onBack }) {
  const [authView, setAuthView] = useState('login'); // 'login' | 'register' | 'recovery'
  const [loading, setLoading]   = useState(false);

  // Login form state
  const [loginName, setLoginName]       = useState('');
  const [loginEmail, setLoginEmail]     = useState('');
  const [loginAdminKey, setLoginAdminKey] = useState('');
  const [showAdminKey, setShowAdminKey] = useState(false); // toggle admin key field

  // Register form state
  const [regChildName, setRegChildName]       = useState('');
  const [regChildAge, setRegChildAge]         = useState('8');
  const [regChildGrade, setRegChildGrade]     = useState('');
  const [regParentName, setRegParentName]     = useState('');
  const [regParentWhatsapp, setRegParentWhatsapp] = useState('');
  const [regEmail, setRegEmail]               = useState('');
  const [regMedical, setRegMedical]           = useState('');
  const [regPhotosConsent, setRegPhotosConsent] = useState(false);

  // Recovery form state
  const [recEmail, setRecEmail] = useState('');

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!loginName.trim() || !loginEmail.trim()) return;
    setLoading(true);
    await onLogin(loginName.trim(), loginEmail.trim(), loginAdminKey.trim());
    setLoading(false);
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (!regChildName.trim() || !regParentName.trim() || !regEmail.trim()) {
      alert('Completa los campos requeridos');
      return;
    }
    setLoading(true);
    const userData = {
      name:           regChildName.trim(),
      email:          regEmail.trim(),
      xp: 0, level: 1, streak: 0, done: [], ach: [], perfect: [],
      childName:      regChildName.trim(),
      childAge:       parseInt(regChildAge),
      childGrade:     regChildGrade.trim(),
      parentName:     regParentName.trim(),
      parentWhatsapp: regParentWhatsapp.trim(),
      photosConsent:  regPhotosConsent,
      lastVisit:      new Date().toISOString()
    };
    await onRegister(userData);
    setLoading(false);
  };

  const handleRecoverySubmit = (e) => {
    e.preventDefault();
    if (!recEmail.trim()) return alert('Introduce tu correo');
    alert('Si existe una cuenta con ' + recEmail + ', recibirás un enlace de recuperación.');
    setAuthView('login');
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 overflow-y-auto"
      style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)' }}>

      {/* Background dots */}
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'radial-gradient(circle, #60a5fa 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      <div className="relative z-10 w-full max-w-md">
        {/* Back button */}
        {onBack && (
          <button onClick={onBack}
            className="flex items-center gap-2 text-gray-400 hover:text-white mb-4 transition-colors font-semibold text-sm">
            ← Volver al inicio
          </button>
        )}

        <div className="rounded-3xl p-8 max-h-[90vh] overflow-y-auto"
          style={{ background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.15)' }}>

          {/* Logo */}
          <div className="text-center mb-6">
            <div className="text-6xl mb-3" style={{ animation: 'rk-float 3s ease-in-out infinite' }}>🤖</div>
            <h1 className="text-3xl font-black text-white mb-1">RoboKids</h1>
            <p className="text-gray-400 text-sm font-medium">Plataforma Educativa de Robótica</p>
          </div>

          {/* Tab pills */}
          {authView !== 'recovery' && (
            <div className="flex gap-2 mb-6 p-1 rounded-2xl" style={{ background: 'rgba(0,0,0,0.3)' }}>
              <button onClick={() => setAuthView('login')}
                className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 ${authView === 'login' ? 'bg-blue-500 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}>
                Iniciar Sesión
              </button>
              <button onClick={() => setAuthView('register')}
                className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 ${authView === 'register' ? 'bg-purple-500 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}>
                Registrarse
              </button>
            </div>
          )}

          {/* ── LOGIN ── */}
          {authView === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">👤 Nombre del Alumno</label>
                <input type="text" required value={loginName} onChange={e => setLoginName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl font-semibold text-white placeholder-gray-500 outline-none transition-all focus:ring-2 focus:ring-blue-500"
                  style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}
                  placeholder="Tu nombre aquí" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">📧 Correo Electrónico</label>
                <input type="email" required value={loginEmail} onChange={e => setLoginEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl font-semibold text-white placeholder-gray-500 outline-none transition-all focus:ring-2 focus:ring-blue-500"
                  style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}
                  placeholder="ejemplo@correo.com" />
              </div>

              {/* ── Campo de clave admin (oculto por defecto) ── */}
              {showAdminKey ? (
                <div className="animate-fade-in">
                  <label className="block text-sm font-bold text-amber-400 mb-2">🔑 Clave de Administrador</label>
                  <input
                    type="password"
                    value={loginAdminKey}
                    onChange={e => setLoginAdminKey(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl font-semibold text-white placeholder-gray-500 outline-none transition-all focus:ring-2 focus:ring-amber-500"
                    style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.35)' }}
                    placeholder="Clave secreta de acceso"
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowAdminKey(true)}
                  className="w-full text-center text-gray-600 hover:text-amber-400 transition text-xs font-semibold py-1"
                >
                  ⚙️ ¿Eres administrador?
                </button>
              )}

              <button type="submit" disabled={loading}
                className="w-full py-4 rounded-xl font-black text-lg text-white transition-all duration-200 hover:scale-[1.02] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', boxShadow: '0 8px 24px rgba(59,130,246,0.4)' }}>
                {loading ? '⏳ Cargando...' : '🚀 ¡Entrar a la Aventura!'}
              </button>
              <button type="button" onClick={() => setAuthView('recovery')}
                className="w-full text-center text-gray-500 hover:text-gray-300 transition text-xs font-semibold py-2">
                ¿Olvidaste tus datos de acceso?
              </button>
            </form>
          )}

          {/* ── REGISTER ── */}
          {authView === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="text-xs font-black text-purple-400 uppercase tracking-widest mb-1">👦 Datos del Pequeño Ingeniero</div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1">Nombre Completo del Niño(a)*</label>
                <input type="text" required value={regChildName} onChange={e => setRegChildName(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl text-white font-semibold placeholder-gray-500 outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                  style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
                  placeholder="Ej. María García" />
              </div>

              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="block text-xs font-bold text-gray-300 mb-1">Edad</label>
                  <select value={regChildAge} onChange={e => setRegChildAge(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl text-white font-semibold outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                    style={{ background: 'rgba(30,27,75,0.9)', border: '1px solid rgba(255,255,255,0.12)' }}>
                    {['6','7','8','9','10','11','12','13','14'].map(age => (
                      <option key={age} value={age}>{age} años</option>
                    ))}
                  </select>
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-bold text-gray-300 mb-1">Grado Escolar</label>
                  <input type="text" value={regChildGrade} onChange={e => setRegChildGrade(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl text-white font-semibold placeholder-gray-500 outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                    style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
                    placeholder="3ro Primaria" />
                </div>
              </div>

              <div className="border-t pt-3 mt-1" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                <div className="text-xs font-black text-blue-400 uppercase tracking-widest mb-2">👨‍👩‍👧 Datos del Representante</div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-300 mb-1">Nombre del Padre/Tutor*</label>
                    <input type="text" required value={regParentName} onChange={e => setRegParentName(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl text-white font-semibold placeholder-gray-500 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
                      placeholder="Nombre completo" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-300 mb-1">WhatsApp de Contacto</label>
                    <input type="text" value={regParentWhatsapp} onChange={e => setRegParentWhatsapp(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl text-white font-semibold placeholder-gray-500 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
                      placeholder="Ej. 0412-1234567" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-300 mb-1">Correo Electrónico*</label>
                    <input type="email" required value={regEmail} onChange={e => setRegEmail(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl text-white font-semibold placeholder-gray-500 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
                      placeholder="correo@ejemplo.com" />
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-1">
                <input id="reg-photos" type="checkbox" checked={regPhotosConsent} onChange={e => setRegPhotosConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded accent-purple-500" />
                <label htmlFor="reg-photos" className="text-xs text-gray-400 leading-relaxed cursor-pointer select-none">
                  Autorizo el uso de fotos del alumno para fines educativos e institucionales.
                </label>
              </div>

              <button type="submit" disabled={loading}
                className="w-full py-4 rounded-xl font-black text-lg text-white transition-all duration-200 hover:scale-[1.02] active:scale-95 disabled:opacity-60"
                style={{ background: 'linear-gradient(135deg, #7c3aed, #ec4899)', boxShadow: '0 8px 24px rgba(124,58,237,0.4)' }}>
                {loading ? '⏳ Creando cuenta...' : '🎉 ¡Inscribirme Ahora!'}
              </button>
            </form>
          )}

          {/* ── RECOVERY ── */}
          {authView === 'recovery' && (
            <div>
              <div className="text-center mb-6">
                <div className="text-5xl mb-3">🔑</div>
                <h2 className="text-2xl font-black text-white">Recuperar Acceso</h2>
                <p className="text-gray-400 text-sm mt-1">Escribe tu correo de registro</p>
              </div>
              <form onSubmit={handleRecoverySubmit} className="space-y-4">
                <input type="email" required value={recEmail} onChange={e => setRecEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-white font-semibold placeholder-gray-500 outline-none focus:ring-2 focus:ring-blue-500"
                  style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}
                  placeholder="correo@ejemplo.com" />
                <div className="flex gap-3">
                  <button type="button" onClick={() => setAuthView('login')}
                    className="flex-1 py-3 rounded-xl font-bold text-gray-300 hover:text-white transition text-sm"
                    style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}>
                    ← Volver
                  </button>
                  <button type="submit"
                    className="flex-1 py-3 rounded-xl font-black text-white text-sm transition-all hover:scale-[1.02]"
                    style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}>
                    Enviar
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes rk-float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}
