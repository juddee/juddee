export const site = {
  url: 'https://juddee.github.io', // change to your real domain
  name: 'Jude Eigbiremonlen',
  role: 'Software Engineer | AI Engineer',
  email: 'osejuddee@gmail.com',
  description: 'Jude Eigbiremonlen is a full-stack software engineer building web, mobile and AI-powered products.',
  cv: '/Jude Eigbiremonlen Resume.pdf',
  photo: '/jude-eigbiremonlen.jpeg', // put a file in /public and set e.g. '/me.jpg'
};

export const socials = [
  { label: 'GitHub', href: 'https://github.com/juddee' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jude-eigbiremonlen/' },
  { label: 'DEV', href: 'https://dev.to/heyjuddee' },
];

export const about = [
  'I am a full-stack software engineer building web and mobile software around business needs. My experience spans healthcare, e-commerce, edtech and SMEs.',
  'I have contributed to the core module of CliniquePlus, an electronic medical records system, and I build web and React Native applications.',
  'I am exploring AI engineering. I designed and developed Moriod, a study platform with AI tools for students of the National Open University of Nigeria.',
];

export const skills = ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Vue.js', 'React Native', 'Node.js', 'PHP', 'SQL', 'WordPress', 'OpenAI API', 'AI SDK', 'OpenRouter', 'Git'];

export const project = {
  name: 'Moriod',
  href: 'https://moriod.com',
  summary: 'An AI study platform for National Open University of Nigeria students.',
  features: ['Course materials and past questions', 'AI summaries', 'Mock TMA and e-exam simulators', 'Curated video guides', 'Exam timetable generator', 'School fee calculator'],
};

export const experience = [
  { role: 'Full-Stack Developer', org: 'Brinicon Limited', date: 'February 2025 – 2026', points: ['Custom web applications, WordPress sites, landing pages and sales funnels.', 'Cross-platform mobile apps with React Native.', 'Third-party API and service integration.'] },
  { role: 'Full-Stack Developer', org: 'Netwalkers NG', date: 'June 2022 – 2025', points: ['Contributed to the CliniquePlus EMR core module and later system updates.', 'Collaborated on system design and enhancements to core modules.', 'Turned customisation requests into production-ready features.'] },
  { role: 'WordPress Developer (Remote)', org: 'PengJp Enterprise', date: 'January 2024', points: ['Built a custom WordPress e-commerce site from scratch.', 'Redesigned the web presence to strengthen brand identity.'] },
];

export const education = [
  { title: 'BSc Computer Science', org: 'National Open University of Nigeria' },
  { title: 'ND Computer Science', org: 'National Institute of Construction Technology and Management, Uromi' },
];

const dev = 'https://dev.to/heyjuddee/';
export const posts = [
  { title: "Why Does Every Senior Dev/Team Have a Linux Setup? The Real Reason You'll End Up on Linux (WSL)", date: '8 Dec', tag: 'Linux', slug: 'just-switch-now-the-real-reason-youll-end-up-on-linux-wsl-425n' },
  { title: 'How not to build a DB (One Efficient Database Design Principles)', date: '3 Oct', tag: 'Database', slug: 'how-not-to-build-a-db-one-efficient-database-design-principles-37ba' },
  { title: 'Outline: Add Prisma ORM to a Node.js project using PostgreSQL DB', date: '1 Oct', tag: 'Node.js', slug: 'outline-add-prisma-orm-to-a-nodejs-project-using-postgresql-db-3j2b' },
  { title: 'How not to build a login & signup system', date: '8 Jun', tag: 'Security', slug: 'how-not-to-build-a-login-signup-system-4fc5' },
  { title: 'One of Those Days: Building from Zero EP001', date: '7 Jun', tag: 'Journal', slug: 'one-of-those-days-building-from-zero-ep001-o8i' },
  { title: 'Build Production-Safe API: Crucial Things Most Junior Devs and Beginners Neglect', date: '7 Mar', tag: 'Backend', slug: 'build-production-safe-api-crucial-things-most-junior-devs-and-beginners-neglect-4ofh' },
  { title: 'How to Fix Function _load_textdomain_just_in_time Error in WordPress', date: '22 Feb', tag: 'WordPress', slug: 'how-to-fix-function-loadtextdomainjustintime-error-in-wordpress-l4d' },
  { title: 'Get Started with CSVParse for Node.js (csv-parse npm package)', date: '13 Feb', tag: 'Node.js', slug: 'get-started-with-csvparse-for-nodejs-csv-parse-npm-package-50oh' },
].map((p) => ({ ...p, href: dev + p.slug }));
