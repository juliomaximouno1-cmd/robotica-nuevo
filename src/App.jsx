import React, { useState, useEffect } from 'react';
import { EDU as defaultEDU, LESSONS as defaultLESSONS, ACH as defaultACH } from './data/lessons';
import { useTheme } from './context/ThemeContext';

// Backend API base URL — configured via .env (proxied by Vite in dev)
const API_BASE = import.meta.env.VITE_API_URL || '/api';

// ── Admin credentials ──────────────────────────────────────────
const ADMIN_EMAILS  = ['admin@robokids.com', 'admin@admin.com'];
const ADMIN_KEY     = 'robokids2025'; // Clave secreta para acceso admin

// Import our modular React components
import LandingPage from './components/LandingPage';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Nosotros from './components/Nosotros';
import TheoryModule from './components/TheoryModule';
import LessonsList from './components/LessonsList';
import LessonGame from './components/LessonGame';
import Profile from './components/Profile';
import ProgressStats from './components/ProgressStats';
import Achievements from './components/Achievements';
import AdminPanel from './components/AdminPanel';

// ─── Helper: sync user data to backend ───────────────────────────────────────
async function syncUserToBackend(userData, API_BASE) {
  if (!userData?.id) return;
  try {
    await fetch(`${API_BASE}/users/${userData.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        xp:             userData.xp,
        level:          userData.level,
        streak:         userData.streak,
        avatar:         userData.avatar,
        doneLessons:    userData.done    || [],
        perfectLessons: userData.perfect || [],
        achievements:   userData.ach     || [],
        moduleLinks:    userData.moduleLinks || null,
      }),
    });
  } catch (e) {
    console.warn('[API] No se pudo sincronizar progreso con backend:', e.message);
  }
}

export default function App() {
  const { isDark } = useTheme();
  // Global Session and Navigation Screen state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [screen, setScreen] = useState('landing'); // 'landing' | 'login' | 'main' | 'lesson'
  const [module, setModule] = useState('inicio'); // 'inicio' | 'modulos-educativos' | 'historia' | 'leyes' | ...
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [leccionesOpen, setLeccionesOpen] = useState(false);
  const [visited, setVisited] = useState([]);
  
  // Custom persistable databases (synchronized with localStorage)
  const [data, setData] = useState({
    name: '',
    email: '',
    xp: 0,
    level: 1,
    streak: 0,
    done: [],
    ach: [],
    perfect: [],
    avatar: null,
    isAdmin: false,          // ← rol de administrador
    moduleLinks: {
      historia: '101',
      leyes: '201',
      queEsRobot: '301',
      partesRobot: '403',
      programacion: '501'
    }
  });
  const [lessons, setLessons] = useState(defaultLESSONS);
  const [edu, setEdu] = useState(defaultEDU);

  // Transient notification alerts
  const [notification, setNotification] = useState(null);
  const [showAvatarModal, setShowAvatarModal] = useState(false);

  // ── Custom confirmation modal (replaces native confirm()) ──────────────
  const [confirmModal, setConfirmModal] = useState(null); // null | { message, onConfirm }
  const showConfirm = (message, onConfirm) => setConfirmModal({ message, onConfirm });
  const closeConfirm = () => setConfirmModal(null);

  // LOAD FROM LOCALSTORAGE ON MOUNT
  useEffect(() => {
    // 1. Load User Session
    const storedUser = localStorage.getItem('robo_user');
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        
        // Calculate daily streak
        let streak = parsed.streak || 0;
        if (parsed.lastVisit) {
          const lastDate = new Date(parsed.lastVisit);
          const today = new Date();
          
          // Clear time component
          lastDate.setHours(0, 0, 0, 0);
          today.setHours(0, 0, 0, 0);

          const diffTime = Math.abs(today - lastDate);
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

          if (diffDays === 1) {
            // Consecutive visit
            streak += 1;
            notify(`🔥 ¡Racha del día mantenida! Racha actual: ${streak} días`);
          } else if (diffDays > 1) {
            // Lost streak
            streak = 1;
            notify(`🔥 ¡Empezando una nueva racha diaria de aprendizaje!`);
          }
        } else {
          streak = 1;
        }

        setData((prev) => ({
          ...prev,
          ...parsed,
          streak,
          isAdmin: parsed.isAdmin === true, // restaurar rol
          done: Array.isArray(parsed.done) ? parsed.done : [],
          perfect: Array.isArray(parsed.perfect) ? parsed.perfect : [],
          ach: Array.isArray(parsed.ach) ? parsed.ach : [],
          moduleLinks: parsed.moduleLinks || prev.moduleLinks
        }));
        setIsLoggedIn(true);
        setScreen('main');
        setModule('inicio');
      } catch (err) {
        console.error('Error parsing stored user data', err);
      }
    }

    // 2. Load custom plan lessons
    const storedLessons = localStorage.getItem('robo_lessons');
    if (storedLessons) {
      try {
        const parsed = JSON.parse(storedLessons);
        if (Array.isArray(parsed)) {
          // Merge to sync with default activities structure but retain updates
          const cleaned = parsed.filter(u => u !== null);
          setLessons(cleaned);
        }
      } catch (e) {
        console.error('Error loading lessons list', e);
      }
    }

    // 3. Load theories contents
    const storedEdu = localStorage.getItem('robo_edu');
    if (storedEdu) {
      try {
        const parsed = JSON.parse(storedEdu);
        setEdu((prev) => ({ ...prev, ...parsed }));
      } catch (e) {
        console.error('Error loading edu texts', e);
      }
    }
  }, []);

  // SAVE TO LOCALSTORAGE WHEN DATA / LESSONS / EDU CHANGES
  const saveState = (updatedUser, updatedLessons = lessons, updatedEdu = edu) => {
    if (updatedUser) {
      localStorage.setItem('robo_user', JSON.stringify({
        ...updatedUser,
        lastVisit: new Date().toISOString()
      }));
    }
    localStorage.setItem('robo_lessons', JSON.stringify(updatedLessons));
    localStorage.setItem('robo_edu', JSON.stringify(updatedEdu));
  };

  // FLOATING ALERT NOTIFICATIONS
  const notify = (msg) => {
    setNotification(msg);
  };

  // Auto-hide notification
  useEffect(() => {
    if (notification) {
      const t = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(t);
    }
  }, [notification]);

  // ENTER FROM LANDING PAGE
  const handleEnterFromLanding = () => {
    setScreen('login');
  };

  // LOGIN & REGISTER TRIGGERS
  const handleLogin = (name, email, adminKey) => {
    const isAdmin = ADMIN_EMAILS.includes(email.toLowerCase()) || adminKey === ADMIN_KEY;
    (async () => {
      try {
        // 1. Intentar cargar datos existentes del usuario por email
        const byEmailRes = await fetch(`${API_BASE}/users/by-email/${encodeURIComponent(email)}`);
        let apiUser = null;
        if (byEmailRes.ok) {
          apiUser = await byEmailRes.json();
        } else {
          // 2. Si no existe, crear usuario nuevo
          const createRes = await fetch(`${API_BASE}/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email })
          });
          if (createRes.ok) apiUser = await createRes.json();
        }

        if (apiUser) {
          const updatedUser = {
            ...data,
            id:     apiUser.id,
            name:   apiUser.name   || name,
            email:  apiUser.email  || email,
            xp:     apiUser.xp     ?? data.xp,
            level:  apiUser.level  ?? data.level,
            streak: apiUser.streak ?? data.streak,
            avatar: apiUser.avatar ?? data.avatar,
            isAdmin,
            done:    Array.isArray(apiUser.doneLessons)    ? apiUser.doneLessons    : data.done,
            perfect: Array.isArray(apiUser.perfectLessons) ? apiUser.perfectLessons : data.perfect,
            ach:     Array.isArray(apiUser.achievements)   ? apiUser.achievements   : data.ach,
            moduleLinks: apiUser.moduleLinks || data.moduleLinks,
            lastVisit: new Date().toISOString()
          };
          setData(updatedUser);
          setIsLoggedIn(true);
          setScreen('main');
          setModule('inicio');
          saveState(updatedUser);
          notify(isAdmin
            ? `¡Bienvenido, Administrador ${updatedUser.name}! 🛠️`
            : `¡Bienvenido de vuelta, ${updatedUser.name}! 🤖`);
        } else {
          throw new Error('No se pudo obtener usuario del servidor');
        }
      } catch (e) {
        console.error('Login API error', e);
        notify('⚠️ Modo sin conexión — progreso guardado localmente.');
        const updatedUser = { ...data, name, email, isAdmin, lastVisit: new Date().toISOString() };
        setData(updatedUser);
        setIsLoggedIn(true);
        setScreen('main');
        setModule('inicio');
        saveState(updatedUser);
      }
    })();
  };

  const handleRegister = (newUserData) => {
    const isAdmin = ADMIN_EMAILS.includes((newUserData.email || '').toLowerCase());
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/users`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newUserData)
        });
        if (!res.ok) throw new Error('Error al crear usuario');
        const user = await res.json();
        const updated = { ...newUserData, ...user, isAdmin };
        setData(updated);
        setIsLoggedIn(true);
        setScreen('main');
        setModule('inicio');
        saveState(updated);
        notify(`¡Inscripción exitosa! Bienvenido a RoboKids 🚀`);
      } catch (e) {
        console.error('Register API error', e);
        const updated = { ...newUserData, isAdmin };
        setData(updated);
        setIsLoggedIn(true);
        setScreen('main');
        setModule('inicio');
        saveState(updated);
        notify(`¡Inscripción exitosa (modo local)! Bienvenido a RoboKids 🚀`);
      }
    })();
  };

  // Cargar lecciones y achievements desde API al montar
  useEffect(() => {
    (async () => {
      try {
        const [unitsRes, achRes] = await Promise.all([
          fetch(`${API_BASE}/lessons/units`),   // ← formato {id, unit, icon, lessons:[]}
          fetch(`${API_BASE}/achievements`)
        ]);
        // Unidades + lecciones desde PostgreSQL
        if (unitsRes.ok) {
          const unitsFromApi = await unitsRes.json();
          if (Array.isArray(unitsFromApi) && unitsFromApi.length > 0) {
            setLessons(unitsFromApi);
            console.info('[API] Lecciones cargadas desde PostgreSQL:', unitsFromApi.length, 'unidades');
          }
        }
        // Achievements desde PostgreSQL
        if (achRes.ok) {
          const achFromApi = await achRes.json();
          if (Array.isArray(achFromApi) && achFromApi.length > 0) {
            // Guardar en estado global para acceso en toda la app
            window.__robokids_ach = achFromApi;
            console.info('[API] Achievements cargados:', achFromApi.length);
          }
        }
      } catch (e) {
        console.warn('[API] Sin conexión — usando datos locales por defecto:', e.message);
      }
    })();
  }, []);


  const handleLogout = () => {
    showConfirm('¿Deseas cerrar sesión en RoboKids? Tu progreso se mantendrá guardado.', () => {
      setIsLoggedIn(false);
      setScreen('login');
      setModule('inicio');
    });
  };

  // NAVIGATION CONTROLLER
  const handleNav = (targetModule) => {
    if (targetModule === 'modulos-educativos') {
      setModule('modulos-educativos');
      return;
    }

    if (targetModule === 'programacion' && screen === 'main') {
      // In vanilla code, navigating to 'programacion' sidebar redirects directly to first practice lesson
      const progUnit = lessons.find(u => u.unit === 'Programación');
      if (progUnit && progUnit.lessons.length > 0) {
        handleStartLesson(progUnit.lessons[0].id);
        return;
      }
    }

    setModule(targetModule);
    setScreen('main');
    
    if (!visited.includes(targetModule)) {
      setVisited((prev) => [...prev, targetModule]);
    }
  };

  const handleGoBack = () => {
    if (screen === 'lesson') {
      setScreen('main');
      setModule('lecciones');
    } else if (module !== 'inicio') {
      setModule('inicio');
    }
  };

  // START DYNAMIC PRACTICAL PLAY
  const handleStartLesson = (lessonId) => {
    setActiveLessonId(lessonId);
    setScreen('lesson');
  };

  // LESSON COMPLETE EVENT HANDLER
  const handleCompleteLesson = (lessonId, xpAwarded, perfectScore, quizScore, totalActivities) => {
    const isAlreadyDone = data.done.includes(lessonId);
    
    let xp = data.xp;
    const doneList = [...data.done];
    const perfectList = [...data.perfect];
    const achList = [...data.ach];

    if (perfectScore) {
      if (!isAlreadyDone) {
        xp += xpAwarded;
        doneList.push(lessonId);
        notify(`⭐ ¡Excelente! Ganaste +${xpAwarded} XP`);
      }
      if (!perfectList.includes(lessonId)) {
        perfectList.push(lessonId);
      }
    } else if (!isAlreadyDone) {
      // Lección completada pero no perfecta — otorgar la mitad de XP
      const partialXp = Math.floor(xpAwarded / 2);
      xp += partialXp;
      doneList.push(lessonId);
      if (partialXp > 0) notify(`👍 ¡Lección completada! +${partialXp} XP (intenta de nuevo para el puntaje perfecto)`);
    }

    // Achievements calculation
    if (doneList.length >= 1 && !achList.includes('first_lesson')) {
      achList.push('first_lesson');
      notify('🎯 ¡Felicidades! Desbloqueaste el logro: Primera Lección');
    }
    if (xp >= 100 && !achList.includes('xp_100')) {
      achList.push('xp_100');
      notify('💯 ¡Felicidades! Desbloqueaste el logro: 100 XP');
    }
    const totalDefinedLessons = lessons.flatMap(u => u.lessons).map(l => l.id);
    const allCompleted = totalDefinedLessons.every(id => doneList.includes(id));
    if (allCompleted && !achList.includes('robot_master')) {
      achList.push('robot_master');
      notify('🏆 ¡Felicidades! Logro desbloqueado: Maestro Robot');
    }

    // Level progression
    const level = Math.floor(xp / 50) + 1;
    const updatedUser = { ...data, xp, level, done: doneList, perfect: perfectList, ach: achList };

    setData(updatedUser);
    saveState(updatedUser);
    // ── Sincronizar con backend ─────────────────────────────────────────────
    syncUserToBackend(updatedUser, API_BASE);
    
    setScreen('main');
    setModule('lecciones');
  };

  // Game complete for modular theory simulators
  const handleCompleteSimulatorGame = (gameId, xpAwarded) => {
    const isAlreadyDone = data.done.includes(gameId);
    let xp = data.xp;
    const doneList = [...data.done];
    const achList = [...data.ach];

    if (!isAlreadyDone) {
      xp += xpAwarded;
      doneList.push(gameId);
      notify(`⭐ ¡Reto superado! Ganaste +${xpAwarded} XP`);
    }
    if (xp >= 100 && !achList.includes('xp_100')) achList.push('xp_100');

    const level = Math.floor(xp / 50) + 1;
    const updatedUser = { ...data, xp, level, done: doneList, ach: achList };
    setData(updatedUser);
    saveState(updatedUser);
    // ── Sincronizar con backend ─────────────────────────────────────────────
    syncUserToBackend(updatedUser, API_BASE);
  };

  // ADMIN STATE EVENT CONTROLLERS
  const handleUpdateModuleLink = (moduleId, lessonId) => {
    const updatedLinks = {
      ...(data.moduleLinks || {}),
      [moduleId]: lessonId
    };
    const updatedUser = { ...data, moduleLinks: updatedLinks };
    setData(updatedUser);
    saveState(updatedUser);
    notify('¡Vinculación de actividad de teoría actualizada!');
  };

  const handleSaveEdu = (key, textHtml) => {
    const updatedEdu = { ...edu, [key]: textHtml };
    setEdu(updatedEdu);
    saveState(data, lessons, updatedEdu);
  };

  const handleCreateUnit = (newUnit) => {
    const newId = Date.now() + Math.floor(Math.random() * 100);
    const updatedLessons = [
      ...lessons,
      { id: newId, unit: newUnit.unit, icon: newUnit.icon, lessons: [] }
    ];
    setLessons(updatedLessons);
    saveState(data, updatedLessons);
    notify('¡Nueva unidad didáctica creada!');
  };

  const handleEditUnit = (unitId, updatedUnit) => {
    const updatedLessons = lessons.map(u => {
      if (u.id === unitId) {
        return { ...u, unit: updatedUnit.unit, icon: updatedUnit.icon };
      }
      return u;
    });
    setLessons(updatedLessons);
    saveState(data, updatedLessons);
    notify('¡Unidad didáctica actualizada!');
  };

  const handleDeleteUnit = (unitId) => {
    const updatedLessons = lessons.filter(u => u.id !== unitId);
    setLessons(updatedLessons);
    saveState(data, updatedLessons);
    notify('Unidad didáctica eliminada.');
  };

  const handleCreateLesson = (unitId, newLesson) => {
    const newId = Date.now() + Math.floor(Math.random() * 100);
    const updatedLessons = lessons.map(u => {
      if (u.id === unitId) {
        return {
          ...u,
          lessons: [...u.lessons, { id: newId, ...newLesson }]
        };
      }
      return u;
    });
    setLessons(updatedLessons);
    saveState(data, updatedLessons);
    notify('¡Nueva lección práctica añadida con éxito!');
  };

  const handleEditLesson = (unitId, lessonId, updatedLessonData) => {
    const updatedLessons = lessons.map(u => {
      if (u.id === unitId) {
        const revised = u.lessons.map(l => {
          if (l.id === lessonId) {
            return { ...l, ...updatedLessonData };
          }
          return l;
        });
        return { ...u, lessons: revised };
      }
      return u;
    });
    setLessons(updatedLessons);
    saveState(data, updatedLessons);
    notify('¡Lección modificada con éxito!');
  };

  const handleDeleteLesson = (unitId, lessonId) => {
    const updatedLessons = lessons.map(u => {
      if (u.id === unitId) {
        return {
          ...u,
          lessons: u.lessons.filter(l => l.id !== lessonId)
        };
      }
      return u;
    });
    setLessons(updatedLessons);
    saveState(data, updatedLessons);
    notify('Lección eliminada de la unidad.');
  };

  const handleRestoreDefaults = () => {
    localStorage.removeItem('robo_user');
    localStorage.removeItem('robo_lessons');
    localStorage.removeItem('robo_edu');
    
    // Reset React state variables
    setData({
      name: '',
      email: '',
      xp: 0,
      level: 1,
      streak: 0,
      done: [],
      ach: [],
      perfect: [],
      avatar: null,
      moduleLinks: {
        historia: '101',
        leyes: '201',
        queEsRobot: '301',
        partesRobot: '403',
        programacion: '501'
      }
    });
    setLessons(defaultLESSONS);
    setEdu(defaultEDU);
    setIsLoggedIn(false);
    setScreen('login');
    setModule('inicio');
    
    notify('Plataforma restaurada a valores predeterminados de fábrica.');
  };

  // AVATAR MODAL MODULAR HANDLERS
  const handleAvatarSelect = (avatar) => {
    const updatedUser = { ...data, avatar };
    setData(updatedUser);
    saveState(updatedUser);
    setShowAvatarModal(false);
    notify('¡Avatar de perfil actualizado!');
    syncUserToBackend(updatedUser, API_BASE);
  };

  const handleAvatarFileUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      handleAvatarSelect(event.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = () => {
    const updatedUser = { ...data, avatar: null };
    setData(updatedUser);
    saveState(updatedUser);
    setShowAvatarModal(false);
    notify('Avatar removido.');
  };

  // FIND ACTIVE LESSON OBJECT IN PLAY
  const activeLesson = lessons.flatMap(u => u.lessons).find(l => l.id === activeLessonId);

  // RENDER DYNAMIC MAIN WORKSPACE CONTENT
  const renderWorkspaceContent = () => {
    switch (module) {
      case 'inicio':
        return <Dashboard data={data} lessons={lessons} onNav={handleNav} />;
      
      case 'nosotros':
        return <Nosotros />;

      case 'modulos-educativos':
        return (
          <div className="p-8 select-none animate-fade-in max-w-6xl mx-auto">
            <h1 className="text-4xl font-extrabold mb-2 drop-shadow-md" style={{ color: isDark ? '#ffffff' : '#0f172a' }}>Módulos Educativos 📚</h1>
            <p className="mb-8 text-lg font-medium" style={{ color: isDark ? 'rgba(255,255,255,0.8)' : '#475569' }}>Selecciona un curso teórico para aprender robótica.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { id: 'historia', icon: '📜', titulo: 'Historia', descripcion: 'Descubre el apasionante origen de la robótica antigua.', grad: 'linear-gradient(135deg,#3b82f6,#06b6d4)' },
                { id: 'leyes', icon: '⚖️', titulo: 'Leyes de Asimov', descripcion: 'Las 3 leyes fundamentales que aseguran la ética robótica.', grad: 'linear-gradient(135deg,#8b5cf6,#a855f7)' },
                { id: 'queEsRobot', icon: '🤖', titulo: 'Introducción', descripcion: 'Aprende a diferenciar un robot inteligente de una máquina.', grad: 'linear-gradient(135deg,#10b981,#34d399)' },
                { id: 'partesRobot', icon: '🔧', titulo: 'Partes del Robot', descripcion: 'Conoce los sensores, motores y controladores.', grad: 'linear-gradient(135deg,#f97316,#fbbf24)' },
                { id: 'programacion', icon: '💻', titulo: 'Programación', descripcion: 'Descubre el arte computacional de programar secuencias.', grad: 'linear-gradient(135deg,#ec4899,#f43f5e)' }
              ].map((mod) => (
                <button
                  key={mod.id}
                  onClick={() => handleNav(mod.id)}
                  className="rounded-3xl shadow-xl p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-left group border"
                  style={{
                    background: isDark ? 'rgba(255,255,255,0.06)' : '#ffffff',
                    borderColor: isDark ? 'rgba(255,255,255,0.1)' : '#e2e8f0',
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform shadow-md select-none"
                    style={{ background: mod.grad }}>
                    {mod.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-2 transition-colors"
                    style={{ color: isDark ? '#ffffff' : '#0f172a' }}>
                    {mod.titulo}
                  </h3>
                  <p className="font-medium text-sm leading-relaxed"
                    style={{ color: isDark ? '#94a3b8' : '#64748b' }}>
                    {mod.descripcion}
                  </p>
                  <div className="mt-4 flex items-center font-bold text-sm"
                    style={{ color: isDark ? '#60a5fa' : '#2563eb' }}>
                    <span>Explorar teoría</span>
                    <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
                  </div>
                </button>
              ))}
            </div>
            <div className="mt-12 text-center">
              <button
                onClick={() => handleNav('inicio')}
                className="font-bold px-8 py-3.5 rounded-2xl transition shadow border"
                style={{
                  background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.9)',
                  color: isDark ? '#ffffff' : '#0f172a',
                  borderColor: isDark ? 'rgba(255,255,255,0.15)' : '#e2e8f0',
                }}
              >
                ← Volver al Inicio
              </button>
            </div>
          </div>
        );

      case 'historia':
      case 'leyes':
      case 'queEsRobot':
      case 'partesRobot':
      case 'programacion':
        return (
          <TheoryModule
            module={module}
            eduHtml={edu[module]}
            data={data}
            onStartLesson={handleStartLesson}
            onCompleteGame={handleCompleteSimulatorGame}
          />
        );

      case 'lecciones':
        return <LessonsList lessons={lessons} data={data} onStartLesson={handleStartLesson} />;

      case 'progreso':
        return <ProgressStats data={data} lessons={lessons} achievements={defaultACH} />;

      case 'logros':
        return <Achievements achievements={defaultACH} data={data} />;

      case 'perfil':
        return (
          <Profile
            data={data}
            lessons={lessons}
            achievements={defaultACH}
            onUpdateAvatar={handleAvatarSelect}
            onShowAvatarModal={() => setShowAvatarModal(true)}
          />
        );

      case 'admin':
        // ── Guardia de ruta: solo administradores ──────────────────────────
        if (!data.isAdmin) {
          return (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center animate-fade-in">
              <div className="text-8xl mb-6">🔒</div>
              <h2 className="text-3xl font-black text-white mb-3">Acceso Restringido</h2>
              <p className="text-white/70 text-lg max-w-md">
                Esta sección es exclusiva para administradores de RoboKids.
              </p>
              <button
                onClick={() => handleNav('inicio')}
                className="mt-8 px-8 py-3 rounded-2xl font-bold text-white transition hover:opacity-80"
                style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}
              >
                ← Volver al Inicio
              </button>
            </div>
          );
        }
        return (
          <AdminPanel
            lessons={lessons}
            edu={edu}
            data={data}
            onUpdateModuleLink={handleUpdateModuleLink}
            onSaveEdu={handleSaveEdu}
            onCreateUnit={handleCreateUnit}
            onEditUnit={handleEditUnit}
            onDeleteUnit={handleDeleteUnit}
            onCreateLesson={handleCreateLesson}
            onEditLesson={handleEditLesson}
            onDeleteLesson={handleDeleteLesson}
            onRestoreDefaults={handleRestoreDefaults}
            onShowConfirm={showConfirm}
          />
        );

      default:
        return (
          <div className="p-8 text-center text-white font-extrabold text-2xl">
            Página no encontrada.
          </div>
        );
    }
  };

  // FULL GAMEPLAY INTERACTIVE SCREEN OVERLAY
  if (screen === 'lesson' && activeLesson) {
    return (
      <LessonGame
        lesson={activeLesson}
        onNav={handleNav}
        onComplete={handleCompleteLesson}
      />
    );
  }

  // LANDING PAGE — pública, antes del login
  if (screen === 'landing') {
    return <LandingPage onEnter={handleEnterFromLanding} />;
  }

  return (
    <div className="h-screen w-screen flex overflow-hidden font-sans select-none"
      style={{ background: isDark ? '#0f172a' : '#f1f5f9', color: isDark ? '#f8fafc' : '#0f172a' }}>

      {/* ── CUSTOM CONFIRM MODAL ── */}
      {confirmModal && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(6px)' }}
          onClick={closeConfirm}
        >
          <div
            onClick={e => e.stopPropagation()}
            className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-sm text-center animate-fade-in"
          >
            <div className="text-5xl mb-4">❓</div>
            <p className="text-gray-800 font-bold text-lg mb-6 leading-snug">{confirmModal.message}</p>
            <div className="flex gap-3">
              <button
                onClick={closeConfirm}
                className="flex-1 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-sm transition"
              >
                Cancelar
              </button>
              <button
                onClick={() => { confirmModal.onConfirm(); closeConfirm(); }}
                className="flex-1 py-3 rounded-xl text-white font-bold text-sm transition hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)' }}
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FLOATING ALERT TRANSIENT BANNER NOTIFICATION */}
      {notification && (
        <div className="fixed top-6 right-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold px-6 py-4.5 rounded-2xl shadow-2xl z-50 flex items-center gap-3 animate-slide-in border border-white/20 select-none">
          <span className="text-xl">🔔</span>
          <span>{notification}</span>
        </div>
      )}

      {/* MODULAR POPUP CHANGE AVATAR DIALOG */}
      {showAvatarModal && (
        <div 
          onClick={() => setShowAvatarModal(false)}
          className="fixed inset-0 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl shadow-2xl p-6 w-full max-w-md max-h-[85vh] overflow-y-auto"
          >
            <h2 className="text-2xl font-extrabold mb-4 text-gray-800">Seleccionar Avatar</h2>

            <div className="mb-4">
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">Avatares del Robot</div>
              <div className="grid grid-cols-4 gap-3 mb-4">
                {[
                  'avatares/Gemini_Generated_Image_5v7ll25v7ll25v7l.png',
                  'avatares/Gemini_Generated_Image_lvt8tqlvt8tqlvt8.png',
                  'avatares/Gemini_Generated_Image_q0xurjq0xurjq0xu.png',
                  'avatares/Gemini_Generated_Image_shfv85shfv85shfv.png'
                ].map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleAvatarSelect(p)}
                    className="p-0 bg-gray-100 rounded-xl overflow-hidden border-2 border-transparent hover:border-blue-500 hover:scale-105 active:scale-95 transition cursor-pointer"
                  >
                    <img src={p} alt={`avatar-${idx}`} className="w-full h-16 object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">Emojis rápidos</div>
              <div className="grid grid-cols-5 gap-3.5 mb-4">
                {['😀', '😎', '🤖', '🦾', '👩‍🚀', '👨‍🔬', '🐱', '🐶', '🦄', '🧠'].map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => handleAvatarSelect(emoji)}
                    className="p-3 text-2xl bg-gray-50 border rounded-xl hover:bg-blue-50 hover:scale-110 active:scale-95 transition cursor-pointer"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6 border-t pt-4">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                O sube una foto personalizada
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarFileUpload}
                className="w-full text-xs font-semibold text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-blue-700 file:cursor-pointer hover:file:bg-blue-100"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowAvatarModal(false)}
                className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-xs transition"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleRemoveAvatar}
                className="flex-1 py-3 bg-red-50 hover:bg-red-100 text-red-700 font-bold rounded-xl text-xs transition"
              >
                Remover avatar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN SESS CONFLICTS AND RENDERS */}
      {!isLoggedIn || screen === 'login' ? (
        <Login onLogin={handleLogin} onRegister={handleRegister} onBack={() => setScreen('landing')} />
      ) : (
        <div className="flex h-full w-full overflow-hidden">
          {/* LEFT SIDEBAR NAVIGATION */}
          <Sidebar
            data={data}
            module={module}
            leccionesOpen={leccionesOpen}
            onToggleLecciones={() => setLeccionesOpen(!leccionesOpen)}
            onNav={handleNav}
            onLogout={handleLogout}
            onShowAvatarModal={() => setShowAvatarModal(true)}
          />

          {/* RIGHT WORKSPACE SCROLL CONTENT */}
          <div
            className="flex-1 flex flex-col overflow-y-auto transition-colors duration-300"
            style={{
              background: isDark
                ? 'linear-gradient(145deg, #0f172a 0%, #1e1b4b 100%)'
                : 'linear-gradient(145deg, #dbeafe 0%, #ede9fe 100%)'
            }}
          >
            {/* Top Back Action Bar (only visible when not in dashboard) */}
            {module !== 'inicio' && (
              <div className="p-4 backdrop-blur border-b shrink-0 transition-colors duration-300"
                style={{
                  background: isDark ? 'rgba(15,23,42,0.9)' : 'rgba(255,255,255,0.95)',
                  borderColor: isDark ? 'rgba(255,255,255,0.08)' : '#e2e8f0',
                  boxShadow: '0 1px 8px rgba(0,0,0,0.1)'
                }}>
                <div className="max-w-6xl mx-auto flex items-center justify-between">
                  <button
                    onClick={handleGoBack}
                    className="font-extrabold transition flex items-center gap-1.5 text-sm hover:opacity-70"
                    style={{ color: isDark ? '#93c5fd' : '#1e40af' }}
                  >
                    <span>←</span> Volver
                  </button>
                  <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border"
                    style={{
                      color: isDark ? '#94a3b8' : '#64748b',
                      background: isDark ? 'rgba(255,255,255,0.06)' : '#f1f5f9',
                      borderColor: isDark ? 'rgba(255,255,255,0.1)' : '#e2e8f0'
                    }}>
                    RoboKids • {module.toUpperCase()}
                  </span>
                </div>
              </div>
            )}

            {/* Workspace Render */}
            <div className="flex-1 overflow-y-auto">
              {renderWorkspaceContent()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
