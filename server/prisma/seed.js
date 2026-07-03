const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de RoboKids...\n');

  // ═══════════════════════════════════════════════════════════════════
  //  MÓDULO GAMIFICACIÓN — Achievements, Units, Lessons
  // ═══════════════════════════════════════════════════════════════════

  // 1) Achievements
  const achievementsData = [
    { key: 'first_lesson',  title: 'Primera Lección',    description: 'Completaste tu primera lección',       icon: '🎯', xpReward: 10  },
    { key: 'xp_100',        title: '100 XP',              description: 'Acumulaste 100 puntos de experiencia',  icon: '💯', xpReward: 20  },
    { key: 'xp_500',        title: 'Maestro 500 XP',      description: 'Acumulaste 500 puntos',                 icon: '⭐', xpReward: 50  },
    { key: 'robot_master',  title: 'Maestro Robot',       description: 'Completaste todas las lecciones',      icon: '🏆', xpReward: 100 },
    { key: 'streak_7',      title: 'Racha Semanal',       description: '7 días consecutivos de aprendizaje',   icon: '🔥', xpReward: 30  },
    { key: 'perfect_3',     title: 'Perfeccionista',      description: '3 lecciones con puntaje perfecto',     icon: '💎', xpReward: 25  },
  ];

  for (const ach of achievementsData) {
    await prisma.achievement.upsert({
      where:  { key: ach.key },
      update: ach,
      create: ach,
    });
  }
  console.log(`✅ ${achievementsData.length} achievements creados`);

  // 2) Units y Lessons
  const unitsData = [
    {
      name: 'Historia de la Robótica', icon: '📜', order: 1,
      lessons: [
        { title: 'Los Primeros Robots', description: 'Descubre el origen de la robótica antigua', xp: 10, order: 1, activities: JSON.stringify([
          { type: 'quiz', question: '¿En qué año se creó el primer robot industrial?', options: ['1954', '1970', '1985', '2001'], answer: 0 },
          { type: 'quiz', question: '¿Quién inventó el término "robot"?', options: ['Isaac Asimov', 'Karel Čapek', 'Alan Turing', 'Nikola Tesla'], answer: 1 },
        ])},
        { title: 'Robots Modernos', description: 'La robótica del siglo XXI', xp: 15, order: 2, activities: JSON.stringify([
          { type: 'quiz', question: '¿Qué empresa fabrica al robot ATLAS?', options: ['Boston Dynamics', 'Tesla', 'Honda', 'NASA'], answer: 0 },
        ])},
      ]
    },
    {
      name: 'Leyes de Asimov', icon: '⚖️', order: 2,
      lessons: [
        { title: 'Las 3 Leyes', description: 'Principios éticos de la robótica', xp: 10, order: 1, activities: JSON.stringify([
          { type: 'quiz', question: '¿Cuál es la Primera Ley de Asimov?', options: [
            'Un robot no puede dañar a un ser humano',
            'Un robot debe obedecer órdenes',
            'Un robot debe protegerse a sí mismo',
            'Un robot debe trabajar',
          ], answer: 0 },
        ])},
      ]
    },
    {
      name: 'Introducción a la Robótica', icon: '🤖', order: 3,
      lessons: [
        { title: '¿Qué es un Robot?', description: 'Diferencia robots de máquinas simples', xp: 10, order: 1, activities: JSON.stringify([
          { type: 'quiz', question: '¿Qué necesita un robot para considerarse inteligente?', options: ['Sensores y actuadores', 'Solo ruedas', 'Solo motor', 'Solo batería'], answer: 0 },
        ])},
        { title: 'Tipos de Robots', description: 'Robots industriales, domésticos y educativos', xp: 15, order: 2, activities: JSON.stringify([
          { type: 'quiz', question: '¿Cuál es un ejemplo de robot doméstico?', options: ['Roomba', 'KUKA', 'ATLAS', 'CURIOSITY'], answer: 0 },
        ])},
      ]
    },
    {
      name: 'Partes del Robot', icon: '🔧', order: 4,
      lessons: [
        { title: 'Sensores', description: 'Los ojos y oídos del robot', xp: 10, order: 1, activities: JSON.stringify([
          { type: 'quiz', question: '¿Para qué sirve un sensor ultrasónico?', options: ['Medir distancia', 'Medir temperatura', 'Detectar luz', 'Medir peso'], answer: 0 },
        ])},
        { title: 'Actuadores y Motores', description: 'Los músculos del robot', xp: 10, order: 2, activities: JSON.stringify([
          { type: 'quiz', question: '¿Qué convierte energía eléctrica en movimiento?', options: ['Motor', 'Sensor', 'CPU', 'Batería'], answer: 0 },
        ])},
        { title: 'Controladores', description: 'El cerebro electrónico', xp: 15, order: 3, activities: JSON.stringify([
          { type: 'quiz', question: '¿Qué microcontrolador es popular en educación?', options: ['Arduino', 'Intel Core', 'Raspberry Pi GPU', 'AMD Ryzen'], answer: 0 },
        ])},
      ]
    },
    {
      name: 'Programación', icon: '💻', order: 5,
      lessons: [
        { title: 'Comandos Básicos', description: 'Mueve tu robot con instrucciones simples', xp: 20, order: 1, activities: JSON.stringify([
          { type: 'simulator', grid: 5, commands: ['↑','→','↓','←'], goal: { row: 4, col: 4 }, start: { row: 0, col: 0 } },
        ])},
        { title: 'Secuencias', description: 'Combina comandos para resolver retos', xp: 25, order: 2, activities: JSON.stringify([
          { type: 'quiz', question: '¿Qué es un algoritmo?', options: ['Una secuencia de pasos para resolver un problema', 'Un tipo de robot', 'Un sensor', 'Un motor'], answer: 0 },
        ])},
      ]
    },
  ];

  let totalLessons = 0;
  for (const unitData of unitsData) {
    const unit = await prisma.unit.upsert({
      where:  { id: unitsData.indexOf(unitData) + 1 },
      update: { name: unitData.name, icon: unitData.icon, order: unitData.order },
      create: { name: unitData.name, icon: unitData.icon, order: unitData.order },
    });

    for (const lessonData of unitData.lessons) {
      await prisma.lesson.create({
        data: {
          unitId:      unit.id,
          title:       lessonData.title,
          description: lessonData.description,
          xp:          lessonData.xp,
          order:       lessonData.order,
          activities:  lessonData.activities,
        },
      });
      totalLessons++;
    }
  }
  console.log(`✅ ${unitsData.length} unidades y ${totalLessons} lecciones creadas`);

  // ═══════════════════════════════════════════════════════════════════
  //  MÓDULO ACADÉMICO — TipoUsuario, Datos, Curso, Leccion, etc.
  // ═══════════════════════════════════════════════════════════════════

  async function upsertTipo(nombre, descripcion) {
    const found = await prisma.tipoUsuario.findFirst({ where: { nombre_tipo: nombre } });
    if (found) return found;
    return prisma.tipoUsuario.create({ data: { nombre_tipo: nombre, descripcion } });
  }

  const estudianteTipo = await upsertTipo('Estudiante',      'Usuario estudiante');
  const profesorTipo   = await upsertTipo('Profesor',        'Usuario profesor');
  const adminTipo      = await upsertTipo('Administrador',   'Usuario administrador');
  console.log('✅ Tipos de usuario creados');

  // Admin por defecto
  const adminEmail = 'admin@robokids.com';
  const existingAdmin = await prisma.datos.findUnique({ where: { email: adminEmail } });
  if (!existingAdmin) {
    await prisma.datos.create({
      data: {
        nombre:           'Administrador',
        apellido:         'RoboKids',
        cedula:           'ADMIN-001',
        telefono:         '+573000000000',
        email:            adminEmail,
        genero:           'OTRO',
        fecha_nacimiento: new Date('1990-01-01'),
        id_tipo_usuario:  adminTipo.id_tipo_usuario,
      },
    });
    console.log('✅ Usuario administrador creado (admin@robokids.com)');
  }

  // Profesor de ejemplo
  const ts = Date.now();
  const profesor = await prisma.datos.create({
    data: {
      nombre:           'María',
      apellido:         'Asimov',
      cedula:           `DOC-${ts}`,
      telefono:         '+573211111111',
      email:            `maria.${ts}@robokids.com`,
      genero:           'FEMENINO',
      fecha_nacimiento: new Date('1985-05-10'),
      id_tipo_usuario:  profesorTipo.id_tipo_usuario,
    },
  });

  // Curso académico de ejemplo
  const curso = await prisma.curso.create({
    data: {
      nombre_curso: 'Introducción a Sensores',
      descripcion:  'Curso básico sobre sensores para robots educativos',
      id_profesor:  profesor.id_persona,
    },
  });

  const leccion = await prisma.leccion.create({
    data: {
      id_curso:       curso.id_curso,
      nombre_leccion: 'Sensor Ultrasónico HC-SR04',
      contenido:      'Aprende a conectar y leer un sensor ultrasónico con Arduino.',
    },
  });

  await prisma.quiz.create({
    data: {
      id_leccion:     leccion.id_leccion,
      nombre_quiz:    'Quiz Sensor HC-SR04',
      maximo_puntaje: 100.00,
    },
  });

  console.log('✅ Datos académicos de ejemplo creados');
  console.log('\n🚀 Seed completado correctamente.\n');
}

main()
  .catch((e) => {
    console.error('❌ Error en seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
