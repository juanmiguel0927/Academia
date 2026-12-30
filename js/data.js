/* ==========================================================================
   Datos estructurados de la Academia y Smart Music Lab (34 herramientas)
   ========================================================================== */

window.ACADEMIA_DATA = {
    config: {
        // Cambia este número por tu WhatsApp real (código de país + número sin espacios ni +)
        whatsappNumber: "573004916648",
        email: "juanmiguel0927@gmail.com"
    },

    // Muestra audiovisual en Inicio: pega tu youtubeId (ej: "dQw4w9WgXcQ") para activar el reproductor embebido
    showcase: [
        {
            title: "Interpretación & Composición",
            badge: "Guitarra & Arreglos",
            badgeColor: "amber",
            desc: "Explora cómo la técnica instrumental, el contrapunto y la armonía moderna convergen en obras y arreglos originales.",
            youtubeId: "",
            fallbackAction: "contacto",
            fallbackLabel: "Solicitar muestra en sesión →",
            icon: "🎸",
            gradient: "from-amber-500 to-orange-600"
        },
        {
            title: "Recorrido por Smart Music Lab",
            badge: "Tecnología Educativa",
            badgeColor: "indigo",
            desc: "Descubre en acción herramientas como OpusLab 3.0, Formar Oído Pro y Barry Harris aplicadas al estudio diario.",
            youtubeId: "",
            fallbackAction: "recursos",
            fallbackLabel: "Probar las 34 herramientas →",
            icon: "🧪",
            gradient: "from-indigo-500 to-violet-600"
        }
    ],

    studyPlans: [
        {
            title: "Sesión Diagnóstica",
            badge: "Primer paso",
            badgeColor: "emerald",
            gradient: "from-emerald-500 to-teal-500",
            icon: "🧭",
            freq: "1 sesión individual • 45–60 min",
            desc: "Evaluamos tu nivel técnico, auditivo y teórico para trazar una hoja de ruta clara y personalizada.",
            highlights: [
                "Diagnóstico musical completo",
                "Definición de nivel y repertorio",
                "Demostración guiada de Smart Music Lab"
            ]
        },
        {
            title: "Plan Mensual",
            badge: "Más popular",
            badgeColor: "indigo",
            gradient: "from-indigo-500 to-violet-600",
            icon: "📅",
            freq: "4 clases al mes • 1-a-1 semanal",
            desc: "Progreso constante con seguimiento semanal, material de estudio y rutinas interactivas entre clases.",
            highlights: [
                "4 sesiones personalizadas en vivo",
                "Acceso guiado a las 34 apps del Lab",
                "Seguimiento y material en PDF / partitura"
            ]
        },
        {
            title: "Intensivo Admisión",
            badge: "Objetivo universitario",
            badgeColor: "rose",
            gradient: "from-rose-500 to-amber-500",
            icon: "🎓",
            freq: "8 clases al mes • Simulacros",
            desc: "Entrenamiento enfocado en superar pruebas de ingreso a conservatorios y facultades de música.",
            highlights: [
                "Simulacros de solfeo, dictado y teoría",
                "Preparación de repertorio y audición",
                "Corrección detallada de armonía y técnica"
            ]
        }
    ],

    levels: [
        {
            number: "01",
            title: "Iniciación",
            subtitle: "De cero a leer, escuchar y tocar con seguridad real",
            badge: "Ideal para comenzar",
            badgeColor: "emerald",
            gradient: "from-emerald-500 to-teal-500",
            ring: "ring-emerald-500/20",
            accentBg: "bg-emerald-50 dark:bg-emerald-500/10",
            accentText: "text-emerald-700 dark:text-emerald-300",
            iconSvg: `<svg class="w-7 h-7" viewBox="0 0 24 24" fill="none"><path d="M12 22V11" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M12 13C12 8.5 15.5 5 20 5C20 9.5 16.5 13 12 13Z" fill="#A7F3D0"/><path d="M12 11C12 7.2 9.2 4 5 4C5 8.2 8.2 11 12 11Z" fill="#FEF08A"/></svg>`,
            idealFor: "Estudiantes sin experiencia previa o autodidactas que quieren corregir bases y avanzar con método.",
            desc: "Construimos tus pilares musicales desde el primer día sin rodeos innecesarios: lectura clara, coordinación motriz, sentido del pulso y comprensión auditiva real.",
            outcomes: [
                "Decodificación de gramática musical esencial y lectura rítmica-melódica fluida.",
                "Desarrollo de técnica instrumental sana, postura y coordinación motriz desde cero.",
                "Entrenamiento auditivo inicial para reconocer alturas, intervalos y compases.",
                "Práctica guiada con Metrónomo, Solfeo y Notas del Mástil en Smart Music Lab."
            ],
            cta: "Empezar en Iniciación"
        },
        {
            number: "02",
            title: "Básico",
            subtitle: "Domina la armonía funcional y entiende lo que tocas",
            badge: "Más elegido",
            badgeColor: "indigo",
            gradient: "from-indigo-500 to-blue-600",
            ring: "ring-indigo-500/20",
            accentBg: "bg-indigo-50 dark:bg-indigo-500/10",
            accentText: "text-indigo-700 dark:text-indigo-300",
            iconSvg: `<svg class="w-7 h-7" viewBox="0 0 24 24" fill="none"><path d="M9 18V6.5L20 4V15.5" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="2.5" fill="#FDE047"/><circle cx="17.5" cy="15.5" r="2.5" fill="#93C5FD"/></svg>`,
            idealFor: "Músicos en formación que ya tocan o leen lo básico, pero sienten un techo al analizar o crear.",
            desc: "Conectamos la teoría directamente con tu instrumento. Dejarás de memorizar fórmulas sueltas para comprender la lógica armónica que gobierna el repertorio clásico y moderno.",
            outcomes: [
                "Construcción y encadenamiento de acordes, escalas y progresiones funcionales.",
                "Lectura a primera vista y precisión en subdivisiones rítmicas aplicadas.",
                "Análisis estructural de obras y canciones para aprender repertorio el doble de rápido.",
                "Entrenamiento interactivo con Formar Oído Pro, Desarrollo de Acordes y Lectura a 1ra Vista."
            ],
            cta: "Reservar nivel Básico"
        },
        {
            number: "03",
            title: "Intermedio",
            subtitle: "Expande tu lenguaje creativo, improvisación y arreglos",
            badge: "Alto impacto",
            badgeColor: "amber",
            gradient: "from-amber-500 to-orange-500",
            ring: "ring-amber-500/20",
            accentBg: "bg-amber-50 dark:bg-amber-500/10",
            accentText: "text-amber-800 dark:text-amber-300",
            iconSvg: `<svg class="w-7 h-7" viewBox="0 0 24 24" fill="none"><path d="M13 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13 2Z" fill="#FEF08A" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
            idealFor: "Intérpretes, arreglistas y estudiantes avanzados listos para dominar armonía moderna, jazz y composición.",
            desc: "Rompe los patrones repetitivos. Exploramos sonoridades modales, rearmonización, conducción de voces sofisticada e improvisación con herramientas algorítmicas exclusivas.",
            outcomes: [
                "Armonía moderna, escalas modales, menor melódica y sistema Barry Harris.",
                "Técnicas de arreglos (Bloques Armónicos 4-way closed) y contrapunto aplicado.",
                "Improvisación consciente sobre tensiones, resoluciones blues y lenguaje de jazz.",
                "Acceso completo a OpusLab, Navegación Modal y Laboratorio de Jazz."
            ],
            cta: "Impulsar mi nivel Intermedio"
        },
        {
            number: "04",
            title: "Avanzado",
            subtitle: "Maestría, composición contemporánea y admisión universitaria",
            badge: "Mentoría Pro",
            badgeColor: "rose",
            gradient: "from-rose-500 to-fuchsia-600",
            ring: "ring-rose-500/20",
            accentBg: "bg-rose-50 dark:bg-rose-500/10",
            accentText: "text-rose-700 dark:text-rose-300",
            iconSvg: `<svg class="w-7 h-7" viewBox="0 0 24 24" fill="none"><path d="M4 17L6 7L12 12L18 7L20 17H4Z" fill="#FDE047" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><path d="M5 20H19" stroke="#FBCFE8" stroke-width="2.2" stroke-linecap="round"/></svg>`,
            idealFor: "Aspirantes a conservatorios/universidades, compositores y músicos profesionales en proyectos de alto nivel.",
            desc: "Acompañamiento personalizado de nivel universitario. Preparamos exámenes de admisión exigentes, portafolios de composición, orquestación profesional y lenguaje propio.",
            outcomes: [
                "Preparación intensiva para exámenes teóricos, auditivos e instrumentales de admisión.",
                "Composición contemporánea: Teoría Neo-Riemanniana, serialismo, isorritmia y Bartók.",
                "Orquestación, arreglos complejos y notación digital con estándares editoriales.",
                "Dominio total de OpusLab 3.0 y mentoría directa sobre tus obras o repertorio."
            ],
            cta: "Aplicar a Mentoría Avanzada"
        }
    ],

    quiz: [
        {
            step: 1,
            question: "¿Cuál es tu experiencia musical actual?",
            options: [
                { label: "Empiezo desde cero o casi cero", desc: "Quiero bases claras desde el primer día", score: 1, icon: "🌱" },
                { label: "Toco o leo lo básico", desc: "Conozco acordes/escalas iniciales, pero quiero entenderlos bien", score: 2, icon: "🎵" },
                { label: "Nivel intermedio / empírico", desc: "Toco repertorio y quiero dominar armonía moderna o jazz", score: 3, icon: "⚡" },
                { label: "Nivel avanzado / universitario", desc: "Busco admisión, composición contemporánea u orquestación", score: 4, icon: "🎓" }
            ]
        },
        {
            step: 2,
            question: "¿Cuál es tu objetivo principal en los próximos meses?",
            options: [
                { label: "Leer partituras y desarrollar técnica base", desc: "Solfeo, ritmo y coordinación sólida", score: 1, icon: "📘" },
                { label: "Comprender armonía y tocar con criterio", desc: "Analizar canciones y entrenar el oído funcional", score: 2, icon: "🎹" },
                { label: "Improvisar, rearmonizar y crear arreglos", desc: "Lenguaje de jazz, modos y bloques armónicos", score: 3, icon: "🎷" },
                { label: "Pasar examen de admisión o proyecto pro", desc: "Portafolio, orquestación y teoría de vanguardia", score: 4, icon: "🏆" }
            ]
        },
        {
            step: 3,
            question: "¿En qué modalidad te gustaría tomar tus clases?",
            options: [
                { label: "Virtual 1-a-1 (Desde cualquier país)", desc: "Sesiones en vivo con pantalla interactiva y apps", modality: "Virtual Global", icon: "🌎" },
                { label: "Presencial (Barranquilla)", desc: "Acompañamiento directo en estudio", modality: "Presencial Barranquilla", icon: "📍" },
                { label: "Modalidad híbrida / flexible", desc: "Combinar sesiones según mi disponibilidad", modality: "Híbrida / Flexible", icon: "✨" }
            ]
        }
    ],

    testimonials: [
        {
            name: "Andrés Felipe M.",
            role: "Admitido a Licenciatura en Música",
            level: "Avanzado",
            badgeColor: "rose",
            quote: "Llegué con vacíos en entrenamiento auditivo y armonía. Con las clases y Formar Oído Pro logré aprobar mi examen de admisión universitaria con puntaje sobresaliente."
        },
        {
            name: "Camila R.",
            role: "Guitarrista y Compositora",
            level: "Intermedio",
            badgeColor: "amber",
            quote: "El enfoque lógico cambia todo. Usar OpusLab y Barry Harris junto con las explicaciones de Juan Miguel hizo que la improvisación y los arreglos por fin tuvieran sentido."
        },
        {
            name: "Sebastián G.",
            role: "Estudiante desde cero (Virtual)",
            level: "Iniciación",
            badgeColor: "emerald",
            quote: "Pensé que leer partituras sería imposible para mí. En pocas semanas ya entendía el ritmo, ubicaba notas en el mástil y practicaba todos los días con las apps."
        }
    ],

    faqs: [
        {
            q: "¿Necesito tener conocimientos previos o instrumento para empezar?",
            a: "No necesitas conocimientos previos para el nivel de Iniciación. Si aún no tienes instrumento, en la sesión de orientación te guío para elegir el más adecuado según tu objetivo y presupuesto."
        },
        {
            q: "¿Cómo funcionan las clases virtuales?",
            a: "Son sesiones 1-a-1 en vivo con audio de alta claridad, partituras interactivas en pantalla y ejercicios prácticos usando Smart Music Lab en tiempo real, disponibles desde cualquier país."
        },
        {
            q: "¿El acceso a las 34 herramientas de Smart Music Lab tiene costo adicional?",
            a: "No. Todos los estudiantes activos cuentan con acceso guiado al ecosistema Smart Music Lab y a rutinas diseñadas específicamente para su nivel."
        },
        {
            q: "¿Los horarios son flexibles?",
            a: "Sí. Coordinamos el horario según tu zona horaria y disponibilidad semanal (estudio o trabajo), con opción de reagendar con aviso previo."
        },
        {
            q: "¿Preparan específicamente para exámenes de admisión universitaria?",
            a: "Sí. Diseñamos un plan intensivo enfocado en los requisitos exactos de la universidad a la que aspiras: solfeo, dictado auditivo, teoría, armonía y repertorio instrumental."
        }
    ],

    specialties: [
        { label: "Armonía", icon: "🎹", featured: false },
        { label: "Contrapunto", icon: "🎼", featured: false },
        { label: "Orquestación", icon: "🎻", featured: false },
        { label: "Análisis", icon: "🔬", featured: false },
        { label: "Composición", icon: "✒️", featured: false },
        { label: "Arreglos", icon: "🎛️", featured: false },
        { label: "Guitarra Clásica o Jazz", icon: "🎸", featured: false },
        { label: "Notación Digital", icon: "💻", featured: false },
        { label: "Teoría", icon: "📘", featured: false },
        { label: "Admisión Universitaria", icon: "🎓", featured: true }
    ],

    resources: {
        "Teoría & Composición": {
            icon: "🎼",
            subtitle: "Suites algorítmicas, conducción de voces, serialismo y análisis armónico avanzado.",
            badgeColor: "indigo",
            iconGradient: "from-indigo-500 to-violet-600",
            tabActive: "from-indigo-600 to-violet-600",
            apps: [
                { title: "OpusLab 3.0", url: "https://juanmiguel0927.github.io/OpusLab3.0/", desc: "Suite expandida con nuevas herramientas algorítmicas y de análisis avanzado para composición contemporánea.", icon: "🚀", tag: "Nuevo", level: "Avanzado" },
                { title: "OpusLab 2.0", url: "https://juanmiguel0927.github.io/OpusLab2.0/", desc: "Métricas, armónicos de guitarra, escalas modales y funcionalidad según Schoenberg.", icon: "📐", level: "Intermedio" },
                { title: "OpusLab", url: "https://juanmiguel0927.github.io/OpusLab/", desc: "Suite técnica avanzada: recursos de Bartók, desarrollo de acordes, contrapunto trocable y generadores.", icon: "🔬", level: "Avanzado" },
                { title: "Desarrollo de Acordes", url: "https://juanmiguel0927.github.io/DesarrolloDeAcordes/", desc: "Explora la construcción, expansión y conducción de voces en acordes para composición y arreglos.", icon: "🎶", level: "Básico" },
                { title: "Bloques Armónicos", url: "https://juanmiguel0927.github.io/BloqueArmonicoPro/", desc: "Automatiza la técnica 4-way closed para arreglos melódicos profesionales.", icon: "🎹", level: "Intermedio" },
                { title: "Teoría Neo-Riemanniana", url: "https://juanmiguel0927.github.io/TeoriaNeo-Riemanniana/", desc: "Analiza transformaciones cromáticas entre tríadas para composición moderna.", icon: "🔄", level: "Avanzado" },
                { title: "Generador Dodecafónico", url: "https://juanmiguel0927.github.io/GeneradorDodecafonico/", desc: "Crea series de 12 tonos con matrices de permutación.", icon: "🔢", level: "Avanzado" },
                { title: "Isorritmia", url: "https://juanmiguel0927.github.io/GeneradorDeIsorritmia/", desc: "Genera estructuras rítmicas basadas en Color y Talea.", icon: "⚙️", level: "Avanzado" },
                { title: "Navegación Modal", url: "https://juanmiguel0927.github.io/NavegacionModal/", desc: "Guía para transitar entre los modos griegos y sus distancias.", icon: "🗺️", level: "Intermedio" },
                { title: "Duración Pro", url: "https://juanmiguel0927.github.io/DuracionMusicalPro/", desc: "Calculadora técnica para sincronizar efectos según el BPM.", icon: "⏱️", level: "Básico" }
            ]
        },
        "Jazz & Impro": {
            icon: "🎷",
            subtitle: "Lenguaje bebop, escalas alteradas, voicings modales y resoluciones de blues y jazz.",
            badgeColor: "amber",
            iconGradient: "from-amber-400 to-orange-500",
            tabActive: "from-amber-500 to-orange-500",
            apps: [
                { title: "Barry Harris", url: "https://juanmiguel0927.github.io/BarryHarrisArmonia/", desc: "Sistema Sixth Diminished y escalas de 8 notas bop.", icon: "🎹", level: "Intermedio" },
                { title: "Laboratorio Jazz", url: "https://juanmiguel0927.github.io/LaboratorioLenguajeDeJazz/", desc: "Entrena con secuencias de licks y fraseos clásicos.", icon: "🎷", level: "Intermedio" },
                { title: "Modos", url: "https://juanmiguel0927.github.io/LaboratorioDeModos/", desc: "Visualizador de escalas modales para experimentar sonoridades.", icon: "🎨", level: "Básico" },
                { title: "Menor Melódica", url: "https://juanmiguel0927.github.io/MenorMelodico/", desc: "Aplicaciones de la escala menor melódica sobre acordes alterados.", icon: "🌑", level: "Avanzado" },
                { title: "Resoluciones Blues", url: "https://juanmiguel0927.github.io/ResolucionesBlues/", desc: "Domina la tensión-relajación en Blues y Jazz.", icon: "🎸", level: "Básico" },
                { title: "Pentatónicas", url: "https://juanmiguel0927.github.io/Pentatonicas/", desc: "Escalas pentatónicas sobre cambios de acordes sofisticados.", icon: "🖐️", level: "Intermedio" },
                { title: "GMC", url: "https://juanmiguel0927.github.io/GMC/", desc: "Método Goodrick para navegar con voicings modales.", icon: "📖", level: "Avanzado" }
            ]
        },
        "Entrenamiento": {
            icon: "🧠",
            subtitle: "Oído funcional, solfeo, precisión polirrítmica, lectura a primera vista y dominio del mástil.",
            badgeColor: "emerald",
            iconGradient: "from-emerald-400 to-teal-600",
            tabActive: "from-emerald-500 to-teal-600",
            apps: [
                { title: "Metrónomo", url: "https://juanmiguel0927.github.io/Metronomo/", desc: "Control de tempo y precisión rítmica básica para práctica instrumental.", icon: "🎛️", level: "Iniciación" },
                { title: "Formar Oído Pro", url: "https://juanmiguel0927.github.io/FormarOidoPro/", desc: "Reconocer grados armónicos y melodías de forma funcional.", icon: "👂", level: "Básico" },
                { title: "Laboratorio Rítmico", url: "https://juanmiguel0927.github.io/Ritmo/", desc: "Precisión en polirritmias y métricas complejas.", icon: "🥁", level: "Intermedio" },
                { title: "Notas del Mástil", url: "https://juanmiguel0927.github.io/Mastil/", desc: "Memoriza el diapasón de la guitarra sin el instrumento.", icon: "🗺️", level: "Iniciación" },
                { title: "Ritmo y Metro", url: "https://juanmiguel0927.github.io/Ritmo-Metro/", desc: "Conceptos teóricos sobre el ritmo, asimetrías y desplazamientos métricos.", icon: "⌚", level: "Intermedio" },
                { title: "Lectura a 1ra Vista", url: "https://juanmiguel0927.github.io/LecturaAPrimeraVista/", desc: "Algoritmos de visualización por bloques para guitarra.", icon: "📄", level: "Básico" },
                { title: "Caligrafía", url: "https://juanmiguel0927.github.io/Caligrafia/", desc: "Escritura cursiva e imprenta con dibujo rítmico motriz.", icon: "✍️", level: "Iniciación" },
                { title: "Lectura Rápida", url: "https://juanmiguel0927.github.io/LecturaRapida/", desc: "Procesa información textual y partituras a gran velocidad.", icon: "⚡", level: "Básico" },
                { title: "Solfeo", url: "https://juanmiguel0927.github.io/Solfeo/", desc: "Entrenamiento vocal y auditivo para la lectura entonada de partituras.", icon: "🎤", level: "Iniciación" }
            ]
        },
        "Gestión": {
            icon: "📁",
            subtitle: "Recursos académicos de consulta y proyección profesional para músicos.",
            badgeColor: "sky",
            iconGradient: "from-sky-400 to-blue-600",
            tabActive: "from-sky-500 to-blue-600",
            apps: [
                { title: "CV Interactivo", url: "https://juanmiguel0927.github.io/CurriculumVitae/", desc: "Presenta tu trayectoria de forma moderna e integrada.", icon: "💼", level: "Todos" },
                { title: "Bibliografía", url: "https://juanmiguel0927.github.io/Bibliografia/", desc: "Acceso curado a tratados esenciales para estudio profundo.", icon: "📚", level: "Todos" }
            ]
        },
        "Billar": {
            icon: "🎱",
            subtitle: "Precisión geométrica, cálculo de trayectorias y entrenamiento técnico.",
            badgeColor: "rose",
            iconGradient: "from-rose-500 to-pink-600",
            tabActive: "from-rose-500 to-pink-600",
            apps: [
                { title: "Tiro Maestro", url: "https://juanmiguel0927.github.io/TiroMaestro/", desc: "Suite integral: Examen, Técnica, Entrenamientos y Sistema de diamantes.", icon: "🎱", level: "Todos" }
            ]
        },
        "Vida": {
            icon: "🌟",
            subtitle: "Bienestar, finanzas personales, hábitos y aprendizaje cotidiano para artistas independientes.",
            badgeColor: "violet",
            iconGradient: "from-fuchsia-500 to-purple-600",
            tabActive: "from-fuchsia-500 to-purple-600",
            apps: [
                { title: "Piloto", url: "https://juanmiguel0927.github.io/Piloto/", desc: "Audiolibros y recursos de aprendizaje auditivo.", icon: "✈️", level: "Todos" },
                { title: "Finanzas", url: "https://juanmiguel0927.github.io/Finanzas/", desc: "Control de ingresos y egresos para músicos independientes.", icon: "💰", level: "Todos" },
                { title: "Ahorro Flex", url: "https://juanmiguel0927.github.io/AhorroFlex/", desc: "Planificador dinámico para alcanzar metas financieras.", icon: "🐷", level: "Todos" },
                { title: "Lunea", url: "https://juanmiguel0927.github.io/Lunea/", desc: "Diario de seguimiento biológico para bienestar.", icon: "🌙", level: "Todos" },
                { title: "Gastronomía", url: "https://juanmiguel0927.github.io/Gastronomia/", desc: "Recetario interactivo con dulces, fritos y asados.", icon: "🍽️", level: "Todos" }
            ]
        }
    },

    countries: [
        { name: "Colombia", code: "+57", flag: "🇨🇴" },
        { name: "México", code: "+52", flag: "🇲🇽" },
        { name: "Argentina", code: "+54", flag: "🇦🇷" },
        { name: "España", code: "+34", flag: "🇪🇸" },
        { name: "Chile", code: "+56", flag: "🇨🇱" },
        { name: "Perú", code: "+51", flag: "🇵🇪" },
        { name: "Ecuador", code: "+593", flag: "🇪🇨" },
        { name: "EE.UU.", code: "+1", flag: "🇺🇸" },
        { name: "Venezuela", code: "+58", flag: "🇻🇪" },
        { name: "Panamá", code: "+507", flag: "🇵🇦" }
    ]
};
