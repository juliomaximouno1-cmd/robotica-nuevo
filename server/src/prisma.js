// Singleton PrismaClient — compartido por todas las rutas del servidor.
// Crear una instancia por archivo genera múltiples conexiones al pool
// de PostgreSQL y warnings de Prisma. Este módulo garantiza una sola instancia.

const { PrismaClient } = require('@prisma/client');

const globalForPrisma = globalThis;

const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development'
      ? ['warn', 'error']
      : ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

module.exports = prisma;
