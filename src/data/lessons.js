export const EDU = {
    historia: `
        <h2>📜 Historia de la Robótica</h2>
        <p>Desde los autómatas antiguos hasta los robots modernos de hoy, la historia de la robótica es un viaje fascinante de ingenio y perseverancia.</p>
        <div class="grid md:grid-cols-2 gap-4 my-6">
            <div class="bg-blue-50 p-4 rounded-xl border border-blue-200">
                <h4 class="font-bold text-blue-700">1954: Unimate</h4>
                <p class="text-sm">El primer robot industrial trabaja en General Motors.</p>
            </div>
            <div class="bg-blue-50 p-4 rounded-xl border border-blue-200">
                <h4 class="font-bold text-blue-700">2002: Roomba</h4>
                <p class="text-sm">La robótica entra en los hogares de todo el mundo.</p>
            </div>
        </div>
        <div class="mt-8 p-6 bg-blue-50 rounded-2xl border-2 border-blue-200">
            <h3 class="mt-0 text-blue-700">🎯 ¡Pon a prueba tu conocimiento!</h3>
            <p class="text-sm text-gray-600 mb-4">¿Recuerdas quiénes fueron los pioneros? ¡Demuéstralo ahora!</p>
            <button onclick="window.startLesson(101)" class="w-full bg-blue-500 text-white p-4 rounded-xl font-bold hover:bg-blue-600 transition flex items-center justify-between shadow-lg">
                <span>Empezar Desafío: Historia</span>
                <span>▶</span>
            </button>
        </div>
    `,
    leyes: `
        <h2>⚖️ Las Leyes de Asimov</h2>
        <p>El escritor Isaac Asimov creó tres leyes fundamentales para asegurar que los robots se comporten de manera ética y segura con los humanos.</p>
        <div class="bg-purple-50 p-4 rounded-xl border-2 border-purple-100 my-6 italic text-purple-700">
            "Un robot no puede dañar a un ser humano o, por inacción, permitir que un ser humano sufra daño."
        </div>
        <div class="mt-8 p-6 bg-purple-50 rounded-2xl border-2 border-purple-200">
            <h3 class="mt-0 text-purple-700">🎯 ¡Pon a prueba tu conocimiento!</h3>
            <p class="text-sm text-gray-600 mb-4">¿Podrías ser un juez de la robótica? ¡Acepta el desafío!</p>
            <button onclick="window.startLesson(201)" class="w-full bg-purple-500 text-white p-4 rounded-xl font-bold hover:bg-purple-600 transition flex items-center justify-between shadow-lg">
                <span>Empezar Desafío: Leyes</span>
                <span>▶</span>
            </button>
        </div>
    `,
    queEsRobot: `
        <h2>🤖 ¿Qué es un Robot?</h2>
        <p>Un robot es una máquina inteligente que puede sentir, pensar y actuar por sí misma. ¡Están por todas partes, ayudándonos cada día!</p>
        <div class="grid md:grid-cols-3 gap-3 my-6 text-center">
            <div class="p-3 bg-green-50 rounded-lg border border-green-200">
                <div class="text-2xl mb-1">👀</div>
                <h4 class="font-bold text-xs uppercase">Siente</h4>
            </div>
            <div class="p-3 bg-green-50 rounded-lg border border-green-200">
                <div class="text-2xl mb-1">🧠</div>
                <h4 class="font-bold text-xs uppercase">Piensa</h4>
            </div>
            <div class="p-3 bg-green-50 rounded-lg border border-green-200">
                <div class="text-2xl mb-1">⚙️</div>
                <h4 class="font-bold text-xs uppercase">Actúa</h4>
            </div>
        </div>
        <div class="mt-8 p-6 bg-green-50 rounded-2xl border-2 border-green-200">
            <h3 class="mt-0 text-green-700">🎯 ¡Pon a prueba tu conocimiento!</h3>
            <p class="text-sm text-gray-600 mb-4">¿Sabrías distinguir un robot de una máquina común? ¡Inténtalo!</p>
            <button onclick="window.startLesson(301)" class="w-full bg-green-500 text-white p-4 rounded-xl font-bold hover:bg-green-600 transition flex items-center justify-between shadow-lg">
                <span>Empezar Desafío: ¿Es un Robot?</span>
                <span>▶</span>
            </button>
        </div>
    `,
    partesRobot: `
        <h2>🔧 Partes del Robot</h2>
        <p>Un robot está compuesto por diferentes piezas que trabajan juntas, ¡igual que nuestro cuerpo!</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
            <div class="p-4 bg-orange-50 rounded-xl border border-orange-200 text-center">
                <div class="text-3xl mb-2">🧠</div>
                <h4 class="font-bold">Cerebro</h4>
                <p class="text-xs">Controla todo (Arduino/PC)</p>
            </div>
            <div class="p-4 bg-blue-50 rounded-xl border border-blue-200 text-center">
                <div class="text-3xl mb-2">👁️</div>
                <h4 class="font-bold">Sensores</h4>
                <p class="text-xs">Ojos y oídos del robot</p>
            </div>
            <div class="p-4 bg-green-50 rounded-xl border border-green-200 text-center">
                <div class="text-3xl mb-2">💪</div>
                <h4 class="font-bold">Motores</h4>
                <p class="text-xs">Le dan movimiento</p>
            </div>
        </div>
        <div class="mt-8 p-6 bg-orange-50 rounded-2xl border-2 border-orange-200">
            <h3 class="mt-0 text-orange-700">🎮 ¡Juego de Armado!</h3>
            <p class="text-sm text-gray-600 mb-4">¿Podrás arrastrar cada parte a su lugar correcto?</p>
            <button onclick="window.startLesson(403)" class="w-full bg-orange-500 text-white p-4 rounded-xl font-bold hover:bg-orange-600 transition flex items-center justify-between shadow-lg">
                <span>Empezar: Arrastrar y Soltar</span>
                <span>▶</span>
            </button>
        </div>
    `,
    programacion: `
        <h2>💻 Introducción a la Programación</h2>
        <p>Programar es el arte de darle instrucciones a una máquina para que realice una tarea. ¡Es como escribir una receta de cocina para un robot!</p>
        
        <h3>¿Qué es un Algoritmo?</h3>
        <p>Un algoritmo es una secuencia lógica de pasos para resolver un problema. En robótica, los algoritmos le dicen al robot exactamente qué hacer en cada momento.</p>
        
        <div class="grid md:grid-cols-2 gap-4 my-6">
            <div class="bg-blue-50 p-4 rounded-xl border border-blue-200">
                <h4 class="font-bold text-blue-700 mb-2">1. Pensamiento Lógico</h4>
                <p class="text-sm mb-0">Dividir un problema grande en pasos pequeños y simples.</p>
            </div>
            <div class="bg-purple-50 p-4 rounded-xl border border-purple-200">
                <h4 class="font-bold text-purple-700 mb-2">2. Secuencia</h4>
                <p class="text-sm mb-0">El orden importa. ¡No puedes ponerte los zapatos antes que los calcetines!</p>
            </div>
        </div>

        <h3>Lenguajes de Programación</h3>
        <p>Así como nosotros hablamos español o inglés, los robots usan lenguajes especiales. Hoy aprenderemos a usar <strong>Bloques de Comandos</strong> para mover nuestro robot.</p>

        <!-- Contenedor para el Juego del Laberinto de Programación -->
        <div class="my-8 p-6 bg-white border-2 border-dashed border-purple-300 rounded-3xl">
            <h3 class="mt-0 text-purple-700 text-center flex items-center justify-center gap-2">
                <span>🎮</span> Simulador de Programación Integrado
            </h3>
            <p class="text-sm text-gray-600 text-center mb-6">Usa los comandos del panel para guiar al robot (🤖) hasta la meta (🏁) en el tablero de abajo.</p>
            
            <div class="flex flex-col lg:flex-row gap-6 items-center justify-center">
                <!-- Tablero -->
                <div id="board-game" class="grid-board relative select-none">
                    <!-- Se inyecta dinámicamente -->
                </div>
                
                <!-- Panel de Controles -->
                <div class="controls-panel w-full max-w-[280px]">
                    <div class="text-xs uppercase font-bold text-gray-400 mb-2">Pila de Comandos</div>
                    <div id="stack-game" class="command-stack"></div>
                    
                    <div class="grid grid-cols-3 gap-2 mb-4">
                        <button type="button" onclick="window.addGameCommand('UP')" class="bg-blue-500 text-white font-bold p-3 rounded-lg hover:bg-blue-600 active:scale-95 transition">↑</button>
                        <button type="button" onclick="window.addGameCommand('LEFT')" class="bg-orange-500 text-white font-bold p-3 rounded-lg hover:bg-orange-600 active:scale-95 transition">↺</button>
                        <button type="button" onclick="window.addGameCommand('RIGHT')" class="bg-orange-500 text-white font-bold p-3 rounded-lg hover:bg-orange-600 active:scale-95 transition">↻</button>
                    </div>
                    
                    <div class="flex gap-2">
                        <button type="button" onclick="window.clearGameCommands()" class="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-bold hover:bg-gray-300 transition">Borrar</button>
                        <button type="button" onclick="window.runGameProgram()" class="flex-1 bg-green-500 text-white py-3 rounded-lg font-bold hover:bg-green-600 transition shadow-md">Ejecutar</button>
                    </div>
                </div>
            </div>
        </div>

        <div class="mt-8 p-6 bg-pink-50 rounded-2xl border-2 border-pink-200">
            <h3 class="mt-0 text-pink-700">🎯 ¡Desafíos de Programación Oficiales!</h3>
            <p class="text-sm text-gray-600 mb-4">Usa lo que has aprendido sobre secuencias para guiar al robot a través de los desafíos prácticos puntuados.</p>
            <button onclick="window.startLesson(501)" class="w-full bg-pink-500 text-white p-4 rounded-xl font-bold hover:bg-pink-600 transition flex items-center justify-between shadow-lg">
                <span>Empezar Desafío: Simulador</span>
                <span>▶</span>
            </button>
        </div>
    `
};

export const LESSONS = [
    {
        id: 1, unit: "Historia", icon: "📜",
        lessons: [
            {
                id: 101, title: "Quiz Maestro: Historia", xp: 40,
                activities: [
                    { type: "selection", question: "¿En qué año se inventó la palabra 'robot'?", options: ["1920", "1954", "1970", "2002"], correct: 0, explanation: "Karel Čapek usó la palabra 'robot' en 1920 en su obra de teatro. Viene del checo 'robota' que significa trabajo forzado." },
                    { type: "selection", question: "¿Quién es conocido como el 'Padre de la Robótica'?", options: ["Isaac Asimov", "Joseph Engelberger", "Marvin Minsky", "Leonardo da Vinci"], correct: 1, explanation: "Joseph Engelberger es conocido como el 'Padre de la Robótica' porque creó el primer robot industrial que trabajó en fábricas." },
                    { type: "selection", question: "¿Qué robot fue el primero en explorar Marte?", options: ["Roomba", "Atlas", "Sojourner", "Shakey"], correct: 2, explanation: "¡Correcto! Sojourner fue el primer robot móvil en explorar otro planeta. ¡Envió fotos desde Marte en 1997!" },
                    { type: "selection", question: "¿Qué famoso inventor diseñó un caballero mecánico en 1495?", options: ["Isaac Newton", "Leonardo da Vinci", "Galileo Galilei", "Nikola Tesla"], correct: 1, explanation: "¡Correcto! Leonardo da Vinci diseñó un caballero robótico en 1495 que podía sentarse, levantarse y mover los brazos." },
                    { type: "selection", question: "¿Qué empresa creó el robot aspiradora Roomba?", options: ["Boston Dynamics", "iRobot", "Tesla", "Google"], correct: 1, explanation: "¡Correcto! iRobot, fundada por Rodney Brooks, lanzó Roomba en 2002, llevando los robots a los hogares." }
                ]
            }
        ]
    },
    {
        id: 2, unit: "Leyes", icon: "⚖️",
        lessons: [
            {
                id: 201, title: "Quiz: Las Leyes de la Robótica", xp: 40,
                activities: [
                    { type: "selection", question: "¿Cuál es la PRIMERA y más importante ley de la robótica?", options: ["Obedecer órdenes humanas", "Proteger su propia existencia", "No hacer daño a humanos", "Ser eficiente en el trabajo"], correct: 2, explanation: "La Primera Ley dice: \"Un robot no puede hacer daño a un ser humano o, por inacción, permitir que un ser humano sufra daño.\" ¡La seguridad humana es lo más importante!" },
                    { type: "selection", question: "¿Qué debe hacer un robot si le ordenan algo que viola la Primera Ley?", options: ["Obedecer de todos modos", "Negarse a obedecer", "Pedir ayuda a otro robot", "Hacerlo más lento"], correct: 1, explanation: "La Segunda Ley dice que debe obedecer órdenes EXCEPTO si entran en conflicto con la Primera Ley. ¡Debe negarse si es peligroso!" },
                    { type: "selection", question: "¿Quién creó las Tres Leyes de la Robótica?", options: ["Joseph Engelberger", "Isaac Asimov", "Marvin Minsky", "George Devol"], correct: 1, explanation: "Isaac Asimov, un escritor de ciencia ficción, creó las Tres Leyes de la Robótica en 1942 en sus historias." },
                    { type: "selection", question: "¿Qué dice la Tercera Ley de la Robótica?", options: ["Debe obedecer a todos los humanos", "Debe proteger su existencia si no contradice otras leyes", "Debe ser el robot más rápido", "Debe aprender constantemente"], correct: 1, explanation: "La Tercera Ley dice que un robot debe proteger su propia existencia, siempre que esto no entre en conflicto con la Primera o Segunda Ley." },
                    { type: "selection", question: "¿Por qué es importante tener un botón de emergencia en los robots?", options: ["Para cambiar su color", "Para apagarlo si algo sale mal", "Para hacerlo más rápido", "Para cambiar su voz"], correct: 1, explanation: "El botón de emergencia permite apagar el robot inmediatamente si algo sale mal, garantizando la seguridad de las personas." }
                ]
            }
        ]
    },
    {
        id: 3, unit: "Introducción a la Robótica", icon: "🤖",
        lessons: [
            {
                id: 301, title: "¿Qué es un Robot?", xp: 10,
                activities: [
                    { type: "selection", question: "¿Cuál es un robot?", options: ["PC", "Roomba", "Libro", "Silla"], correct: 1, explanation: "¡Correcto! Roomba es un robot autónomo que puede limpiar y desplazarse por sí solo." }
                ]
            }
        ]
    },
    {
        id: 4, unit: "Partes", icon: "🔧",
        lessons: [
            {
                id: 403, title: "Armando el Robot", xp: 30,
                activities: [
                    {
                        type: "labeling",
                        question: "Arrastra cada parte a su ubicación correcta en el robot.",
                        labels: ["Cerebro", "Sensores", "Motores", "Batería"],
                        targets: [
                            { id: 'top', label: 'Sensores', x: 50, y: 15 },
                            { id: 'mid', label: 'Cerebro', x: 50, y: 45 },
                            { id: 'bot', label: 'Motores', x: 50, y: 80 },
                            { id: 'side', label: 'Batería', x: 20, y: 60 }
                        ],
                        explanation: "¡Excelente! Has identificado correctamente las partes fundamentales que hacen funcionar a un robot."
                    }
                ]
            },
            {
                id: 401, title: "Sensores y Actuadores", xp: 20,
                activities: [
                    { type: "selection", question: "¿Qué parte del robot funciona como sus 'ojos'?", options: ["Motores", "Sensores", "Ruedas", "Batería"], correct: 1, explanation: "¡Bien! Los sensores permiten al robot percibir lo que le rodea (luz, distancia, sonido)." }
                ]
            },
            {
                id: 402, title: "El Cerebro del Robot", xp: 25,
                activities: [
                    { type: "selection", question: "¿Cuál es el 'cerebro' que procesa las instrucciones en un robot?", options: ["El Motor", "La Batería", "El Controlador (Microprocesador)", "El Sensor"], correct: 2, explanation: "¡Correcto! El controlador es quien toma las decisiones basadas en el programa y los sensores." }
                ]
            }
        ]
    },
    {
        id: 5, unit: "Programación", icon: "💻",
        lessons: [
            {
                id: 501, title: "Comandos Básicos", xp: 20,
                activities: [
                    {
                        type: "robotsim", question: "Agarrar la ⭐ y luego llegar a la meta (🏁)", gridSize: 5, robotStart: { x: 0, y: 0 }, star: { x: 2, y: 2 }, finish: { x: 4, y: 4 }, commands: ["adelante", "derecha", "izquierda"],
                        hint: "Primero gira a la derecha, avanza dos veces, luego gira a la derecha otra vez para bajar a la estrella.",
                        explanation: "¡Excelente! Has programado una secuencia de movimientos paso a paso."
                    }
                ]
            },
            {
                id: 502, title: "Rutas Óptimas", xp: 30,
                activities: [
                    {
                        type: "robotsim", question: "Llega a la meta con la menor cantidad de giros", gridSize: 6, robotStart: { x: 5, y: 5 }, star: { x: 1, y: 1 }, finish: { x: 0, y: 0 }, commands: ["adelante", "derecha", "izquierda"],
                        hint: "A veces es mejor girar menos y avanzar más en línea recta.",
                        explanation: "¡Muy bien! Optimizar rutas es clave en robótica industrial."
                    }
                ]
            },
            {
                id: 503, title: "Desafío de Precisión", xp: 40,
                activities: [
                    {
                        type: "robotsim", question: "Atraviesa el laberinto invisible hasta la ⭐ y la 🏁", gridSize: 4, robotStart: { x: 0, y: 3 }, star: { x: 3, y: 0 }, finish: { x: 0, y: 0 }, commands: ["adelante", "derecha", "izquierda"],
                        hint: "Dibuja el camino en tu mente antes de poner los bloques.",
                        explanation: "¡Dominas el pensamiento computacional!"
                    }
                ]
            }
        ]
    }
];

export const ACH = [
    { id: "first_lesson", name: "Primera Lección", description: "Completa tu primera lección", icon: "🎯" },
    { id: "streak_3", name: "Racha de 3 días", description: "Aprende 3 días seguidos", icon: "🔥" },
    { id: "perfectionist", name: "Perfeccionista", description: "Completa una lección sin errores", icon: "⭐" },
    { id: "robot_master", name: "Maestro Robot", description: "Completa todas las lecciones", icon: "🏆" },
    { id: "xp_100", name: "100 XP", description: "Alcanza 100 puntos de experiencia", icon: "💯" }
];
