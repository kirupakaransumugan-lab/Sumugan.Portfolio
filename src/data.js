// All repeated portfolio content lives here so components can just .map() over it.

export const socials = [
    { href: 'https://www.linkedin.com/in/kirupakaran-sumugan-94b541244/', icon: 'fab fa-linkedin-in', label: 'LinkedIn' },
    { href: 'https://github.com/kirupakaransumugan-lab', icon: 'fab fa-github', label: 'GitHub' },
    { href: 'https://www.instagram.com/ks_sanga27/', icon: 'fab fa-instagram', label: 'Instagram' },
];

export const navLinks = ['home', 'about', 'skills', 'projects', 'contact'];

export const heroStats = [
    { value: '10+', label: 'PROJECTS DONE', icon: 'fa-regular fa-folder' },
    { value: '5+', label: 'LIVE APPS', icon: 'fa-solid fa-globe' },
    { value: '5+', label: 'HAPPY CLIENTS', icon: 'fa-solid fa-user-group' },
];

export const tickerItems = [
    { label: 'GRAPHIC DESIGN', icon: 'fa-solid fa-pen-nib' },
    { label: 'UI - UX DESIGN', icon: 'fa-solid fa-object-group' },
    { label: 'WEB DEVELOPMENT', icon: 'fa-solid fa-code' },
    { label: 'CREATIVE DIRECTION', icon: 'fa-solid fa-wand-magic-sparkles' },
];

export const aboutInfo = [
    { label: 'NAME', value: 'Kirupakaran Sumugan', icon: 'fa-solid fa-user' },
    { label: 'LOCATION', value: 'Jaffna, Sri Lanka.', icon: 'fa-solid fa-location-dot' },
    { label: 'AVAILABILITY', value: 'Freelance / Full-time', icon: 'fa-solid fa-briefcase' },
    { label: 'EXPERIENCE', value: '6+ Months', icon: 'fa-solid fa-chart-line' },
];

// Skills section — grouped tool cards (the stat chips are at the bottom of this file).
// A tool shows either a Font Awesome `icon` or a short text `mark` (for brands FA doesn't include).
export const skillGroups = [
    {
        title: 'Frontend Development',
        subtitle: 'Building responsive and modern web interfaces',
        icon: 'fa-solid fa-code',
        color: '#3b8bff',
        tools: [
            { name: 'HTML', icon: 'fa-brands fa-html5', color: '#e34f26' },
            { name: 'CSS', icon: 'fa-brands fa-css3-alt', color: '#3b82f6' },
            { name: 'Bootstrap', icon: 'fa-brands fa-bootstrap', color: '#8b5cf6' },
            { name: 'JavaScript', icon: 'fa-brands fa-js', color: '#f7df1e' },
            { name: 'React', icon: 'fa-brands fa-react', color: '#61dafb' },
            { name: 'TypeScript', mark: 'TS', color: '#fff', bg: '#3178c6' },
            { name: 'Next.js', mark: 'N', color: '#fff', bg: '#000', round: true },
            { name: 'Three.js', icon: 'fa-solid fa-cube', color: '#fff' },
        ],
    },
    {
        title: 'Backend Development',
        subtitle: 'APIs, databases and server-side logic',
        icon: 'fa-solid fa-layer-group',
        color: '#22c55e',
        tools: [
            { name: 'Python', icon: 'fa-brands fa-python', color: '#ffd43b' },
            { name: 'FastAPI', icon: 'fa-solid fa-bolt', color: '#14b8a6' },
            { name: 'MySQL', icon: 'fa-solid fa-database', color: '#5ea1d8' },
            { name: 'MongoDB', icon: 'fa-solid fa-leaf', color: '#47a248' },
            { name: 'Qdrant', icon: 'fa-solid fa-circle-nodes', color: '#dc244c' },
        ],
    },
    {
        title: 'Design & UI/UX',
        subtitle: 'Designing clean and user-friendly experiences',
        icon: 'fa-solid fa-paintbrush',
        color: '#ec4899',
        tools: [
            { name: 'Figma', icon: 'fa-brands fa-figma', color: '#f24e1e' },
            { name: 'Photoshop', mark: 'Ps', color: '#31a8ff', bg: '#001e36' },
            { name: 'Illustrator', mark: 'Ai', color: '#ff9a00', bg: '#330000' },
            { name: 'Canva', mark: 'C', color: '#fff', bg: 'linear-gradient(135deg,#00c4cc,#7d2ae8)', round: true },
        ],
    },
    {
        title: 'Development Tools',
        subtitle: 'Tools that make development faster',
        icon: 'fa-solid fa-gear',
        color: '#94a3b8',
        tools: [
            { name: 'Git', icon: 'fa-brands fa-git-alt', color: '#f05032' },
            { name: 'GitHub', icon: 'fa-brands fa-github', color: '#fff' },
            { name: 'VS Code', icon: 'fa-solid fa-code', color: '#3b8bff' },
            { name: 'Postman', icon: 'fa-solid fa-paper-plane', color: '#ff6c37' },
            { name: 'DBeaver', icon: 'fa-solid fa-table', color: '#d7a86e' },
            { name: 'Trello', icon: 'fa-brands fa-trello', color: '#3b82f6' },
        ],
    },
    {
        title: 'AI & Productivity',
        subtitle: 'AI tools for learning, coding and creativity',
        icon: 'fa-solid fa-wand-magic-sparkles',
        color: '#8b5cf6',
        tools: [
            { name: 'ChatGPT', icon: 'fa-solid fa-brain', color: '#10a37f' },
            { name: 'Claude Code', icon: 'fa-solid fa-asterisk', color: '#d97757' },
            { name: 'Gemini', mark: '✦', color: '#7b9cff' },
            { name: 'Perplexity', icon: 'fa-solid fa-compass', color: '#20b8cd' },
            { name: 'Cursor', icon: 'fa-solid fa-terminal', color: '#fff' },
        ],
    },
    {
        title: 'Other Tools',
        subtitle: 'Additional tools I work with',
        icon: 'fa-solid fa-table-cells-large',
        color: '#64748b',
        tools: [
            { name: 'MySQL', icon: 'fa-solid fa-database', color: '#5ea1d8' },
            { name: 'Google Products', icon: 'fa-brands fa-google', color: '#4285f4' },
            { name: 'Notion', mark: 'N', color: '#111', bg: '#fff' },
            { name: 'Docker', icon: 'fa-brands fa-docker', color: '#2496ed' },
            { name: 'Vercel', mark: '▲', color: '#fff' },
            { name: 'AWS', icon: 'fa-brands fa-aws', color: '#ff9900' },
        ],
    },
];

// Design projects open a gallery modal; `images[0]` is the card cover.
export const designProjects = [
    {
        title: 'Scribble Arts',
        tag: 'Scribble Art',
        description: 'Creative doodle-style artwork designed using Adobe Photoshop, combining freehand sketches with digital editing to create unique and expressive illustrations.',
        tools: ['Artwork'],
        images: ['/Assets/vj.jpg', '/Assets/vjs.jpg', '/Assets/vaadivaasal2d.jpg', '/Assets/TVK Vijay poster copy.jpg'],
    },
    {
        title: 'Creative Flyers',
        tag: 'CREATIVE POSTERS',
        description: 'Two self-promo pieces for my own page: an astronaut working on a laptop with the Ps and Ai icons floating beside him, and a Greek statue in purple drapery so "Think Different" reads classical instead of cliché. Plus a biryani flyer where a crowned rooster chef and a gold arch sell "Taste the Royalty" before you read a word.',
        tools: ['Flyers'],
        images: ['/Assets/poster 4 astro.jpg', '/Assets/popster 3.jpg', '/Assets/poster 2.jpg'],
    },
    {
        title: 'Posters',
        tag: 'POSTERS',
        description: 'Launch ads for Qurix, a CNC studio in Thellipalai, Jaffna, announcing their first lighting and cutting products. I kept one layout for both so they read as a series and changed only the mood: a glowing red lamp, then clean white cut-work on brown. Plus a Jana Nayagan fan poster, graded warm to match the film.',
        tools: ['Type Design'],
        images: ['/Assets/quric cnc light.jpg', '/Assets/qurix cnc cut.jpg', '/Assets/Dramatic Background.jpg'],
    },
];

// Dev projects link to GitHub (`href`) and, when deployed, a live `demo`.
export const devProjects = [
    {
        title: 'Nokki',
        tag: 'DEVELOPER HUB',
        description: 'A real-time developer hub that unites your GitHub repositories (commits, pull requests, CI), deployments, uptime monitoring and tasks in one dashboard. Real-time sync and uptime checks send alerts via Discord, Telegram and email, so you always know the health of what you build.',
        tools: ['Next.js', 'FastAPI', 'MySQL', 'GitHub Integration', 'AWS'],
        images: ['/Assets/nokki.png'],
        // TODO: replace with the Nokki GitHub repo URL
        href: 'https://github.com/kirupakaransumugan-lab',
        demo: 'https://54-253-200-168.sslip.io',
    },
    {
        title: 'KeluAI',
        tag: 'AI MATH TUTOR',
        description: 'A personal Combined Maths tutor for A/L students that finds weak topics, gives practice questions with hints, and uses AI to mark your working step by step, in Tamil or English. React + TypeScript frontend, FastAPI + MySQL backend, with an Agentic RAG pipeline that retrieves from past papers through Qdrant vector search.',
        tools: ['React', 'TypeScript', 'FastAPI', 'MySQL', 'Agentic RAG', 'Qdrant', 'Docker', 'AWS'],
        images: ['/Assets/kelu-ai.png'],
        href: 'https://github.com/kirupakaransumugan-lab/KeluAI_V1.git',
        demo: 'https://15-134-75-214.sslip.io',
    },
    {
        title: 'Astro Walk 3D',
        tag: '3D WEB GAME',
        description: 'A responsive, game-like 3D scene where an astronaut and his dog Kepler walk through a moonlit meadow past grazing deer, birds and a burning crashed spacecraft. You can switch camera views, turn the lantern on and off, sit at the cliff edge to watch the moon, and adjust the moonlight, clouds and rain live.',
        tools: ['Three.js', 'React', 'Vite', 'JavaScript'],
        images: ['/Assets/astroman-3d.png'],
        href: 'https://github.com/kirupakaransumugan-lab/Astroman3d.git',
        demo: 'https://astroman3d.vercel.app',
    },
    {
        title: 'NallaBid',
        tag: 'TEAM PROJECT',
        description: 'A smart procurement platform that connects Buyers and Suppliers in one transparent network. Suppliers manage a product catalogue with CSV import, while a React frontend talks to a FastAPI + MySQL backend secured with JWT authentication and Argon2 password hashing.',
        tools: ['React', 'FastAPI', 'MySQL', 'Bootstrap', 'JWT', 'Argon2'],
        images: ['/Assets/nallabid.jpg'],
        href: 'https://github.com/kirupakaransumugan-lab/NallaBid_team_lethimcook.git',
        demo: 'https://nallabid.vercel.app/',
    },
    {
        title: 'Namma Kitchen',
        tag: 'FULL-STACK',
        description: 'A single-restaurant food ordering platform with separate Admin, Restaurant Owner and Customer roles. React + Vite frontend, FastAPI backend with a MySQL database, secured with JWT login, Argon2 password hashing and role-based access.',
        tools: ['React', 'Vite', 'FastAPI', 'MySQL', 'JWT', 'Argon2'],
        images: ['/Assets/namma-kitchen.jpg'],
        href: 'https://github.com/kirupakaransumugan-lab/nammakitchen_foodordering.git',
        demo: 'https://nammakitchen-foodordering.vercel.app/',
    },
    {
        title: 'Spotify Clone UI',
        tag: 'UI/UX DESIGN',
        description: 'Energy song paly page  with a dark-mode design system and complex data visualisation components.',
        tools: ['UI Design', 'HTML CSS', 'JS'],
        images: ['/Assets/spotify.png'],
        href: 'https://github.com/kirupakaransumugan-lab/spotifyclone_UKI_GR4.git',
    },
    {
        title: 'Construction Portfolio',
        tag: 'Company Portfolio',
        description: 'A modern and responsive portfolio website for a construction company, designed to showcase services, projects, and company expertise.',
        tools: ['HTML', 'CSS & JS'],
        images: ['/Assets/Screenshot 2026-06-30 104506.png'],
        href: 'https://github.com/kirupakaransumugan-lab/BuildX_portfolio.git',
    },
];

// Assist tools: small utilities I built. Same shape as devProjects (needs `href`, optional `demo`).
// The folder stays hidden while this list is empty.
export const assistTools = [
    {
        title: 'Lucky Companion',
        tag: 'DESKTOP APP',
        description: 'A tiny animated charm that hangs on your Windows desktop. Pick a charm on the website, press "Put it on my desktop", and a custom luckycompanion:// link launches a transparent, always-on-top Electron app where the charm sways and can be flicked.',
        tools: ['Electron', 'React', 'Vite'],
        images: ['/Assets/lucky-companion.jpg'],
        href: 'https://github.com/kirupakaransumugan-lab/LuckyCompanion_V1.git',
        demo: 'https://lucky-companion-v1.vercel.app/',
        builtWith: { name: 'Claude', logo: '/Assets/claude-logo.png' },
    },
    {
        title: 'Hand MOUSE',
        tag: 'COMPUTER VISION',
        description: 'Responsive Hand Gesture Mouse Controller is a Python-based computer vision project that lets users control the mouse cursor using hand gestures captured through a webcam. The system uses OpenCV for camera input, MediaPipe for hand tracking, and PyAutoGUI for mouse control. The index finger moves the cursor, while a thumb-index pinch performs a click. This project demonstrates real-time hand tracking, gesture recognition, and human-computer interaction.',
        tools: ['Python', 'Open CV', 'Media Pipe', 'PyAutoGUI'],
        images: ['/Assets/hand-mouse.jpg'],
        href: 'https://github.com/kirupakaransumugan-lab/Sumugan.Portfolio.git',
    },
];

// Skills stat chips. Declared after the project lists so the count stays in sync with them.
export const skillStats = [
    { value: '10+', label: 'Technologies', icon: 'fa-solid fa-code', color: '#3b8bff' },
    { value: '5+', label: 'Core Skills', icon: 'fa-solid fa-layer-group', color: '#22c55e' },
    { value: String(designProjects.length + devProjects.length + assistTools.length), label: 'Projects Shipped', icon: 'fa-solid fa-rocket', color: '#ec4899' },
];

export const contactInfo = [
    { label: 'EMAIL', value: 'kirupakaransumugan@gmail.com', icon: 'fa-solid fa-envelope' },
    { label: 'PHONE', value: '+94 75 012 8963', icon: 'fa-solid fa-phone' },
    { label: 'LOCATION', value: 'Uduvil, Jaffna, Sri Lanka.', icon: 'fa-solid fa-location-dot' },
];
