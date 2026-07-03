-- CreateEnum
CREATE TYPE "Genero" AS ENUM ('MASCULINO', 'FEMENINO', 'OTRO');

-- CreateTable
CREATE TABLE "users" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT,
    "xp" INTEGER NOT NULL DEFAULT 0,
    "level" INTEGER NOT NULL DEFAULT 1,
    "streak" INTEGER NOT NULL DEFAULT 0,
    "avatar" TEXT,
    "lastVisit" TIMESTAMP(3),
    "childName" TEXT,
    "childAge" INTEGER,
    "childGrade" TEXT,
    "parentName" TEXT,
    "parentWhatsapp" TEXT,
    "photosConsent" BOOLEAN NOT NULL DEFAULT false,
    "doneLessons" TEXT DEFAULT '[]',
    "perfectLessons" TEXT DEFAULT '[]',
    "achievements" TEXT DEFAULT '[]',
    "moduleLinks" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "units" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "icon" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "units_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "lessons" (
    "id" SERIAL NOT NULL,
    "unitId" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "xp" INTEGER NOT NULL DEFAULT 10,
    "order" INTEGER NOT NULL DEFAULT 0,
    "activities" TEXT DEFAULT '[]',

    CONSTRAINT "lessons_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "achievements" (
    "id" SERIAL NOT NULL,
    "key" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "icon" TEXT,
    "xpReward" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "achievements_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tipo_usuario" (
    "id_tipo_usuario" SERIAL NOT NULL,
    "nombre_tipo" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,

    CONSTRAINT "tipo_usuario_pkey" PRIMARY KEY ("id_tipo_usuario")
);

-- CreateTable
CREATE TABLE "datos" (
    "id_persona" BIGSERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "apellido" TEXT NOT NULL,
    "cedula" TEXT NOT NULL,
    "telefono" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "genero" "Genero" NOT NULL,
    "fecha_nacimiento" TIMESTAMP(3) NOT NULL,
    "id_tipo_usuario" INTEGER NOT NULL,

    CONSTRAINT "datos_pkey" PRIMARY KEY ("id_persona")
);

-- CreateTable
CREATE TABLE "curso" (
    "id_curso" SERIAL NOT NULL,
    "nombre_curso" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "id_profesor" BIGINT NOT NULL,

    CONSTRAINT "curso_pkey" PRIMARY KEY ("id_curso")
);

-- CreateTable
CREATE TABLE "requisito_curso" (
    "id_requisito" SERIAL NOT NULL,
    "id_curso" INTEGER NOT NULL,
    "descripcion_requisito" TEXT NOT NULL,

    CONSTRAINT "requisito_curso_pkey" PRIMARY KEY ("id_requisito")
);

-- CreateTable
CREATE TABLE "inscripcion" (
    "id_inscripcion" BIGSERIAL NOT NULL,
    "id_persona" BIGINT NOT NULL,
    "id_curso" INTEGER NOT NULL,
    "fecha_inscripcion" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "inscripcion_pkey" PRIMARY KEY ("id_inscripcion")
);

-- CreateTable
CREATE TABLE "leccion" (
    "id_leccion" SERIAL NOT NULL,
    "id_curso" INTEGER NOT NULL,
    "nombre_leccion" TEXT NOT NULL,
    "contenido" TEXT NOT NULL,

    CONSTRAINT "leccion_pkey" PRIMARY KEY ("id_leccion")
);

-- CreateTable
CREATE TABLE "quiz" (
    "id_quiz" SERIAL NOT NULL,
    "id_leccion" INTEGER NOT NULL,
    "nombre_quiz" TEXT NOT NULL,
    "maximo_puntaje" DECIMAL(5,2) NOT NULL,

    CONSTRAINT "quiz_pkey" PRIMARY KEY ("id_quiz")
);

-- CreateTable
CREATE TABLE "pregunta" (
    "id_pregunta" SERIAL NOT NULL,
    "id_quiz" INTEGER NOT NULL,
    "texto_pregunta" TEXT NOT NULL,
    "tipo_pregunta" TEXT NOT NULL,
    "puntaje_pregunta" DECIMAL(5,2) NOT NULL,
    "respuesta_correcta" TEXT NOT NULL,

    CONSTRAINT "pregunta_pkey" PRIMARY KEY ("id_pregunta")
);

-- CreateTable
CREATE TABLE "evaluacion" (
    "id_evaluacion" BIGSERIAL NOT NULL,
    "id_quiz" INTEGER NOT NULL,
    "id_persona" BIGINT NOT NULL,
    "puntaje_obtenido" DECIMAL(5,2) NOT NULL,

    CONSTRAINT "evaluacion_pkey" PRIMARY KEY ("id_evaluacion")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "achievements_key_key" ON "achievements"("key");

-- CreateIndex
CREATE UNIQUE INDEX "datos_email_key" ON "datos"("email");

-- AddForeignKey
ALTER TABLE "lessons" ADD CONSTRAINT "lessons_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "units"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "datos" ADD CONSTRAINT "datos_id_tipo_usuario_fkey" FOREIGN KEY ("id_tipo_usuario") REFERENCES "tipo_usuario"("id_tipo_usuario") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "curso" ADD CONSTRAINT "curso_id_profesor_fkey" FOREIGN KEY ("id_profesor") REFERENCES "datos"("id_persona") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "requisito_curso" ADD CONSTRAINT "requisito_curso_id_curso_fkey" FOREIGN KEY ("id_curso") REFERENCES "curso"("id_curso") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inscripcion" ADD CONSTRAINT "inscripcion_id_persona_fkey" FOREIGN KEY ("id_persona") REFERENCES "datos"("id_persona") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inscripcion" ADD CONSTRAINT "inscripcion_id_curso_fkey" FOREIGN KEY ("id_curso") REFERENCES "curso"("id_curso") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "leccion" ADD CONSTRAINT "leccion_id_curso_fkey" FOREIGN KEY ("id_curso") REFERENCES "curso"("id_curso") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "quiz" ADD CONSTRAINT "quiz_id_leccion_fkey" FOREIGN KEY ("id_leccion") REFERENCES "leccion"("id_leccion") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pregunta" ADD CONSTRAINT "pregunta_id_quiz_fkey" FOREIGN KEY ("id_quiz") REFERENCES "quiz"("id_quiz") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "evaluacion" ADD CONSTRAINT "evaluacion_id_quiz_fkey" FOREIGN KEY ("id_quiz") REFERENCES "quiz"("id_quiz") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "evaluacion" ADD CONSTRAINT "evaluacion_id_persona_fkey" FOREIGN KEY ("id_persona") REFERENCES "datos"("id_persona") ON DELETE RESTRICT ON UPDATE CASCADE;
