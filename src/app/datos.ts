// Todo el texto del portafolio vive aquí, separado del diseño: para
// actualizar un proyecto o un cargo no hay que tocar el HTML.

export interface Foto {
  src: string;
  texto: string;
  /** Capturas de celular: se muestran angostas para que no se estiren. */
  celular?: boolean;
}

export interface Enlace {
  texto: string;
  url: string;
}

export interface Proyecto {
  nombre: string;
  tipo: string;
  resumen: string;
  puntos: string[];
  tecnologias: string[];
  fotos: Foto[];
  enlaces: Enlace[];
}

export interface Cargo {
  periodo: string;
  cargo: string;
  lugar: string;
  puntos: string[];
  habilidades: string[];
}

export const PERSONA = {
  nombre: 'Jesús Nuncira',
  rol: 'Formador · Desarrollador .NET y de datos',
  frase: 'Enseño a equipos a hacer bien su trabajo y construyo el software que lo hace más fácil.',
  correo: 'jesusnuncira15@gmail.com',
  ubicacion: 'Colombia',
};

export const SOBRE_MI: string[] = [
  'Llevo cuatro años como formador en un BPO multinacional, en una campaña de comercio electrónico y productos financieros digitales. Mi trabajo es que la gente aprenda rápido y bien: diseño las formaciones, acompaño a cada asesor y sigo los indicadores hasta que mejoran.',
  'Al mismo tiempo estudio Ingeniería de Sistemas en la Universidad de Cundinamarca (7.º semestre), y lo que aprendo lo convierto en proyectos que funcionan de verdad: una app de finanzas que uso a diario, un laboratorio de datos con modelos de machine learning y un juego cuyo enemigo aprendió solo a cazar al jugador.',
  'Me muevo cómodo entre personas y código: sé explicar algo técnico sin enredar a nadie, y sé construir lo que un equipo necesita.',
];

export const EXPERIENCIA: Cargo[] = [
  {
    periodo: '4 años',
    cargo: 'Formador',
    lugar: 'BPO multinacional · comercio electrónico y productos financieros digitales',
    puntos: [
      'Diseño e imparto formaciones para asesores nuevos y en actualización.',
      'Creo e implemento planes de mejora de indicadores de calidad y productividad.',
      'Actualizo los contenidos cada vez que cambia el producto o el proceso.',
      'Hago coaching y retroalimentación uno a uno; preparo material en Canva, Genially y Excel.',
    ],
    habilidades: ['Formación', 'Coaching', 'Calidad', 'KPI', 'Excel', 'Canva', 'Genially'],
  },
];

export const PROYECTOS: Proyecto[] = [
  {
    nombre: 'MoneyBack',
    tipo: 'App de finanzas en uso diario',
    resumen:
      'App para que una pareja controle sus gastos y ahorre para comprar vivienda. Los gastos entran solos: un atajo del iPhone lee los mensajes del banco, y la app aprende en qué categoría va cada comercio.',
    puntos: [
      'Metas de ahorro compartidas, topes por categoría y avisos al celular al llegar al 80 %.',
      'Simulador de vivienda con cifras reales del mercado colombiano.',
      'Reportes descargables en Excel y PDF.',
      'Más de 440 pruebas automáticas; abre en menos de un segundo.',
    ],
    tecnologias: ['C#', 'ASP.NET Core 10', 'Blazor WebAssembly', 'PostgreSQL', 'EF Core', 'xUnit', 'Docker'],
    fotos: [
      { src: 'img/mb-dia.jpg', texto: 'Día a día: saldo y gastos que entraron solos desde el banco', celular: true },
      { src: 'img/mb-hogar.jpg', texto: 'Hogar: metas de ahorro de la pareja', celular: true },
      { src: 'img/mb-reportes.jpg', texto: 'Reportes por categoría', celular: true },
    ],
    enlaces: [{ texto: 'Abrir la app', url: '/' }],
  },
  {
    nombre: 'Night Shift',
    tipo: 'Proyecto final de Machine Learning',
    resumen:
      'Juego de terror en primera persona hecho en Unity 6. El enemigo no tiene un guion: aprendió a buscar y perseguir al jugador con aprendizaje por refuerzo (PPO), jugando miles de partidas contra sí mismo.',
    puntos: [
      'Al perder, el juego muestra la ruta del enemigo y la probabilidad que su red neuronal le dio a cada decisión.',
      'Análisis del modelo con PCA y t-SNE, documentado con la metodología CRISP-ML.',
      'Sitio web en Angular y Flask para jugarlo y revisar las métricas del entrenamiento.',
    ],
    tecnologias: ['Unity 6', 'C#', 'ML-Agents', 'PPO', 'Python', 'Angular', 'Flask'],
    fotos: [
      { src: 'img/ns-menu.jpg', texto: 'Menú principal' },
      { src: 'img/ns-hall.jpg', texto: 'Dentro del juego' },
      { src: 'img/ns-replay.jpg', texto: 'Repetición: cómo te cazó y qué decidió su red neuronal' },
      { src: 'img/ns-tsne.jpg', texto: 'Análisis t-SNE de las decisiones del modelo' },
    ],
    enlaces: [
      { texto: 'Jugar en el navegador', url: 'juego/' },
      { texto: 'Informe final (PDF)', url: 'files/night-shift-informe.pdf' },
    ],
  },
  {
    nombre: 'Laboratorio de datos de Bitcoin',
    tipo: 'Datos y machine learning',
    resumen:
      'Plataforma que recoge el precio de Bitcoin cada minuto, lo guarda en una base de series de tiempo y entrena modelos de machine learning. Se ve en un panel con una oficina en 3D donde cada "empleado" es un proceso real del sistema.',
    puntos: [
      'Modelo de volatilidad que acierta el 84,5 % en el último año, un período que no vio al entrenarse. Solo opina cuando la señal es fuerte, cerca de 1 de cada 10 horas.',
      'Validación por ventanas de tiempo y un examen final que se mira una sola vez, para no engañarse con los resultados.',
      'Simulador con dinero ficticio, alertas por Telegram y reportes semanales automáticos.',
    ],
    tecnologias: ['Python', 'scikit-learn', 'TimescaleDB', 'Grafana', 'FastAPI', 'Three.js', 'Jupyter'],
    fotos: [
      { src: 'img/laboratorio.jpg', texto: 'Panel del modelo y la oficina en 3D' },
      { src: 'img/equipo.jpg', texto: 'Cada proceso del servidor, con su estado en vivo' },
    ],
    enlaces: [],
  },
  {
    nombre: 'JDN Speak',
    tipo: 'IA local para aprender inglés',
    resumen:
      'Entrenador de inglés con una tutora virtual que conversa por voz, corrige la pronunciación y arma una rutina diaria. Todo corre en mi servidor: ninguna conversación sale a internet.',
    puntos: [
      'Reconocimiento de voz, voz sintética y evaluación de pronunciación con modelos abiertos.',
      'Un modelo de lenguaje local hace de compañera de conversación.',
    ],
    tecnologias: ['Python', 'Whisper', 'Kokoro TTS', 'wav2vec2', 'MarianMT', 'Ollama'],
    fotos: [{ src: 'img/speak.jpg', texto: 'Rutina del día con la tutora Maya' }],
    enlaces: [],
  },
];

export const OTROS: { nombre: string; texto: string }[] = [
  {
    nombre: 'Mi propio servidor',
    texto:
      'Más de diez servicios en Docker, control de versiones en Gitea, acceso seguro con Tailscale, respaldos cada noche y un bot de Telegram para administrarlo. Este portafolio se publica desde ahí.',
  },
  {
    nombre: 'Proyectos de la carrera',
    texto:
      'API con ASP.NET Core 8, EF Core y SQL Server; un modelo de regresión de scikit-learn servido con Flask y Angular.',
  },
];

export const HABILIDADES: { grupo: string; items: string }[] = [
  { grupo: 'Lenguajes', items: 'C#, Python, SQL, TypeScript, JavaScript' },
  { grupo: 'Web', items: 'ASP.NET Core, Blazor, Angular, FastAPI, Flask' },
  { grupo: 'Datos e IA', items: 'scikit-learn, pandas, Jupyter, Grafana, Unity ML-Agents' },
  { grupo: 'Bases de datos', items: 'PostgreSQL, SQL Server, SQLite' },
  { grupo: 'Herramientas', items: 'Git, Docker, Linux, Postman, Jira, Excel' },
  { grupo: 'Idiomas', items: 'Español nativo · Inglés básico, en práctica diaria' },
];
