// Todo el texto del portafolio vive aquí, separado del diseño: para
// actualizar un proyecto o un cargo no hay que tocar el HTML.

export interface Foto {
  src: string;
  texto: string;
  /** Capturas de celular: se muestran angostas para que no se estiren. */
  celular?: boolean;
  /** Logo en vez de captura: se muestra completo sobre su color de fondo. */
  fondo?: string;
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
  linkedin: 'https://www.linkedin.com/in/jesus-nuncira-074304266',
  telefono: '+57 318 601 4188',
  // wa.me abre WhatsApp (app o web) en el chat de Jesús con el mensaje ya escrito.
  whatsapp: 'https://wa.me/573186014188?text=' + encodeURIComponent('Hola Jesús, vi tu portafolio y me gustaría hablar contigo sobre una oportunidad.'),
  textoWhatsapp: 'Escríbeme por WhatsApp',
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
    enlaces: [{ texto: 'Abrir la app', url: 'https://homelab.tail7257ae.ts.net/' }, { texto: 'Estado en vivo', url: 'https://homelab.tail7257ae.ts.net/estado/' }],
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
      { src: 'img/ns-pockets.jpg', texto: 'Pockets, el payaso que aprendió a cazarte' },
      { src: 'img/ns-intro-sign.jpg', texto: 'La llegada al circo' },
      { src: 'img/ns-replay.jpg', texto: 'Repetición: cómo te cazó y qué decidió su red neuronal' },
    ],
    enlaces: [
      { texto: 'Jugar en el navegador', url: 'https://homelab.tail7257ae.ts.net/portafolio/juego/' },
      { texto: 'Descargar para Windows (530 MB)', url: 'https://homelab.tail7257ae.ts.net/portafolio/descargas/NightShift-Windows.zip' },
      { texto: 'Descargar para Mac (540 MB; la primera vez: clic derecho › Abrir)', url: 'https://homelab.tail7257ae.ts.net/portafolio/descargas/NightShift-Mac.zip' },
      { texto: 'Informe final (PDF)', url: 'files/night-shift-informe.pdf' },
    ],
  },
  {
    nombre: 'Corteza · ERP para panadería',
    tipo: 'Proyecto en equipo · Ingeniería de Software II',
    resumen:
      'Sistema de gestión para la Panadería La Espiga, hecho con Scrum en un equipo de cinco. Yo trabajé sobre todo en el frontend, con Angular. Une inventario de insumos, recetas, producción, compras, ventas en mesa y nómina en una sola aplicación web.',
    puntos: [
      'Compras completas: solicitud de cotización, cotización ganadora, orden de compra aprobada contra el presupuesto del proveedor y mercancía que entra sola al inventario.',
      'Ventas en mesa: pedido, cocina, cuenta y factura, con el estado de cada mesa en vivo.',
      'Nómina con las reglas colombianas de 2026: salario proporcional, auxilio de transporte, salud y pensión.',
      'Arquitectura por capas, pruebas unitarias y de comportamiento (BDD en español) e integración continua en GitHub.',
    ],
    tecnologias: ['Angular', 'TypeScript', 'C#', '.NET 10', 'SQL Server', 'xUnit', 'Reqnroll', 'Docker', 'Jira'],
    fotos: [
      { src: 'img/corteza-home.jpg', texto: 'Panel del administrador: cada módulo con su estado del día' },
      { src: 'img/corteza-inventory.jpg', texto: 'Inventario: insumos por acabarse y existencias' },
      { src: 'img/corteza-sales-tables.jpg', texto: 'Ventas: estado de cada mesa' },
      { src: 'img/corteza-login.jpg', texto: 'Entrada al sistema' },
    ],
    enlaces: [
      { texto: 'Código del frontend', url: 'https://github.com/09Miguel07/corteza-bakery' },
      { texto: 'Código del backend', url: 'https://github.com/09Miguel07/corteza-bakery-back' },
    ],
  },
  {
    nombre: 'Academy ERP · plataforma para colegios',
    tipo: 'Proyecto de emprendimiento',
    resumen:
      'Una sola plataforma para el colegio y las familias. El docente publica una nota y el acudiente la ve al instante en el celular, con aviso. Nació en la clase de emprendimiento como propuesta para el Colegio Privado Victory Key, en Chía.',
    puntos: [
      'Tres roles, cada uno ve solo lo suyo: acudiente, docente y coordinación.',
      'Acudiente: notas por materia con su promedio, horario, observador, comunicados con confirmación y mensajes directos con el docente.',
      'Docente: registra notas de todo el grupo (también pegándolas desde Excel), anota en el observador y responde mensajes.',
      'Coordinación: alertas tempranas cuando un estudiante baja de 3,0, indicadores del piloto, trazabilidad de cada acción y el cálculo de precio y punto de equilibrio del negocio.',
      'Pensado con la Ley 1581 de 2012 (Habeas Data), porque los datos son de menores de edad.',
    ],
    tecnologias: ['HTML', 'CSS', 'JavaScript', 'Diseño de producto', 'Modelo de negocio'],
    fotos: [
      { src: 'img/colegio-inicio.jpg', texto: 'Inicio del acudiente: promedio, materias en riesgo y lo nuevo' },
      { src: 'img/colegio-notas.jpg', texto: 'Notas por materia, con la nota nueva marcada' },
      { src: 'img/colegio-docente.jpg', texto: 'El docente publica las notas del grupo' },
      { src: 'img/colegio-mensajes.jpg', texto: 'Mensajes entre el acudiente y el docente' },
      { src: 'img/colegio-panel.jpg', texto: 'Panel de coordinación con las metas del piloto' },
    ],
    enlaces: [
      { texto: 'Probar la demo (cuentas de prueba en la pantalla de entrada)', url: 'demo/colegio.html' },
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
      'ScoreHub: API de fútbol en ASP.NET Core que se sincroniza sola con football-data.org, con usuarios, favoritos y predicciones. También un modelo de regresión de scikit-learn servido con Flask y Angular.',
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

/** Textos fijos de la página (menú, botones), separados del contenido. */
export const UI = {
  secciones: { 'sobre-mi': 'Sobre mí', experiencia: 'Experiencia', proyectos: 'Proyectos', habilidades: 'Habilidades' } as Record<string, string>,
  cv: 'Descargar CV en PDF',
  cambiar: 'English',
  cambiarAria: 'Switch the page to English',
  enCurso: 'En curso',
  carrera: 'Ingeniería de Sistemas',
  universidad: 'Universidad de Cundinamarca',
  carreraTexto: '7.º semestre. Proyecto final de Machine Learning: Night Shift.',
  pie: 'Hecho con Angular y publicado desde mi propio servidor.',
  verFoto: 'Ver foto: ',
  anterior: 'Foto anterior',
  siguiente: 'Foto siguiente',
  cerrar: 'Cerrar',
};
