const express = require('express');
const prisma  = require('../prisma'); // ← singleton compartido
const router  = express.Router();

// ─── GET /lessons — Todas las lecciones con su unidad ────────────────────────
router.get('/', async (req, res) => {
  try {
    const lessons = await prisma.lesson.findMany({
      include: { unit: true },
      orderBy: [{ unit: { order: 'asc' } }, { order: 'asc' }],
    });
    const result = lessons.map(l => ({
      ...l,
      activities: tryParse(l.activities, []),
    }));
    res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
    res.json(result);
  } catch (e) {
    console.error('[lessons] GET / error:', e.message);
    res.status(500).json({ error: e.message });
  }
});

// ─── GET /lessons/units — Unidades con sus lecciones ─────────────────────────
router.get('/units', async (req, res) => {
  try {
    const units = await prisma.unit.findMany({
      include: {
        lessons: { orderBy: { order: 'asc' } },
      },
      orderBy: { order: 'asc' },
    });

    const result = units.map(u => ({
      id:      u.id,
      unit:    u.name,
      icon:    u.icon || '📚',
      lessons: u.lessons.map(l => ({
        id:          l.id,
        title:       l.title,
        description: l.description,
        xp:          l.xp,
        activities:  tryParse(l.activities, []),
      })),
    }));

    res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
    res.json(result);
  } catch (e) {
    console.error('[lessons] GET /units error:', e.message);
    res.status(500).json({ error: e.message });
  }
});

// ─── GET /lessons/achievements/all — Todos los logros ────────────────────────
router.get('/achievements/all', async (req, res) => {
  try {
    const ach = await prisma.achievement.findMany({ orderBy: { id: 'asc' } });
    res.set('Cache-Control', 'public, max-age=300, stale-while-revalidate=600');
    res.json(ach);
  } catch (e) {
    console.error('[lessons] achievements error:', e.message);
    res.status(500).json({ error: e.message });
  }
});

// ─── GET /lessons/:id — Lección individual ───────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const lesson = await prisma.lesson.findUnique({
      where:   { id: parseInt(req.params.id) },
      include: { unit: true },
    });
    if (!lesson) return res.status(404).json({ error: 'Lección no encontrada' });
    res.set('Cache-Control', 'public, max-age=120');
    res.json({ ...lesson, activities: tryParse(lesson.activities, []) });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

function tryParse(str, fallback) {
  if (!str) return fallback;
  try { return JSON.parse(str); } catch { return fallback; }
}

module.exports = router;
