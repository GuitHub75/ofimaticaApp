export type ResourceType = 'docx' | 'xlsx' | 'pdf' | 'csv' | 'doc' | 'pptx' | 'xls';

export interface Resource {
  name: string;
  href: string;
  type: ResourceType;
  description?: string;
}

export interface Lesson {
  slug: string;
  number: number;
  title: string;
  subtitle: string;
  summary: string;
  objectives: string[];
  topics: string[];
  durationMin: number;
  kind: 'clase' | 'examen' | 'practica' | 'contenido' | 'evaluacion';
  htmlPath: string;
  resources: Resource[];
  interactive?: boolean;
}

export interface Module {
  slug: string;
  number: number;
  title: string;
  tool: string;
  tagline: string;
  description: string;
  color: 'cmd' | 'word' | 'access' | 'excel' | 'powerpoint';
  accent: string;
  accentDark: string;
  icon: string;
  lessons: Lesson[];
}

export const modules: Module[] = [
  {
    slug: 'modulo-1-cmd',
    number: 1,
    title: 'Línea de Comandos',
    tool: 'Símbolo del Sistema (CMD)',
    tagline: 'Domina la terminal de Windows',
    description:
      'Aprende a comunicarte directamente con tu sistema operativo. La terminal es una habilidad fundamental que abre la puerta al pensamiento técnico, la automatización y el desarrollo.',
    color: 'cmd',
    accent: '#39d353',
    accentDark: '#0f7d2c',
    icon: 'Terminal',
    lessons: [
      {
        slug: 'introduccion-cmd',
        number: 1,
        title: 'Introducción al Símbolo del Sistema',
        subtitle: 'CMD Explorer — aprende la terminal paso a paso',
        summary:
          'Una clase interactiva con simulador, ejemplos visuales y mini evaluación para dominar los comandos esenciales de Windows.',
        objectives: [
          'Comprender qué es el CMD y para qué sirve',
          'Ejecutar comandos básicos con confianza',
          'Navegar el sistema de archivos desde la terminal',
          'Resolver tareas prácticas sin ratón',
        ],
        topics: [
          '¿Qué es el CMD?',
          'Comandos básicos (dir, cd, mkdir, copy)',
          'Terminal interactiva',
          'Práctica guiada',
          'Mini evaluación',
        ],
        durationMin: 60,
        kind: 'clase',
        htmlPath: '/clases/Modulo1/CMD.html',
        resources: [],
        interactive: true,
      },
    ],
  },
  {
    slug: 'modulo-2-word',
    number: 2,
    title: 'Procesador de Texto',
    tool: 'Microsoft Word',
    tagline: 'Documentos profesionales de principio a fin',
    description:
      'Pasa de escribir texto plano a crear documentos profesionales: estilos, referencias, combinación de correspondencia y trabajo colaborativo. Todo lo que necesitas para producir entregables de calidad.',
    color: 'word',
    accent: '#2b7cd3',
    accentDark: '#1e5fa8',
    icon: 'FileText',
    lessons: [
      {
        slug: 'introduccion-word',
        number: 1,
        title: 'Introducción a Microsoft Word',
        subtitle: 'El procesador de texto más utilizado del mundo profesional',
        summary:
          'Recorrido completo por la interfaz, la cinta de opciones, los atajos esenciales y el portapapeles, con ejercicio interactivo y cuestionario.',
        objectives: [
          'Reconocer la interfaz de Word y sus componentes',
          'Usar la cinta de opciones con fluidez',
          'Aplicar combinaciones de teclas para trabajar más rápido',
          'Aprovechar el portapapeles para copiar y pegar contenido',
        ],
        topics: [
          '¿Qué es Word y para qué sirve?',
          'Ventajas y casos de uso',
          'Interfaz y cinta de opciones',
          'Combinaciones de teclas esenciales',
          'Portapapeles',
          'Cuestionario (10 preguntas)',
        ],
        durationMin: 75,
        kind: 'clase',
        htmlPath: '/clases/Modulo2/clase1/Modulo2-clase1.html',
        resources: [],
        interactive: true,
      },
      {
        slug: 'documentos-profesionales',
        number: 2,
        title: 'Documentos Profesionales en Word',
        subtitle: 'Estructura, estilos, secciones y numeración de páginas',
        summary:
          'Cómo dar a tus documentos una estructura sólida con estilos reutilizables, saltos de sección y numeración correcta.',
        objectives: [
          'Definir y aplicar estilos consistentes',
          'Trabajar con secciones y saltos',
          'Configurar numeración por secciones',
          'Producir documentos con anatomía profesional',
        ],
        topics: [
          '¿Qué es un documento profesional?',
          'Anatomía del documento',
          'Estilos y galería',
          'Secciones y saltos de sección',
          'Numeración de páginas',
          '2 Ejercicios prácticos + Quiz',
        ],
        durationMin: 90,
        kind: 'clase',
        htmlPath: '/clases/Modulo2/clase2/Modulo2-clase2.html',
        resources: [
          {
            name: 'PracticaClase2.docx',
            href: '/clases/Modulo2/clase2/PracticaClase2.docx',
            type: 'docx',
            description: 'Documento de práctica para aplicar estilos y secciones',
          },
        ],
        interactive: true,
      },
      {
        slug: 'tablas-imagenes-referencias',
        number: 3,
        title: 'Tablas, Imágenes, Títulos y Referencias Cruzadas',
        subtitle: 'Organizar datos, integrar imágenes y crear referencias dinámicas',
        summary:
          'Aprende a trabajar con tablas avanzadas, ajustar imágenes y crear referencias cruzadas que se actualizan solas.',
        objectives: [
          'Insertar y formatear tablas profesionales',
          'Integrar imágenes con ajuste de texto',
          'Crear títulos de ilustraciones',
          'Construir referencias cruzadas dinámicas',
        ],
        topics: [
          'Tablas: insertar, formato, combinar/dividir celdas',
          'Imágenes: insertar y ajustar texto',
          'Títulos de ilustraciones',
          'Referencias cruzadas',
          '3 Ejercicios prácticos + Quiz (12 preguntas)',
        ],
        durationMin: 90,
        kind: 'clase',
        htmlPath: '/clases/Modulo2/clase3/Modulo2-clase3.html',
        resources: [
          {
            name: 'Datos para CSV (Excel)',
            href: '/clases/Modulo2/clase3/Clase3-DatosParaCSV.xlsx',
            type: 'xlsx',
          },
          {
            name: 'Datos para CSV (CSV)',
            href: '/clases/Modulo2/clase3/Clase3-DatosParaCSV.csv',
            type: 'csv',
          },
          {
            name: 'Documento base de la clase',
            href: '/clases/Modulo2/clase3/Clase3-DocumentoSobreElCualTrabajaremos.docx',
            type: 'docx',
          },
        ],
        interactive: true,
      },
      {
        slug: 'combinacion-correspondencia',
        number: 4,
        title: 'Combinación de Correspondencia',
        subtitle: 'Cartas, etiquetas y correos personalizados en masa',
        summary:
          'Genera documentos personalizados a gran escala combinando una plantilla con un origen de datos. Incluye módulo de Normas APA 7ª edición.',
        objectives: [
          'Diseñar un origen de datos válido',
          'Insertar campos combinados en una plantilla',
          'Ejecutar la fusión y obtener resultados',
          'Aplicar Normas APA en documentos académicos',
        ],
        topics: [
          'Concepto y los 3 componentes',
          'Crear origen de datos (Word + Excel)',
          'Insertar campos combinados',
          'Vista previa y finalizar',
          'Simulador interactivo',
          'Normas APA 7ª edición + Quiz',
        ],
        durationMin: 90,
        kind: 'clase',
        htmlPath: '/clases/Modulo2/clase4/Modulo2-clase4.html',
        resources: [
          {
            name: 'Carta de bienvenida',
            href: '/clases/Modulo2/clase4/carta_bienvenida_Em.docx',
            type: 'docx',
          },
          {
            name: 'Carta de bienvenida (sin formato)',
            href: '/clases/Modulo2/clase4/carta_bienvenida_Em_Sin_Formato.docx',
            type: 'docx',
          },
          {
            name: 'Lista de empleados',
            href: '/clases/Modulo2/clase4/empleados.xlsx',
            type: 'xlsx',
          },
          {
            name: 'Formulario de registro',
            href: '/clases/Modulo2/clase4/formulario_registro.docx',
            type: 'docx',
          },
          {
            name: 'Memorándum interno',
            href: '/clases/Modulo2/clase4/memorandum_interno.docx',
            type: 'docx',
          },
          {
            name: 'Notificación de evaluación',
            href: '/clases/Modulo2/clase4/notificacion_evaluacion.docx',
            type: 'docx',
          },
        ],
        interactive: true,
      },
      {
        slug: 'revision-colaboracion',
        number: 5,
        title: 'Revisión y Colaboración en Word',
        subtitle: 'Trabajar en equipo sobre el mismo documento',
        summary:
          'Comentarios, control de cambios, comparación de documentos y protección. Todo lo que necesitas para flujos colaborativos reales.',
        objectives: [
          'Insertar y gestionar comentarios',
          'Activar control de cambios y aceptarlos/rechazarlos',
          'Comparar dos versiones de un documento',
          'Proteger documentos contra ediciones',
        ],
        topics: [
          'Comentarios',
          'Control de cambios',
          'Comparar documentos',
          'Proteger documentos',
          'Simulador de revisión colaborativa',
          'Atajos + 2 Ejercicios + Quiz (8 preguntas)',
        ],
        durationMin: 75,
        kind: 'clase',
        htmlPath: '/clases/Modulo2/MO-Word-Revision-Colaboracion.html',
        resources: [],
        interactive: true,
      },
      {
        slug: 'examen-abril-2026',
        number: 6,
        title: 'Examen Práctico — Abril 2026',
        subtitle: 'Crea tu primer documento profesional en Microsoft Word',
        summary:
          'Examen práctico imprimible que integra todo lo aprendido en las primeras clases: portada, estilos, secciones, numeración y portapapeles.',
        objectives: [
          'Demostrar dominio de la interfaz y atajos',
          'Aplicar estilos a un documento real',
          'Configurar secciones y numeración correctamente',
          'Entregar un documento profesional terminado',
        ],
        topics: [
          'Documento base con portada',
          'Estilos y contenido',
          'Secciones y numeración',
          'Uso del Portapapeles',
          'Checklist de entrega',
          'Criterio de evaluación',
        ],
        durationMin: 120,
        kind: 'examen',
        htmlPath: '/clases/Modulo2/Modulo2-examen-abril.html',
        resources: [],
      },
    ],
  },
  {
    slug: 'modulo-3-access',
    number: 3,
    title: 'Bases de Datos',
    tool: 'Microsoft Access',
    tagline: 'Diseña bases de datos relacionales sólidas',
    description:
      'De entidades y relaciones a consultas SQL. Aprende a modelar información, normalizarla, y explotarla con consultas, formularios e informes en Access.',
    color: 'access',
    accent: '#a23b22',
    accentDark: '#7c2814',
    icon: 'Database',
    lessons: [
      {
        slug: 'bases-de-datos-con-excel',
        number: 1,
        title: 'Bases de Datos con Excel',
        subtitle: 'Primer acercamiento al modelo de datos',
        summary:
          'Contenido teórico introductorio que cubre los fundamentos de bases de datos usando Excel como puerta de entrada.',
        objectives: [
          'Comprender qué es una base de datos',
          'Distinguir datos, información y conocimiento',
          'Identificar el rol de Excel y Access',
        ],
        topics: ['Conceptos fundamentales', 'Datos vs información', 'Tablas y registros', 'Limitaciones de Excel'],
        durationMin: 60,
        kind: 'contenido',
        htmlPath: '/clases/Modulo3/Conteido01/Contenido%201%20Base%20de%20datos%20con%20Excel%20(1).pdf',
        resources: [
          {
            name: 'Contenido 1 — Base de datos con Excel (PDF)',
            href: '/clases/Modulo3/Conteido01/Contenido%201%20Base%20de%20datos%20con%20Excel%20(1).pdf',
            type: 'pdf',
          },
        ],
      },
      {
        slug: 'entidades-relaciones-normalizacion',
        number: 2,
        title: 'Entidades, Relaciones y Normalización',
        subtitle: 'Diseño de bases de datos relacionales',
        summary:
          'Modelado entidad-relación, claves primarias y foráneas, y las tres primeras formas normales con ejemplos prácticos.',
        objectives: [
          'Identificar entidades, atributos y relaciones',
          'Aplicar 1FN, 2FN y 3FN',
          'Diseñar diagramas entidad-relación',
          'Elegir la herramienta correcta de modelado',
        ],
        topics: [
          'Repaso: BD, PK, FK',
          'Tipos de relaciones',
          '1FN, 2FN, 3FN',
          'Diagramas ER',
          'Herramientas (Lucidchart, draw.io, dbdiagram.io)',
          'Quiz + 10 Ejercicios prácticos',
        ],
        durationMin: 105,
        kind: 'contenido',
        htmlPath: '/clases/Modulo3/Contenido02/contenido2_access.html',
        resources: [
          {
            name: 'Actividades — Contenido 1',
            href: '/clases/Modulo3/Contenido02/actividades_contenido1.md',
            type: 'doc',
          },
          {
            name: 'Práctica 1336',
            href: '/clases/Modulo3/Contenido02/Practica1336-.xlsx',
            type: 'xlsx',
          },
        ],
        interactive: true,
      },
      {
        slug: 'objetos-de-access',
        number: 3,
        title: 'Objetos de la Base de Datos en Access',
        subtitle: 'Tablas, consultas, formularios e informes',
        summary:
          'Recorrido por los componentes funcionales de Access y cómo se relacionan entre sí para construir aplicaciones de datos completas.',
        objectives: [
          'Reconocer los 4 objetos principales de Access',
          'Diseñar tablas con tipos correctos',
          'Generar formularios e informes con asistentes',
        ],
        topics: ['Introducción', 'Tablas', 'Consultas', 'Formularios', 'Informes', 'Conclusión'],
        durationMin: 90,
        kind: 'contenido',
        htmlPath: '/clases/Modulo3/Contenido03/contenido2_access.html',
        resources: [
          {
            name: 'Actividades — Contenido 2',
            href: '/clases/Modulo3/Contenido03/actividades_contenido2.md',
            type: 'doc',
          },
        ],
        interactive: true,
      },
      {
        slug: 'consultas-en-access',
        number: 4,
        title: 'Consultas en Microsoft Access',
        subtitle: 'Diseño y uso de consultas SQL/visuales',
        summary:
          'Clase práctica extensa sobre consultas de selección, criterios, comodines, fechas y consultas avanzadas con FAQ y cheat sheet.',
        objectives: [
          'Crear consultas de selección visual y SQL',
          'Aplicar criterios complejos (Like, OR, comodines)',
          'Filtrar por rangos de fechas',
          'Resolver consultas con parámetros',
        ],
        topics: [
          'Consultas de selección',
          'Combinar tablas',
          'Criterios (texto, Like, OR)',
          'Coincidencias y duplicados',
          'Fechas en consultas',
          'FAQ + Cheat sheet',
        ],
        durationMin: 120,
        kind: 'contenido',
        htmlPath: '/clases/Modulo3/Contenido04/contenido3_access.html',
        resources: [
          {
            name: 'Actividades — Contenido 3',
            href: '/clases/Modulo3/Contenido04/actividades_contenido3.md',
            type: 'doc',
          },
        ],
        interactive: true,
      },
      {
        slug: 'trabajo-final-access',
        number: 5,
        title: 'Trabajo Final de Access',
        subtitle: 'Proyecto integrador del módulo',
        summary:
          'Documento de trabajo final que integra modelado, normalización, consultas, formularios e informes en un caso de uso completo.',
        objectives: [
          'Aplicar todo el contenido del módulo en un caso real',
          'Entregar una base de datos funcional',
        ],
        topics: ['Modelado', 'Consultas', 'Formularios', 'Informes', 'Entrega'],
        durationMin: 180,
        kind: 'evaluacion',
        htmlPath: '/clases/Modulo3/Trabajo_Final_Access_Avanza.doc',
        resources: [
          {
            name: 'Trabajo Final de Access (DOC)',
            href: '/clases/Modulo3/Trabajo_Final_Access_Avanza.doc',
            type: 'doc',
          },
        ],
      },
    ],
  },
  {
    slug: 'modulo-4-excel',
    number: 4,
    title: 'Hojas de Cálculo',
    tool: 'Microsoft Excel',
    tagline: 'De la celda al dashboard profesional',
    description:
      'El recorrido más completo: desde lo básico de Excel hasta funciones lógicas, BUSCARV, tablas dinámicas y dashboards interactivos con Copilot.',
    color: 'excel',
    accent: '#217346',
    accentDark: '#185a36',
    icon: 'Sheet',
    lessons: [
      {
        slug: 'introduccion-excel',
        number: 1,
        title: 'Introducción a Excel',
        subtitle: 'Interfaz, datos básicos y navegación',
        summary: 'Fundamentos de Excel: la interfaz, los tipos de datos y cómo moverse con fluidez por una hoja.',
        objectives: [
          'Conocer la interfaz y elementos clave',
          'Distinguir tipos de datos (número, texto, fecha)',
          'Navegar con atajos de teclado',
          'Crear, guardar y abrir libros',
        ],
        topics: [
          '¿Qué es Excel?',
          'Interfaz y conceptos clave',
          'Tipos de datos',
          'Navegación y plantillas',
          'Atajos esenciales',
          'Buenas prácticas',
        ],
        durationMin: 75,
        kind: 'clase',
        htmlPath: '/clases/Modulo4/clase1/clase1_excel.html',
        resources: [],
        interactive: true,
      },
      {
        slug: 'datos-y-formato',
        number: 2,
        title: 'Datos y Formato',
        subtitle: 'Números, fechas y formato condicional',
        summary:
          'Cómo dar formato profesional a tus datos: números, fechas, bordes, formato condicional y validación con listas desplegables.',
        objectives: [
          'Aplicar formatos de número y fecha correctos',
          'Diseñar visualmente con bordes y relleno',
          'Usar formato condicional para resaltar datos',
          'Validar entradas con listas desplegables',
        ],
        topics: [
          'Números y formatos',
          'Fechas y horas',
          'Fuente y alineación',
          'Bordes y relleno',
          'Formato condicional',
          'Validación y listas desplegables',
        ],
        durationMin: 90,
        kind: 'clase',
        htmlPath: '/clases/Modulo4/clase2/clase2_excel.html',
        resources: [
          { name: 'Clase 2 (sin formatos)', href: '/clases/Modulo4/clase2/Clase2%20-%20Sin%20Formatos.xlsx', type: 'xlsx' },
          { name: 'Clase 2 (con formatos)', href: '/clases/Modulo4/clase2/Clase2.xlsx', type: 'xlsx' },
          { name: 'Práctica Clase 2', href: '/clases/Modulo4/clase2/PracticaClase2-1158.xlsx', type: 'xlsx' },
        ],
        interactive: true,
      },
      {
        slug: 'operadores-referencias-funciones',
        number: 3,
        title: 'Operadores, Referencias y Funciones Básicas',
        subtitle: 'El núcleo de las fórmulas en Excel',
        summary:
          'Operadores, referencias relativas/absolutas/mixtas, y las funciones que usarás todos los días: SUMA, PROMEDIO, MAX/MIN, CONTAR.SI, SUMAR.SI.',
        objectives: [
          'Dominar operadores aritméticos y lógicos',
          'Usar referencias absolutas y mixtas',
          'Aplicar funciones estadísticas básicas',
          'Resolver errores frecuentes en fórmulas',
        ],
        topics: [
          'Operadores y referencias',
          'SUMA, PROMEDIO, MAX, MIN',
          'CONTAR, CONTARA',
          'CONTAR.SI, SUMAR.SI, PROMEDIO.SI',
          'Errores frecuentes',
          'Ejercicios integradores',
        ],
        durationMin: 105,
        kind: 'clase',
        htmlPath: '/clases/Modulo4/clase3/clase3_excel.html',
        resources: [
          { name: 'Práctica Clase 3', href: '/clases/Modulo4/clase3/PracticaClase3-1158.xlsx', type: 'xlsx' },
          { name: 'Práctica Clase 3 (raíz)', href: '/clases/Modulo4/PracticaClase3.xlsx', type: 'xlsx' },
        ],
        interactive: true,
      },
      {
        slug: 'funciones-logicas-y-busqueda',
        number: 4,
        title: 'Funciones Lógicas y de Búsqueda',
        subtitle: 'SI, BUSCARV y proyecto de Nómina',
        summary:
          'Construye lógica condicional avanzada con SI/Y/O, SI anidado y SI.CONJUNTO. Luego conecta tablas con BUSCARV y arma un sistema de nómina completo.',
        objectives: [
          'Construir fórmulas condicionales sólidas',
          'Combinar SI con Y/O',
          'Buscar valores entre tablas con BUSCARV',
          'Armar un sistema de nómina funcional',
        ],
        topics: [
          'Función SI + Y/O/NO',
          'SI anidado y SI.CONJUNTO',
          'BUSCARV paso a paso',
          'Funciones de Texto',
          'Funciones de Fecha y Hora',
          'Proyecto Nómina',
        ],
        durationMin: 120,
        kind: 'clase',
        htmlPath: '/clases/Modulo4/clase4/clase4_excel.html',
        resources: [
          { name: 'Catálogo de Productos', href: '/clases/Modulo4/clase4/CatalogoProductos.xlsx', type: 'xlsx' },
          {
            name: 'Funciones Lógicas (Práctica)',
            href: '/clases/Modulo4/clase4/Funciones_Logicas_Practica.xlsx',
            type: 'xlsx',
          },
          { name: 'Sistema de Nómina', href: '/clases/Modulo4/clase4/Sistema_Nomina.xlsx', type: 'xlsx' },
          {
            name: 'Tarea: Funciones Lógicas (PDF)',
            href: '/clases/Modulo4/clase4/Tarea_Funciones_Logicas_Excel.pdf',
            type: 'pdf',
          },
        ],
        interactive: true,
      },
      {
        slug: 'tablas-filtros-analisis',
        number: 5,
        title: 'Tablas, Filtros y Análisis de Datos',
        subtitle: 'Tablas de Excel, filtros avanzados y arrays dinámicos',
        summary:
          'Convierte rangos en tablas estructuradas, filtra con poder, elimina duplicados y aprovecha funciones modernas como FILTRAR y ÚNICOS.',
        objectives: [
          'Crear tablas con Ctrl+T',
          'Usar referencias estructuradas',
          'Aplicar filtros básicos y avanzados',
          'Trabajar con funciones de array dinámico',
        ],
        topics: [
          'Tablas de Excel (Ctrl+T)',
          'Filtros básicos y avanzados',
          'Quitar duplicados',
          'SUBTOTALES',
          'FILTRAR, ÚNICOS, ORDENAR, SECUENCIA',
          'Copilot en Excel',
        ],
        durationMin: 105,
        kind: 'clase',
        htmlPath: '/clases/Modulo4/clase5/clase5_excel.html',
        resources: [],
        interactive: true,
      },
      {
        slug: 'tablas-dinamicas-dashboards',
        number: 6,
        title: 'Tablas Dinámicas, Gráficos y Dashboards',
        subtitle: 'Proyecto final: Dashboard de Ventas 2026',
        summary:
          'Cierra el módulo construyendo un dashboard profesional con tablas dinámicas, gráficos dinámicos, segmentaciones y sparklines.',
        objectives: [
          'Crear tablas dinámicas desde cero',
          'Configurar las 4 áreas (filas, columnas, valores, filtros)',
          'Diseñar dashboards con segmentaciones',
          'Entregar el proyecto final del módulo',
        ],
        topics: [
          'Tabla dinámica paso a paso',
          'Agrupar fechas y rangos',
          'Segmentaciones y escalas de tiempo',
          'Galería de gráficos',
          'Sparklines',
          'Proyecto: Dashboard de Ventas 2026',
        ],
        durationMin: 120,
        kind: 'clase',
        htmlPath: '/clases/Modulo4/clase6/clase6_excel.html',
        resources: [],
        interactive: true,
      },
      {
        slug: 'examen-practico-abril',
        number: 7,
        title: 'Examen Práctico — Abril 2026',
        subtitle: 'Evaluación integradora del módulo',
        summary: 'Examen práctico que verifica el dominio de fórmulas, tablas, filtros y formato profesional en Excel.',
        objectives: ['Demostrar dominio de fórmulas', 'Trabajar con tablas y filtros', 'Entregar un libro profesional'],
        topics: ['Fórmulas', 'Tablas', 'Filtros', 'Formato'],
        durationMin: 120,
        kind: 'examen',
        htmlPath: '/clases/Modulo4/Examen_Practico_Abril_2026.docx',
        resources: [
          {
            name: 'Examen Práctico Abril 2026',
            href: '/clases/Modulo4/Examen_Practico_Abril_2026.docx',
            type: 'docx',
          },
        ],
      },
    ],
  },
  {
    slug: 'modulo-5-powerpoint',
    number: 5,
    title: 'Presentaciones',
    tool: 'PowerPoint + IA',
    tagline: 'Presenta con impacto en la era de la IA',
    description:
      'Diseño profesional de diapositivas, motion design responsable, storytelling para presentar sin nervios y workflow con inteligencia artificial. Termina con un proyecto integrador.',
    color: 'powerpoint',
    accent: '#d24726',
    accentDark: '#a13518',
    icon: 'Presentation',
    lessons: [
      {
        slug: 'fundamentos-diseno',
        number: 1,
        title: 'Fundamentos y Pensamiento Profesional',
        subtitle: 'Bienvenido a PowerPoint',
        summary:
          'Recorrido por la interfaz y las reglas básicas del diseño profesional: tipografía, color, contraste y los errores a evitar.',
        objectives: [
          'Conocer las vistas de PowerPoint',
          'Elegir tipografías y tamaños correctos',
          'Aplicar las 4 reglas del diseño profesional',
          'Detectar y evitar 7 errores comunes',
        ],
        topics: [
          '¿Qué es PowerPoint?',
          'Vistas y pestañas',
          'Tipografía profesional',
          '4 reglas de diseño',
          'Contraste y color',
          'Errores comunes',
        ],
        durationMin: 75,
        kind: 'clase',
        htmlPath: '/clases/Modulo5/clase1/clase1_powerpoint.html',
        resources: [
          { name: 'Física Básica (PPTX)', href: '/clases/Modulo5/clase1/practica/F%C3%ADsica%20B%C3%A1sica.pptx', type: 'pptx' },
          { name: 'Física Básica 2 (PPTX)', href: '/clases/Modulo5/clase1/practica/F%C3%ADsica%20B%C3%A1sica2.pptx', type: 'pptx' },
          { name: 'IA (PPTX)', href: '/clases/Modulo5/clase1/practica/IA.pptx', type: 'pptx' },
          {
            name: 'Presentación Matemáticas Básicas (PDF)',
            href: '/clases/Modulo5/clase1/practica/Presentaci%C3%B3n%20Matem%C3%A1ticas%20B%C3%A1sicas.pdf',
            type: 'pdf',
          },
        ],
        interactive: true,
      },
      {
        slug: 'poder-visual',
        number: 2,
        title: 'Poder Visual: Insertar y Diseño',
        subtitle: 'Imágenes, colores y diseño',
        summary:
          'Cuándo y cómo usar imágenes, íconos consistentes, SmartArt, gráficos y el Patrón de Diapositivas para acelerar tu trabajo.',
        objectives: [
          'Elegir imágenes apropiadas',
          'Usar íconos del mismo estilo',
          'Aplicar SmartArt para procesos',
          'Configurar el Patrón de Diapositivas',
        ],
        topics: ['Imágenes correctas', 'Íconos consistentes', 'SmartArt', 'Gráficos', 'Paletas de color', 'Patrón de diapositivas'],
        durationMin: 90,
        kind: 'clase',
        htmlPath: '/clases/Modulo5/clase2/clase2_powerpoint.html',
        resources: [],
        interactive: true,
      },
      {
        slug: 'motion-design',
        number: 3,
        title: 'Motion Design: Transiciones y Animaciones',
        subtitle: 'Animaciones con criterio profesional',
        summary:
          'Aprende cuándo aplicar transiciones, cuál es el timing correcto, y cómo usar la transición "Transformación" para resultados de cine.',
        objectives: [
          'Decidir cuándo usar animación y cuándo no',
          'Configurar la transición Transformación',
          'Aplicar timing recomendado',
          'Evitar errores comunes de animación',
        ],
        topics: [
          'Menos animaciones, mejor',
          'Tipos de animación',
          'Transformación paso a paso',
          'Timing recomendado',
          'Decisión sí/no animar',
          '6 errores a evitar',
        ],
        durationMin: 75,
        kind: 'clase',
        htmlPath: '/clases/Modulo5/clase3/clase3_powerpoint.html',
        resources: [],
        interactive: true,
      },
      {
        slug: 'storytelling',
        number: 4,
        title: 'Presentar con Impacto: Storytelling',
        subtitle: 'Cómo presentar sin nervios',
        summary:
          'Estructura tu presentación como historia, abre con un gancho potente y aprovecha la vista del presentador y el Speaker Coach.',
        objectives: [
          'Estructurar una presentación como historia',
          'Diseñar 6 tipos de gancho de apertura',
          'Usar la vista del presentador',
          'Practicar con Speaker Coach',
        ],
        topics: [
          'Storytelling vs leer datos',
          '5 formas de ordenar tu presentación',
          'Forma de una buena presentación',
          '6 ganchos de apertura',
          'Vista del presentador',
          'Speaker Coach',
        ],
        durationMin: 90,
        kind: 'clase',
        htmlPath: '/clases/Modulo5/clase4/clase4_powerpoint.html',
        resources: [],
        interactive: true,
      },
      {
        slug: 'ia-powerpoint',
        number: 5,
        title: 'IA + PowerPoint: Workflow 2026',
        subtitle: 'PowerPoint con ayuda de IA',
        summary:
          'Constructor de prompts paso a paso, las 6 herramientas que realmente sirven y un workflow profesional para crear presentaciones con IA de forma ética.',
        objectives: [
          'Usar la IA como ayudante, no reemplazo',
          'Conocer las 6 herramientas clave',
          'Construir prompts profesionales',
          'Aplicar buenas prácticas éticas',
        ],
        topics: [
          'IA como ayudante',
          '6 herramientas que sirven',
          'Workflow paso a paso',
          'Prompt engineering',
          '12 prompts listos para usar',
          'Ética y verificación',
        ],
        durationMin: 105,
        kind: 'clase',
        htmlPath: '/clases/Modulo5/clase5/clase5_powerpoint.html',
        resources: [],
        interactive: true,
      },
      {
        slug: 'evaluacion-final',
        number: 6,
        title: 'Evaluación Final: Present Your World',
        subtitle: 'Proyecto integrador PowerPoint + IA',
        summary:
          'Proyecto final que integra todo el módulo: cinco escenarios a elegir, workflow esperado, requerimientos obligatorios y rúbrica clara.',
        objectives: [
          'Demostrar dominio del módulo en un proyecto real',
          'Aplicar IA con criterio ético',
          'Entregar una presentación completa',
        ],
        topics: ['5 escenarios', 'Workflow esperado', 'Requerimientos', 'Entregables', 'Rúbrica', 'Declaración de autoría'],
        durationMin: 240,
        kind: 'evaluacion',
        htmlPath: '/clases/Modulo5/evaluacion_final/evaluacion_final.html',
        resources: [],
      },
    ],
  },
];

export function getModuleBySlug(slug: string): Module | undefined {
  return modules.find((m) => m.slug === slug);
}

export function getLesson(moduleSlug: string, lessonSlug: string): { module: Module; lesson: Lesson } | undefined {
  const mod = getModuleBySlug(moduleSlug);
  if (!mod) return undefined;
  const lesson = mod.lessons.find((l) => l.slug === lessonSlug);
  if (!lesson) return undefined;
  return { module: mod, lesson };
}

export function totalLessons(): number {
  return modules.reduce((sum, m) => sum + m.lessons.length, 0);
}

export function totalDurationHours(): number {
  const min = modules.reduce(
    (sum, m) => sum + m.lessons.reduce((s, l) => s + l.durationMin, 0),
    0,
  );
  return Math.round(min / 60);
}

export function totalResources(): number {
  return modules.reduce(
    (sum, m) => sum + m.lessons.reduce((s, l) => s + l.resources.length, 0),
    0,
  );
}
