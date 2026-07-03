const express = require('express');
const prisma  = require('../prisma'); // ← singleton compartido
const router  = express.Router();

// ─── POST /users — Crear o actualizar usuario en login/registro ───────────────
router.post('/', async (req, res) => {
  const data = req.body;

  if (!data.email || !data.name) {
    return res.status(400).json({ error: 'name y email son requeridos' });
  }

  try {
    const user = await prisma.user.upsert({
      where: { email: data.email },
      update: {
        name:      data.name,
        lastVisit: new Date(),
        ...(data.xp      !== undefined && { xp:     data.xp }),
        ...(data.level   !== undefined && { level:  data.level }),
        ...(data.streak  !== undefined && { streak: data.streak }),
        ...(data.avatar  !== undefined && { avatar: data.avatar }),
        ...(data.doneLessons    !== undefined && { doneLessons:    JSON.stringify(data.doneLessons) }),
        ...(data.perfectLessons !== undefined && { perfectLessons: JSON.stringify(data.perfectLessons) }),
        ...(data.achievements   !== undefined && { achievements:   JSON.stringify(data.achievements) }),
        ...(data.moduleLinks    !== undefined && { moduleLinks:    JSON.stringify(data.moduleLinks) }),
      },
      create: {
        name:           data.name,
        email:          data.email,
        xp:             data.xp            || 0,
        level:          data.level         || 1,
        streak:         data.streak        || 0,
        avatar:         data.avatar        || null,
        lastVisit:      new Date(),
        childName:      data.childName     || null,
        childAge:       data.childAge      || null,
        childGrade:     data.childGrade    || null,
        parentName:     data.parentName    || null,
        parentWhatsapp: data.parentWhatsapp || null,
        photosConsent:  data.photosConsent  || false,
        doneLessons:    JSON.stringify(data.doneLessons    || []),
        perfectLessons: JSON.stringify(data.perfectLessons || []),
        achievements:   JSON.stringify(data.achievements   || []),
        moduleLinks:    data.moduleLinks ? JSON.stringify(data.moduleLinks) : null,
      },
    });

    res.json(parseUserJson(user));
  } catch (e) {
    console.error('[users] POST error:', e.message);
    res.status(400).json({ error: e.message });
  }
});

// ─── GET /users/by-email/:email — Buscar usuario por email (login) ────────────
router.get('/by-email/:email', async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { email: req.params.email },
    });
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.set('Cache-Control', 'private, no-store');
    res.json(parseUserJson(user));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ─── GET /users/:id — Obtener usuario por ID ──────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: parseInt(req.params.id) },
    });
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.set('Cache-Control', 'private, max-age=10');
    res.json(parseUserJson(user));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ─── PATCH /users/:id — Actualizar progreso del usuario ───────────────────────
router.patch('/:id', async (req, res) => {
  try {
    const body = req.body;
    const updateData = {
      ...body,
      lastVisit: new Date(),
      ...(body.doneLessons    !== undefined && { doneLessons:    JSON.stringify(body.doneLessons) }),
      ...(body.perfectLessons !== undefined && { perfectLessons: JSON.stringify(body.perfectLessons) }),
      ...(body.achievements   !== undefined && { achievements:   JSON.stringify(body.achievements) }),
      ...(body.moduleLinks    !== undefined && { moduleLinks:    JSON.stringify(body.moduleLinks) }),
    };
    // Eliminar campos que no existen en el modelo para evitar errores de Prisma
    delete updateData.id;
    delete updateData.createdAt;

    const user = await prisma.user.update({
      where: { id: parseInt(req.params.id) },
      data:  updateData,
    });
    res.json(parseUserJson(user));
  } catch (e) {
    console.error('[users] PATCH error:', e.message);
    res.status(400).json({ error: e.message });
  }
});

// ─── Helper: deserializar campos JSON del usuario ─────────────────────────────
function parseUserJson(user) {
  return {
    ...user,
    doneLessons:    tryParse(user.doneLessons,    []),
    perfectLessons: tryParse(user.perfectLessons, []),
    achievements:   tryParse(user.achievements,   []),
    moduleLinks:    tryParse(user.moduleLinks,     null),
  };
}

function tryParse(str, fallback) {
  if (!str) return fallback;
  try { return JSON.parse(str); } catch { return fallback; }
}

module.exports = router;
