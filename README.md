# RoboKids — Plataforma Educativa de Robótica

Plataforma web interactiva y didáctica para niños de 6 a 14 años, con gamificación, lecciones de robótica, panel administrativo y conexión real a base de datos PostgreSQL.

## 🚀 Cómo ejecutar el proyecto

### 1. Instalar dependencias del frontend

```bash
cd "c:\Users\Windows\Documents\robotica nuevo"
npm install
```

### 2. Instalar dependencias del servidor

```bash
cd "c:\Users\Windows\Documents\robotica nuevo\server"
npm install
```

### 3. Configurar la base de datos

Asegúrate de tener PostgreSQL corriendo con:
- Host: localhost:5432
- Base de datos: `robotica_db`
- Usuario: `postgres` / Contraseña: `123456`

Luego ejecuta las migraciones y el seed inicial:

```bash
cd "c:\Users\Windows\Documents\robotica nuevo\server"
npx prisma migrate dev --name init
node prisma/seed.js
```

### 4. Iniciar el servidor (backend)

```bash
cd "c:\Users\Windows\Documents\robotica nuevo\server"
npm run dev        # con nodemon (hot-reload automático)
# ó
npm start          # sin nodemon
```

El servidor arranca en: `http://localhost:4000`

### 5. Iniciar el frontend

```bash
cd "c:\Users\Windows\Documents\robotica nuevo"
npm run dev
```

El frontend arranca en: `http://localhost:5173`

---

## 📁 Estructura del Proyecto

```
robotica nuevo/
├── src/                        # Frontend React (Vite)
│   ├── components/
│   │   ├── LandingPage.jsx     # Página pública: Misión, Visión, Historia
│   │   ├── Login.jsx           # Login y Registro de usuarios
│   │   ├── Dashboard.jsx       # Panel de inicio con mascota
│   │   ├── Sidebar.jsx         # Navegación lateral
│   │   ├── LessonGame.jsx      # Juegos interactivos de lecciones
│   │   ├── AdminPanel.jsx      # Panel de administración
│   │   └── ...
│   ├── data/lessons.js         # Datos locales de fallback
│   ├── App.jsx                 # Componente raíz con toda la lógica
│   └── index.css               # Sistema de diseño y animaciones
├── public/                     # Imágenes estáticas
│   ├── robobot_mascot.png      # Mascota animada del dashboard
│   ├── hero_banner.png         # Banner del hero en landing
│   ├── mision_illustration.png # Ilustración sección Misión
│   └── historia_illustration.png
├── server/                     # Backend Node.js + Express
│   ├── src/
│   │   ├── index.js            # Servidor Express con seguridad
│   │   ├── prisma.js           # Singleton PrismaClient
│   │   └── routes/
│   │       ├── users.js        # CRUD + sync de usuarios
│   │       └── lessons.js      # Lecciones y unidades
│   └── prisma/
│       ├── schema.prisma       # Modelos de BD
│       └── seed.js             # Datos iniciales
└── vite.config.js              # Proxy /api → localhost:4000
```

## 🔌 API Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/users` | Crear/actualizar usuario |
| GET | `/users/by-email/:email` | Buscar usuario por email |
| GET | `/users/:id` | Obtener usuario por ID |
| PATCH | `/users/:id` | Sincronizar progreso |
| GET | `/lessons/units` | Unidades con sus lecciones |
| GET | `/lessons/achievements/all` | Todos los logros |
| GET | `/achievements` | Logros (compat. legacy) |
| GET | `/health` | Health check del servidor |
