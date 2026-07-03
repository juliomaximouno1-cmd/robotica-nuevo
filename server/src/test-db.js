const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Helper para serializar BigInt a JSON (ya que JSON.stringify no lo soporta de forma nativa)
// Esto es de utilidad crítica para evitar errores TypeError al enviar respuestas en Express.
function serializeBigInt(obj) {
  if (obj === null || obj === undefined) return obj;
  if (typeof obj === 'bigint') return obj.toString();
  if (Array.isArray(obj)) return obj.map(serializeBigInt);
  if (typeof obj === 'object') {
    return Object.fromEntries(
      Object.entries(obj).map(([key, val]) => [key, serializeBigInt(val)])
    );
  }
  return obj;
}

async function main() {
  console.log('--- Probando Conexión de Prisma con MySQL ---');
  
  try {
    // 1. Limpieza opcional para la prueba
    console.log('Verificando base de datos...');

    // 2. Crear un rol de tipo usuario
    console.log('Creando un TipoUsuario de prueba...');
    const tipo = await prisma.tipoUsuario.create({
      data: {
        nombre_tipo: "Estudiante de Robótica",
        descripcion: "Usuario registrado en las lecciones prácticas"
      }
    });
    console.log('Creado TipoUsuario:', serializeBigInt(tipo));

    // 3. Crear datos de persona asociados
    console.log('Creando Datos de Persona...');
    const persona = await prisma.datos.create({
      data: {
        nombre: "Alex",
        apellido: "López",
        cedula: "CED100200",
        telefono: "+573214567890",
        email: `alex.lopez.${Date.now()}@example.com`,
        genero: "MASCULINO",
        fecha_nacimiento: new Date("2010-04-12"),
        id_tipo_usuario: tipo.id_tipo_usuario
      }
    });
    console.log('Persona creada:', serializeBigInt(persona));

    // 4. Crear un Curso asignando al profesor (los profesores también están en la tabla 'datos')
    console.log('Creando un profesor...');
    const profe = await prisma.datos.create({
      data: {
        nombre: "Doctora",
        apellido: "Asimov",
        cedula: "DOC500900",
        telefono: "+57300000000",
        email: `asimov.${Date.now()}@example.com`,
        genero: "FEMENINO",
        fecha_nacimiento: new Date("1980-01-01"),
        id_tipo_usuario: tipo.id_tipo_usuario // usando el mismo tipo_usuario para simplificar
      }
    });

    console.log('Creando Curso...');
    const curso = await prisma.curso.create({
      data: {
        nombre_curso: "Introducción a Sensores",
        descripcion: "Aprende cómo los robots sienten el mundo usando sensores ultrasónicos e infrarrojos.",
        id_profesor: profe.id_persona
      }
    });
    console.log('Curso creado:', serializeBigInt(curso));

    // 5. Crear una Lección
    console.log('Creando Lección...');
    const leccion = await prisma.leccion.create({
      data: {
        id_curso: curso.id_curso,
        nombre_leccion: "Sensor Ultrasónico HC-SR04",
        contenido: "En esta lección conectaremos el sensor ultrasónico y mediremos distancias en centímetros..."
      }
    });
    console.log('Lección creada:', serializeBigInt(leccion));

    // 6. Consultar la información con relaciones
    console.log('\nConsultando Curso con su Profesor y Lecciones...');
    const infoCurso = await prisma.curso.findUnique({
      where: { id_curso: curso.id_curso },
      include: {
        profesor: true,
        lecciones: true
      }
    });
    
    console.log('Información completa del Curso cargada:');
    console.log(JSON.stringify(serializeBigInt(infoCurso), null, 2));

  } catch (error) {
    console.error('❌ Error durante la prueba de conexión:', error);
    console.log('\n👉 Asegúrate de que MySQL esté corriendo, que la base de datos exista y que tu URL de conexión en server/.env sea correcta.');
  } finally {
    await prisma.$disconnect();
  }
}

main();
