// English version of datos.ts: same shape, so the page can swap one for the other.
// The English text is the default because the portfolio is also for remote jobs.
import { Cargo, Proyecto } from './datos';

export const PERSONA = {
  nombre: 'Jesús Nuncira',
  rol: 'Trainer · .NET and data developer',
  frase: 'I teach teams to do their work well, and I build the software that makes it easier.',
  correo: 'jesusnuncira15@gmail.com',
  ubicacion: 'Colombia',
  linkedin: 'https://www.linkedin.com/in/jesus-nuncira-074304266',
  telefono: '+57 318 601 4188',
  // wa.me abre WhatsApp (app o web) en el chat de Jesús con el mensaje ya escrito.
  whatsapp: 'https://wa.me/573186014188?text=' + encodeURIComponent("Hi Jesús, I saw your portfolio and I'd like to talk to you about an opportunity."),
  textoWhatsapp: 'Message me on WhatsApp',
};

export const SOBRE_MI: string[] = [
  'For four years I have been a trainer at a multinational BPO, on an e-commerce and digital financial products account. My job is to help people learn fast and well: I design the training, coach each agent and follow the metrics until they improve.',
  'At the same time I study Systems Engineering at Universidad de Cundinamarca (7th semester), and I turn what I learn into projects that really work: a finance app I use every day, a data lab with machine-learning models, and a game whose enemy taught itself to hunt the player.',
  'I am comfortable between people and code: I can explain something technical without confusing anyone, and I can build what a team needs.',
];

export const EXPERIENCIA: Cargo[] = [
  {
    periodo: '4 years',
    cargo: 'Trainer',
    lugar: 'Multinational BPO · e-commerce and digital financial products',
    puntos: [
      'I design and deliver training for new agents and for refresher courses.',
      'I create and run improvement plans for quality and productivity metrics.',
      'I update the content every time the product or the process changes.',
      'I do one-on-one coaching and feedback, and prepare material in Canva, Genially and Excel.',
    ],
    habilidades: ['Training', 'Coaching', 'Quality', 'KPIs', 'Excel', 'Canva', 'Genially'],
  },
];

export const PROYECTOS: Proyecto[] = [
  {
    nombre: 'MoneyBack',
    tipo: 'Finance app in daily use',
    resumen:
      'An app for a couple to track spending and save to buy a home. Expenses come in on their own: an iPhone shortcut reads the bank text messages, and the app learns which category each store belongs to.',
    puntos: [
      'Shared savings goals, limits per category and phone alerts at 80 %.',
      'Home-buying simulator with real figures from the Colombian market.',
      'Reports you can download in Excel and PDF.',
      'More than 440 automated tests; opens in under a second.',
    ],
    caso: { reto: "Tracking household spending by hand did not work: expenses were forgotten and we never knew how far we were from our home savings goal.", cifras: [{"valor": "450", "texto": "automated tests before every release"}, {"valor": "≤ 5 min", "texto": "from commit to production, hands-off"}, {"valor": "0.6 s", "texto": "to open on a phone"}, {"valor": "109", "texto": "commits"}], como: ["PostgreSQL with EF Core and an ASP.NET Core 10 API. The interface is Blazor WebAssembly and installs on the iPhone like an app.", "An iOS shortcut sends the bank SMS text; the API extracts amount and merchant, and learns which category each merchant belongs to.", "Continuous integration and delivery: every change passes 280 API tests and 170 UI tests; if the new version fails to start, the server rolls back on its own.", "Public status page, nightly backups and a data policy with mandatory consent (Colombian Law 1581 of 2012)."], aprendi: "A product is not done when it works on my computer: it has to be deployed, monitored, and protect its users' data." },
    tecnologias: ['C#', 'ASP.NET Core 10', 'Blazor WebAssembly', 'PostgreSQL', 'EF Core', 'xUnit', 'Docker'],
    fotos: [
      { src: 'img/mb-dia.jpg', texto: 'Day to day: balance and expenses that came in from the bank', celular: true },
      { src: 'img/mb-hogar.jpg', texto: 'Home: the couple’s savings goals', celular: true },
      { src: 'img/mb-reportes.jpg', texto: 'Reports by category', celular: true },
    ],
    enlaces: [{ texto: 'Open the app', url: 'https://homelab.tail7257ae.ts.net/' }, { texto: 'Live status', url: 'https://homelab.tail7257ae.ts.net/estado/' }],
  },
  {
    nombre: 'Night Shift',
    tipo: 'Machine Learning final project',
    resumen:
      'A first-person horror game made in Unity 6. The enemy has no script: it learned to search for and chase the player with reinforcement learning (PPO), playing thousands of matches.',
    puntos: [
      'When you lose, the game shows the enemy’s route and the probability its neural network gave each decision.',
      'Model analysis with PCA and t-SNE, documented with the CRISP-ML methodology.',
      'Website in Angular and Flask to play it and review the training metrics.',
    ],
    caso: { reto: "Make the enemy of a horror game stop following a script the player can learn, and learn to hunt on its own instead.", cifras: [{"valor": "19", "texto": "model versions trained and compared"}, {"valor": "98–100 %", "texto": "catch rate in the final evaluation"}, {"valor": "73–89 %", "texto": "what a random hunter achieves"}, {"valor": "400", "texto": "simulated nights per level in every test"}], como: ["I framed the problem as a Markov decision process: 43 observations (noises, traces, time), masked actions, and rewards for catching or letting the player escape.", "Trained with PPO (Unity ML-Agents) on 32 copies of the map at once, 1 to 5 million steps per version.", "Every version was measured against simulated players at three levels, with 95 % Wilson confidence intervals.", "Playtests revealed exploits, like camping at a crossing; I measured them in the simulator and closed them by tuning the reward."], aprendi: "A high metric is not enough: you have to watch how the model plays, because it can win by cheating." },
    tecnologias: ['Unity 6', 'C#', 'ML-Agents', 'PPO', 'Python', 'Angular', 'Flask'],
    fotos: [
      { src: 'img/ns-menu.jpg', texto: 'Main menu' },
      { src: 'img/ns-pockets.jpg', texto: 'Pockets, the clown that learned to hunt you' },
      { src: 'img/ns-intro-sign.jpg', texto: 'Arriving at the circus' },
      { src: 'img/ns-replay.jpg', texto: 'Replay: how it caught you and what its neural network decided' },
    ],
    enlaces: [
      { texto: 'Play in the browser', url: 'https://homelab.tail7257ae.ts.net/portafolio/juego/' },
      { texto: 'Download for Windows (530 MB)', url: 'https://homelab.tail7257ae.ts.net/portafolio/descargas/NightShift-Windows.zip' },
      { texto: 'Download for Mac (540 MB; first time: right-click › Open)', url: 'https://homelab.tail7257ae.ts.net/portafolio/descargas/NightShift-Mac.zip' },
      { texto: 'Final report (PDF, Spanish)', url: 'files/night-shift-informe.pdf' },
    ],
  },
  {
    nombre: 'Corteza · Bakery ERP',
    tipo: 'Team project · Software Engineering II',
    resumen:
      'A management system for Panadería La Espiga, built with Scrum in a team of five. I worked mostly on the frontend, with Angular. It brings ingredient inventory, recipes, production, purchasing, table sales and payroll into one web app.',
    puntos: [
      'Full purchasing flow: request for quotes, winning quote, purchase order approved against the supplier budget, and goods that enter the inventory on their own.',
      'Table sales: order, kitchen, bill and invoice, with the live status of each table.',
      'Payroll with Colombia’s 2026 rules: prorated salary, transport allowance, health and pension.',
      'Layered architecture, unit and behavior tests (BDD in Spanish) and continuous integration on GitHub.',
    ],
    caso: { reto: "Bring together in one app the processes a bakery usually runs separately: supplies, recipes, purchasing, sales and payroll.", cifras: [], como: ["We worked in Scrum sprints with Jira, in a team of five.", "My part was mostly the Angular frontend: screens, forms and their connection to the .NET 10 API.", "Unit tests and behavior tests written in Spanish (BDD with Reqnroll) and continuous integration on GitHub."], aprendi: "Working on other people's code: agreeing on API contracts and reviewing changes before merging them." },
    tecnologias: ['Angular', 'TypeScript', 'C#', '.NET 10', 'SQL Server', 'xUnit', 'Reqnroll', 'Docker', 'Jira'],
    fotos: [
      { src: 'img/corteza-home.jpg', texto: 'Admin dashboard: each module with its status for the day' },
      { src: 'img/corteza-inventory.jpg', texto: 'Inventory: ingredients running low and stock' },
      { src: 'img/corteza-sales-tables.jpg', texto: 'Sales: status of each table' },
      { src: 'img/corteza-login.jpg', texto: 'Sign-in screen' },
    ],
    enlaces: [
      { texto: 'Frontend code', url: 'https://github.com/09Miguel07/corteza-bakery' },
      { texto: 'Backend code', url: 'https://github.com/09Miguel07/corteza-bakery-back' },
    ],
  },
  {
    nombre: 'Academy ERP · platform for schools',
    tipo: 'Entrepreneurship project',
    resumen:
      'One platform for the school and the families. A teacher posts a grade and the parent sees it right away on their phone, with a notification. It started in my entrepreneurship class as a proposal for Colegio Privado Victory Key, in Chía.',
    puntos: [
      'Three roles, and each one sees only its own data: parent, teacher and school office.',
      'Parent: grades by subject with averages, timetable, behavior record, announcements with confirmation and direct messages with the teacher.',
      'Teacher: enters grades for the whole class (also pasting them from Excel), writes in the behavior record and answers messages.',
      'School office: early alerts when a student drops below 3.0, pilot metrics, an audit trail of every action, and the pricing and break-even model of the business.',
      'Designed around Colombia’s data protection law (Ley 1581 of 2012), because the data belongs to minors.',
    ],
    caso: { reto: "Keep families from finding out about grades at the end of the term, when it is too late, or through scattered messages.", cifras: [{"valor": "3", "texto": "roles with different permissions"}, {"valor": "< 3.0", "texto": "grade that triggers an early alert"}], como: ["I designed the flows for the three roles: what each one sees and can do.", "I built a working prototype in HTML, CSS and JavaScript to test the idea with users.", "I built the pilot's business model: price per student and break-even point."], aprendi: "An idea is validated with users and numbers, not only with software." },
    tecnologias: ['HTML', 'CSS', 'JavaScript', 'Product design', 'Business model'],
    fotos: [
      { src: 'img/colegio-inicio.jpg', texto: 'Parent home: average, subjects at risk and what is new' },
      { src: 'img/colegio-notas.jpg', texto: 'Grades by subject, with the new grade marked' },
      { src: 'img/colegio-docente.jpg', texto: 'The teacher posts the class grades' },
      { src: 'img/colegio-mensajes.jpg', texto: 'Messages between parent and teacher' },
      { src: 'img/colegio-panel.jpg', texto: 'School office dashboard with the pilot goals' },
    ],
    enlaces: [{ texto: 'Try the demo (test accounts on the sign-in screen, in Spanish)', url: 'demo/colegio.html' }],
  },
  {
    nombre: 'Bitcoin data lab',
    tipo: 'Data and machine learning',
    resumen:
      'A platform that collects the Bitcoin price every minute, stores it in a time-series database and trains machine-learning models. You see it in a dashboard with a 3D office where each "employee" is a real process of the system.',
    puntos: [
      'A volatility model that is right 84.5 % of the time over the last year, a period it never saw in training. It only gives an opinion when the signal is strong, about 1 hour in 10.',
      'Walk-forward validation and a final exam that is looked at only once, so the results are not fooling anyone.',
      'Simulator with play money, Telegram alerts and automatic weekly reports.',
    ],
    caso: { reto: "Find out whether public data can anticipate the Bitcoin market, without fooling myself with results that only work on the past.", cifras: [{"valor": "60,887", "texto": "hours of prices analyzed since 2020"}, {"valor": "84.5 %", "texto": "volatility accuracy on a year the model never saw"}, {"valor": "52 %", "texto": "on direction: close to chance, and reported as such"}, {"valor": "1 in 10", "texto": "hours in which the model dares to call it"}], como: ["A collector stores the price every minute in TimescaleDB (over 3 GB) and Grafana shows it live.", "I tried logistic regression and tree models with walk-forward validation; the last year was kept as a final exam and looked at only once.", "The direction model scored 52 % (AUC 0.54; p = 0.07). It does not beat chance, so it is not used to trade.", "The volatility model does work: it only speaks when the signal is strong (9.6 % of hours) and is then right 84.5 % of the time."], aprendi: "Saying \"this does not work\" with evidence is worth as much as a good result." },
    tecnologias: ['Python', 'scikit-learn', 'TimescaleDB', 'Grafana', 'FastAPI', 'Three.js', 'Jupyter'],
    fotos: [
      { src: 'img/laboratorio.jpg', texto: 'Model dashboard and the 3D office' },
      { src: 'img/equipo.jpg', texto: 'Every server process, with its live status' },
    ],
    enlaces: [],
  },
  {
    nombre: 'JDN Speak',
    tipo: 'Local AI to learn English',
    resumen:
      'An English coach with a virtual tutor that talks by voice, corrects pronunciation and builds a daily routine. Everything runs on my server: no conversation leaves the house.',
    puntos: [
      'Speech recognition, synthetic voice and pronunciation scoring with open models.',
      'A local language model acts as the conversation partner.',
    ],
    caso: { reto: "Practice spoken English every day without paying for classes or sending my voice to outside services.", cifras: [{"valor": "100 %", "texto": "local: no conversation leaves the server"}, {"valor": "5", "texto": "open models working together"}, {"valor": "107", "texto": "review cards created"}], como: ["Whisper turns speech into text live, and wav2vec2 scores how each sound was pronounced.", "A language model running on Ollama plays Maya, the tutor, and Kokoro gives her a voice.", "When the call ends, the AI writes a report with the phrases to improve and saves them as spaced-repetition cards."], aprendi: "Several small, well-coordinated models feel like a single product." },
    video: {"src": "video/llamada-maya.mp4", "poster": "video/llamada-maya.jpg", "texto": "Simulated interview-practice call with Maya, made with the app's own voices and AI."},
    tecnologias: ['Python', 'Whisper', 'Kokoro TTS', 'wav2vec2', 'MarianMT', 'Ollama'],
    fotos: [{ src: 'img/speak.jpg', texto: 'Daily routine with Maya, the tutor' }],
    enlaces: [],
  },
];

export const OTROS: { nombre: string; texto: string }[] = [
  {
    nombre: 'My own server',
    texto:
      'More than ten services in Docker, version control in Gitea, secure access with Tailscale, nightly backups and a Telegram bot to manage it. This portfolio is published from there.',
  },
  {
    nombre: 'Coursework',
    texto:
      'ScoreHub: a football API in ASP.NET Core that syncs itself with football-data.org, with users, favorites and predictions. Also a scikit-learn regression model served with Flask and Angular.',
  },
];

export const HABILIDADES: { grupo: string; items: string }[] = [
  { grupo: 'Languages', items: 'C#, Python, SQL, TypeScript, JavaScript' },
  { grupo: 'Web', items: 'ASP.NET Core, Blazor, Angular, FastAPI, Flask' },
  { grupo: 'Data and AI', items: 'scikit-learn, pandas, Jupyter, Grafana, Unity ML-Agents' },
  { grupo: 'Databases', items: 'PostgreSQL, SQL Server, SQLite' },
  { grupo: 'Tools', items: 'Git, Docker, Linux, Postman, Jira, Excel' },
  { grupo: 'Spoken languages', items: 'Spanish (native) · English (basic, practicing every day)' },
];

export const UI = {
  secciones: { 'sobre-mi': 'About', experiencia: 'Experience', proyectos: 'Projects', habilidades: 'Skills' } as Record<string, string>,
  cv: 'Download CV as PDF',
  cambiar: 'Español',
  cambiarAria: 'Ver la página en español',
  enCurso: 'In progress',
  carrera: 'Systems Engineering',
  universidad: 'Universidad de Cundinamarca',
  carreraTexto: '7th semester. Machine Learning final project: Night Shift.',
  pie: 'Built with Angular and published from my own server.',
  verFoto: 'View photo: ',
  anterior: 'Previous photo',
  siguiente: 'Next photo',
  cerrar: 'Close',
  verCaso: 'Case study: how I built it and the results',
  reto: 'The challenge',
  como: 'How I built it',
  aprendi: 'What I learned',
};
