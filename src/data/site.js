export const profile = {
  name: 'Moawia Bsaiso',
  displayName: 'moawia bsaiso',
  initials: 'MB',
  role: 'Software Engineer',
  roleFull:
    'Software Engineer | React, Next.js & TypeScript Developer | Full-Stack Web Applications | AI-Assisted Development',
  tagline:
    'Building clean, maintainable web applications and practical AI-assisted workflows.',
  location: 'Gaza, Palestine',
  availability: 'Open to remote work',
  email: 'moawia.b56@gmail.com',
  phone: '+970 59 762 0607',
  phoneHref: 'tel:+970597620607',
  linkedin: 'https://linkedin.com/in/moawia-bsaiso-1a8a58247',
  github: 'https://github.com/MoawiaBsaiso',
};

export const socials = [
  { label: 'github', href: profile.github },
  { label: 'linkedin', href: profile.linkedin },
  { label: 'email', href: `mailto:${profile.email}` },
];

export const navLinks = [
  { text: 'about me', id: 'about' },
  { text: 'works', id: 'works' },
  { text: 'services', id: 'services' },
  { text: 'connect', id: 'connect' },
];

export const hero = {
  title: ['software', 'engineer'],
  roles: [
    '/ React, Next.js & TypeScript',
    '/ AI-Driven Development',
    '/ Full-Stack Web Applications',
  ],
  basedIn: 'palestine',
  basedInLabel: 'based in gaza, palestine',
  description: [
    'I build clean, maintainable web applications and use AI as a tool inside a disciplined workflow.',
    'Plan. Build. Review.',
  ],
  recentWork: {
    label: 'recent work',
    title: 'Vertex',
    to: 'https://vertex-learning-platform-sigma.vercel.app/',
  },
  collab: {
    label: 'available for collaboration',
    emailLabel: 'MOAWIA.B56@GMAIL.COM',
  },
  image: '/img/hero-portrait.png',
  imageAlt: 'Moawia Bsaiso',
};

export const about = {
  title: 'about me',
  hello: ['Hello!', "I'm Moawia Bsaiso"],
  image: '/img/about-portrait.png',
  experience: {
    label: 'my experience',
    lines: [
      'a Software Engineer with a B.Sc. in',
      'Computer Systems Engineering, focused',
      'on modern, maintainable web apps.',
    ],
    text: 'a Software Engineer with a B.Sc. in Computer Systems Engineering, focused on modern, maintainable web applications.',
  },
  statement: ["It's not just about code", "— it's a way", 'of thinking.'],
  summary: {
    lines: [
      'My work sits at the intersection of',
      'engineering, product thinking, and',
      'AI-augmented development — building',
      'web applications that are clean,',
      'maintainable, and genuinely useful.',
    ],
    text: 'My work sits at the intersection of engineering, product thinking, and AI-augmented development — building web applications that are clean, maintainable, and genuinely useful.',
  },
  philosophy: {
    label: 'my philosophy',
    lines: [
      'Keep code clean and readable,',
      'plan before generating code with AI,',
      'review every change carefully, and',
      'prioritize real usability and',
      'performance over unnecessary',
      'complexity.',
    ],
    text: 'Keep code clean and readable, plan before generating code with AI, review every change carefully, and prioritize real usability and performance over unnecessary complexity.',
  },
  workflow: {
    label: 'my workflow',
    imageFirst: '/img/about-1.png',
    imageSecond: '/img/about-2.png',
    lines: [
      'I use AI coding assistants as a',
      'thinking partner, not a replacement',
      'for engineering judgment. Structured',
      'planning, small reviewable steps, and',
      'human code review keep every project',
      'reliable and easy to evolve.',
    ],
    text: 'I use AI coding assistants as a thinking partner, not a replacement for engineering judgment. Structured planning, small reviewable steps, and human code review keep every project reliable and easy to evolve.',
  },
  contact: {
    label: 'let\'s contact',
    lines: [
      'Open to remote roles and freelance projects.',
      'If you are hiring or have a project in mind,',
      'I would like to hear about it.',
    ],
    text: 'Open to remote roles and freelance projects. If you are hiring or have a project in mind, I would like to hear about it.',
  },
};

export const services = [
  {
    number: '00-1',
    title: 'web application development',
    list: [
      '/ React & Next.js',
      '/ TypeScript',
      '/ Full-stack & APIs',
      '/ Responsive interfaces',
    ],
    img: '/img/service-1.png',
    text: 'Building responsive, maintainable front-end and full-stack web applications using React, Next.js, TypeScript, and modern APIs.',
  },
  {
    number: '00-2',
    title: 'interactive & motion interfaces',
    list: [
      '/ GSAP animations',
      '/ Scroll interactions',
      '/ Tailwind CSS',
      '/ Performance-first motion',
    ],
    img: '/img/service-2.png',
    text: 'Creating smooth, well-paced UI interactions and product showcases with Tailwind CSS and GSAP without hurting performance.',
  },
  {
    number: '00-3',
    title: 'ai-assisted prototyping',
    list: [
      '/ LLM & voice APIs',
      '/ Structured AI planning',
      '/ Rapid prototyping',
      '/ Human code review',
    ],
    img: '/img/service-3.png',
    text: 'Integrating LLM and voice APIs and structured AI coding workflows to turn ideas into working prototypes faster.',
  },
];

export const highlights = {
  title: 'highlights',
  index: 'community/3',
  intro: {
    first: ['Highlights from building,', 'speaking, and', 'sharing knowledge'],
    second: ['10-Hour Challenge & Hult Prize', 'finalist · 2026'],
  },
  items: [
    {
      title: 'hackathons & hult prize',
      tag: '( finalist )',
      icon: '/img/highlights/icon-1.svg',
      images: ['/img/highlights/hackathon.png'],
    },
    {
      title: 'ai orientation speaker',
      tag: '( speaker )',
      icon: '/img/highlights/icon-2.svg',
      images: ['/img/highlights/speaker.png'],
    },
    {
      title: 'al-azhar university',
      tag: '( instructor )',
      icon: '/img/highlights/icon-3.svg',
      images: ['/img/highlights/teaching.png'],
    },
  ],
  article: {
    label: 'More of my work on',
    linkText: 'GITHUB',
    href: profile.github,
  },
};

export const projects = [
  {
    slug: 'vertex',
    title: 'Vertex',
    tagline: 'Video learning platform with natural-language search',
    theme: 'project-vertex',
    meta: {
      challenge: 'FINDING THE EXACT MOMENT INSIDE A LESSON VIDEO',
      service: 'Full-stack web application',
      industry: 'EDUCATION & AI SEARCH',
      stack: 'NEXT.JS · TYPESCRIPT · TAILWIND CSS V4 · SANITY CMS · GEMINI',
    },
    overview:
      'VERTEX IS AN INTELLIGENT LEARNING PLATFORM. ASK IN PLAIN ENGLISH AND IT RETURNS THE EXACT LESSON — AND THE EXACT MOMENT INSIDE THE VIDEO — WHERE YOUR ANSWER LIVES, ACROSS 10 COURSES AND 34 LESSONS.',
    solution:
      'AN AI SEARCH LAYER WHERE GEMINI PLANS THE SEARCH OVER COURSES, TRANSCRIPTS AND CHAPTERS IN SANITY, THEN RETURNS THE EXACT LESSON AND TIMESTAMP — GROUNDED IN REAL CONTENT, NEVER INVENTED.',
    websiteLink: 'https://vertex-learning-platform-sigma.vercel.app/',
    websiteText: 'visit live site',
    case: {
      topTitle: 'learning dashboard',
      middleTitle: 'course builder',
      threeTitle: 'design system',
      fourTitle: 'VERTEX\nACADEMY',
      fiveTitle: 'adaptive design',
      sixTitle: 'mobile experience',
      sevenTitle: 'content in sanity',
      sevenVideo: null,
    },
  },
  {
    slug: 'varka',
    title: 'Varka',
    tagline: 'Interactive product showcase',
    theme: 'project-varka',
    meta: {
      challenge: 'Interactive product showcase',
      service: 'Frontend & motion design',
      industry: 'Product marketing',
      stack: 'Next.js · GSAP · Tailwind CSS',
    },
    overview:
      'Varka is an interactive product showcase website built with Next.js, GSAP, and Tailwind CSS, live on Vercel.',
    solution:
      'Motion-led storytelling and carefully paced scroll interactions put the product front and center while staying light on performance.',
    websiteLink: 'https://varka.vercel.app',
    websiteText: 'visit live site',
    case: {
      topTitle: 'landing experience',
      middleTitle: 'product showcase',
      threeTitle: 'interaction design',
      fourTitle: 'VARKA',
      fiveTitle: 'adaptive design',
      sixTitle: 'mobile experience',
      sevenTitle: 'motion study',
      sevenVideo: null,
    },
  },
  {
    slug: 'audira',
    title: 'Audira',
    tagline: 'Interactive product showcase',
    theme: 'project-audira',
    meta: {
      challenge: 'Interactive product showcase',
      service: 'Frontend & motion design',
      industry: 'Product marketing',
      stack: 'Next.js · GSAP · Tailwind CSS',
    },
    overview:
      'Audira is an interactive product showcase website built with Next.js, GSAP, and Tailwind CSS, live on Vercel.',
    solution:
      'Smooth transitions, clear hierarchy, and responsive layout combine to present the product with a focused, modern rhythm.',
    websiteLink: 'https://audira.vercel.app',
    websiteText: 'visit live site',
    case: {
      topTitle: 'hero section',
      middleTitle: 'featured products',
      threeTitle: 'visual identity',
      fourTitle: 'AUDIRA',
      fiveTitle: 'adaptive design',
      sixTitle: 'mobile experience',
      sevenTitle: 'interactive showcase',
      sevenVideo: null,
    },
  },
  {
    slug: 'salis',
    title: 'Salis',
    tagline: 'Multi-tenant e-commerce platform',
    theme: 'project-salis',
    meta: {
      challenge: 'Multi-tenant e-commerce',
      service: 'Full-stack platform',
      industry: 'E-commerce',
      stack: 'Next.js · TypeScript · Convex · Clerk · Turborepo',
    },
    overview:
      'Salis is a multi-tenant e-commerce platform built as a Turborepo monorepo with Next.js, TypeScript, Convex, and Clerk, live at saliss.netlify.app.',
    solution:
      'Shared packages and a real-time Convex backend support multiple tenants, while Clerk handles authentication and role-aware access.',
    websiteLink: 'https://saliss.netlify.app',
    websiteText: 'visit live site',
    case: {
      topTitle: 'storefront',
      middleTitle: 'tenant dashboard',
      threeTitle: 'multi-tenant architecture',
      fourTitle: 'SALIS\nCOMMERCE',
      fiveTitle: 'adaptive design',
      sixTitle: 'mobile experience',
      sevenTitle: 'admin workspace',
      sevenVideo: null,
    },
  },
  {
    slug: 'lathe-ai',
    title: 'Lathe AI',
    tagline: 'AI voice-interview platform',
    theme: 'project-lathe-ai',
    meta: {
      challenge: 'AI requirements gathering',
      service: 'Full-stack & realtime AI',
      industry: 'AI / developer tools',
      stack: 'Next.js · TypeScript · WebSockets · Gemini Live API',
    },
    overview:
      'Lathe AI is an AI voice-interview platform for requirements gathering, built with Next.js, TypeScript, WebSockets, and the Gemini Live API.',
    solution:
      'Real-time voice sessions let the system ask follow-up questions, capture answers, and turn a discovery conversation into structured requirements.',
    websiteLink: null,
    websiteText: 'visit website',
    case: {
      topTitle: 'interview room',
      middleTitle: 'live voice flow',
      threeTitle: 'requirements report',
      fourTitle: 'LATHE\nAI',
      fiveTitle: 'adaptive design',
      sixTitle: 'mobile experience',
      sevenTitle: 'voice session',
      sevenVideo: null,
    },
  },
  {
    slug: 'wix-headless',
    title: 'Wix Headless Storefront',
    tagline: 'Decoupled storefront (in progress)',
    theme: 'project-wix-headless',
    meta: {
      challenge: 'Headless commerce storefront',
      service: 'Frontend engineering',
      industry: 'E-commerce',
      stack: 'Wix Headless · Next.js · TypeScript',
    },
    overview:
      'A custom decoupled storefront currently in progress, built with Wix Headless, Next.js, and TypeScript.',
    solution:
      "The storefront consumes Wix's headless commerce APIs to keep the front end independent, fast, and flexible to extend.",
    websiteLink: null,
    websiteText: 'visit website',
    case: {
      topTitle: 'storefront',
      middleTitle: 'product page',
      threeTitle: 'headless catalog',
      fourTitle: 'HEADLESS\nSTOREFRONT',
      fiveTitle: 'adaptive design',
      sixTitle: 'mobile experience',
      sevenTitle: 'architecture preview',
      sevenVideo: null,
    },
  },
];

export const projectBySlug = (slug) => projects.find((p) => p.slug === slug);

export const formConfig = {
  endpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
};
