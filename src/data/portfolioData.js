/**
 * Static Portfolio Data — Md. Israfil Alam
 * ----------------------------------------
 * Centralized static data structure so it can easily be swapped
 * with an API / database / CMS fetch in the future.
 */

export const withBase = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const profileData = {
  brandName: 'Israfil',
  badge: "I'M A SOFTWARE DEVELOPER",
  headlineLine1Prefix: "Hi, I’m",
  headlineName: 'Israfil',
  headlineLine2: 'I build scalable apps.',
  fullName: 'Md. Israfil Alam',
  heroBio:
    'I am an aspiring Software Developer and Computer Science and Engineering student majoring in Software Development, passionate about crafting scalable, user-centric applications with modern web technologies, design patterns, and clean architecture.',
  aboutEyebrow: 'ABOUT ME',
  aboutHeading: "I'm passionate about creating digital solutions",
  aboutBio:
    'I am currently learning and building across modern Web Development, Java OOP, and UI/UX Design—combining strong fundamentals in data structures, SRS documentation, and agile project management with foundational knowledge in data science and AI.',
  email: 'mdisrafilalam1089@gmail.com',
  phone: '+880 1718-552243',
  phoneRaw: '+8801718552243',
  whatsappUrl: 'https://wa.me/8801718552243',
  dob: '28 February 2003',
  location: 'Naogaon, Rajshahi',
  currentCity: 'Mirpur-1, 1216 Dhaka, Bangladesh',
  availability: 'Mon – Sat • 9:00 AM – 8:00 PM',
  githubUrl: 'https://github.com/alam43',
  githubHandle: 'github.com/alam43',
  linkedinUrl: 'https://www.linkedin.com/in/md-israfil-alam-500037339/',
  facebookUrl: 'https://www.facebook.com/mdisrafil.alam.18400',
  instagramUrl:
    'https://www.instagram.com/i_am_rabby77?hvrq=Nzhka3RiZWpkazJl&utm_source=qr',
  cvUrl: withBase('Md_Israfil_Alam_CV.pdf'),
  cvFilename: 'Md_Israfil_Alam_CV.pdf',
  portraitSrc: withBase('images/about-photo.jpg'),
  aboutPhotoSrc: withBase('images/Rabby.png'),
  codeSnippet: {
    name: 'Md. Israfil Alam',
    skills: ['Java', 'JavaScript', 'React'],
    passion: 'Crafting scalable user-centric apps',
  },
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export const heroTechBadges = [
  { label: 'HTML5', short: '5', bg: 'bg-orange-600/90', text: 'text-white' },
  { label: 'CSS3', short: '3', bg: 'bg-blue-600/90', text: 'text-white' },
  { label: 'JavaScript', short: 'JS', bg: 'bg-amber-400', text: 'text-slate-950', icon: withBase('images/icons/js.png') },
  { label: 'React', short: 'Re', bg: 'bg-sky-500/20', text: 'text-sky-400', icon: withBase('images/icons/react.png') },
  { label: 'Node.js', short: 'No', bg: 'bg-emerald-500/20', text: 'text-emerald-400', icon: withBase('images/icons/nodejs.png') },
  { label: 'MongoDB', short: 'DB', bg: 'bg-green-500/20', text: 'text-green-400', icon: withBase('images/icons/mongo.png') },
  { label: 'Java', short: 'Jv', bg: 'bg-rose-500/20', text: 'text-rose-300' },
  { label: 'Git', short: 'Git', bg: 'bg-orange-500/20', text: 'text-orange-400' },
];

export const aboutStats = [
  {
    id: 'education',
    value: 'DIU ’26',
    label: 'BSc in CSE (Current)',
    icon: 'graduation',
  },
  {
    id: 'projects',
    value: '4+',
    label: 'Projects Built',
    icon: 'code',
  },
  {
    id: 'aws',
    value: 'AWS',
    label: 'Cloud Foundations Certified',
    icon: 'award',
  },
  {
    id: 'leadership',
    value: 'DIUDC',
    label: 'Debate Event Organizer',
    icon: 'users',
  },
];

export const skillBars = [
  { name: 'HTML5 & CSS3', level: 92, tag: '5', color: 'from-orange-500 to-amber-400' },
  { name: 'React.js', level: 84, tag: 'Re', icon: withBase('images/icons/react.png'), color: 'from-violet-500 to-indigo-500' },
  { name: 'Node.js', level: 78, tag: 'No', icon: withBase('images/icons/nodejs.png'), color: 'from-violet-500 to-indigo-500' },

  { name: 'JavaScript', level: 88, tag: 'JS', icon: withBase('images/icons/js.png'), color: 'from-violet-500 to-indigo-500' },
  { name: 'Tailwind CSS', level: 90, tag: 'TW', color: 'from-violet-500 to-indigo-500' },
  { name: 'MongoDB', level: 76, tag: 'DB', icon: withBase('images/icons/mongo.png'), color: 'from-violet-500 to-indigo-500' },

  { name: 'Java & OOP', level: 88, tag: 'Jv', color: 'from-violet-500 to-indigo-500' },
  { name: 'C / C++', level: 84, tag: 'C++', color: 'from-violet-500 to-indigo-500' },
  { name: 'Git & GitHub', level: 85, tag: 'Git', color: 'from-violet-500 to-indigo-500' },
];

export const additionalSkills = [
  'MVC Architecture',
  'Data Structures',
  'Software Design Patterns',
  'SRS Documentation',
  'Selenium Testing',
  'Power BI',
  'VS Code & NetBeans',
  'Android Studio & Xcode',
  'Agile Project Management',
  'Data Science & AI',
];

export const projects = [
  {
    id: 'equiguard-ai',
    number: '01',
    title: 'EquiGuard AI: Bias Audit Suite',
    shortDesc: 'Enterprise UI/UX dashboard for AI fairness & bias mitigation',
    category: 'UI/UX Design',
    role: 'UI/UX Designer • Academic Course Project',
    thumbnail: withBase('images/projects/equiguard-ai.png'),
    liveUrl: 'https://alam43.github.io/Algorithmic-Bias-Audit-Dashboard/',
    githubUrl:
      'https://github.com/alam43/Algorithmic-Bias-Audit-Dashboard-Assignment',
    previewTheme: 'from-[#1b1236] via-[#131029] to-[#0b0a17]',
    summary:
      'Designed an end-to-end enterprise dashboard interface to help AI auditors and data scientists detect, analyze, and mitigate algorithmic bias across protected demographics.',
    tags: ['UI/UX Design', 'Audit Analytics', 'Data Visualization', 'AI Fairness'],
    highlights: [
      {
        label: 'Information Architecture & Clarity',
        detail:
          'Structured multi-layered workflows across Executive Overview, Audit Analytics, Bias Mitigation Studio, and Compliance Logs to reduce cognitive load.',
      },
      {
        label: 'Data-Heavy UI & Visualization',
        detail:
          'Designed clear visual hierarchies for disparate impact ratios, confusion matrix comparisons, and feature correlation heatmaps.',
      },
      {
        label: 'Interactive Control Systems',
        detail:
          'Crafted intuitive sliders and simulation previews allowing users to test fairness-vs-accuracy trade-offs and threshold tuning in real time.',
      },
    ],
  },
  {
    id: 'english-janala',
    number: '02',
    title: 'English Janala Learning App',
    shortDesc: 'Interactive educational platform for English vocabulary & lessons',
    category: 'Web & Frontend',
    role: 'Frontend Developer • Web Application',
    thumbnail: withBase('images/projects/english-janala.png'),
    liveUrl: 'https://alam43.github.io/English-Janala/',
    githubUrl: 'https://github.com/alam43/English-Janala',
    previewTheme: 'from-[#141b36] via-[#0f162e] to-[#090c18]',
    summary:
      'Developed an interactive front-end educational platform designed to help learners explore English lessons and build vocabulary seamlessly.',
    tags: ['JavaScript', 'Tailwind CSS', 'lesson.js', 'Responsive UI'],
    highlights: [
      {
        label: 'Dynamic Lesson & Vocabulary Engine',
        detail:
          'Powered by modular JavaScript (lesson.js) to dynamically load lesson levels, word meanings, and interactive modals.',
      },
      {
        label: 'Modern Responsive UI',
        detail:
          'Styled with Tailwind CSS for a clean, accessible layout across desktop and mobile devices.',
      },
      {
        label: 'Structured Learning Flow',
        detail:
          'Includes a hero onboarding section, interactive lesson tabs, FAQ accordion, and quick authentication modal flows.',
      },
    ],
  },
  {
    id: 'multi-view-calendar',
    number: '03',
    title: 'Multi-View Calendar & Planner',
    shortDesc: 'Zero-dependency scheduling app with Day/Week/Month/Year views',
    category: 'Web & Frontend',
    role: 'Web Developer • Vanilla JS App',
    thumbnail: withBase('images/projects/multi-view-calendar.png'),
    githubUrl: 'https://github.com/alam43/Responsive-calender',
    previewTheme: 'from-[#101c28] via-[#0d1421] to-[#080a14]',
    summary:
      'Developed a lightweight, zero-dependency calendar and scheduling web application using semantic HTML5, CSS Grid, and Vanilla JavaScript.',
    tags: ['HTML5', 'CSS Grid', 'Vanilla JS', 'localStorage'],
    highlights: [
      {
        label: 'Multi-View Navigation',
        detail:
          'Seamless switching between Day, Week, Month, and full-Year overview grids with quick "Today" navigation.',
      },
      {
        label: 'Event Management & Persistence',
        detail:
          'Interactive modal to add, view, and delete custom events alongside built-in holiday tags, saved locally via browser localStorage.',
      },
      {
        label: 'Live Event Search',
        detail:
          'Real-time search bar with instant dropdown filtering that jumps directly to the selected event date.',
      },
      {
        label: 'Responsive Grid Layout',
        detail:
          'Fluid typography (clamp()) and adaptive CSS Grid styling tailored for both desktop and mobile viewports.',
      },
    ],
  },
  {
    id: 'bank-management-system',
    number: '04',
    title: 'Bank Management System',
    shortDesc: 'Java OOP banking application with secure transaction workflows',
    category: 'Java & OOP',
    role: 'Java Developer • Software Project',
    liveUrl: 'https://alam43.github.io/BANK-MANAGEMNET-SYSTEM/',
    githubUrl: 'https://github.com/alam43/BANK-MANAGEMNET-SYSTEM',
    previewTheme: 'from-[#1f1333] via-[#121124] to-[#080912]',
    summary:
      'Developed a Java-based Bank Management System using Object-Oriented Programming (OOP) with secure and efficient data handling.',
    tags: ['Java', 'OOP', 'Account Management', 'Transactions'],
    highlights: [
      {
        label: 'Account & Transaction Features',
        detail:
          'Implemented customer account management, deposits, withdrawals, fund transfers, and balance inquiries.',
      },
      {
        label: 'OOP Design & Data Integrity',
        detail:
          'Focused on clean Object-Oriented architecture, encapsulation, and reliable data handling.',
      },
    ],
  },
];

export const education = [
  {
    id: 'diu',
    degree: 'BSc in Computer Science & Engineering',
    institution: 'Daffodil International University',
    period: '2023 – 2026',
    status: 'Current (CGPA: 3.40 / 4.00)',
    location: 'Dhaka, Bangladesh',
    website: 'https://daffodilvarsity.edu.bd',
    websiteLabel: 'daffodilvarsity.edu.bd',
  },
  {
    id: 'hsc',
    degree: 'HSC',
    institution: 'NS Govt. College',
    period: '2019 – 2021',
    status: 'Final Grade: 5.00 / 5.00',
    location: 'Natore, Bangladesh',
    website: 'https://nsc.edu.bd',
    websiteLabel: 'nsc.edu.bd',
  },
  {
    id: 'ssc',
    degree: 'SSC',
    institution: 'BIAM Laboratory School and College',
    period: '2017 – 2019',
    status: 'Final Grade: 4.78 / 5.00',
    location: 'Atrai, Naogaon, Bangladesh',
    website: 'https://www.blscatrai.com/',
    websiteLabel: 'blscatrai.com',
  },
];

export const certifications = [
  {
    id: 'aws',
    title: 'AWS Academy Graduate – AWS Academy Cloud Foundations',
    issuer: 'AWS Academy',
    date: 'April 15, 2025 (20 Hours)',
    credential: 'Credly Digital Badge',
    description:
      'Completed a 20-hour foundational cloud computing program covering core AWS services, cloud architecture, security, pricing models, and cloud deployment fundamentals.',
  },
];

export const volunteering = [
  {
    id: 'diudc',
    role: 'Event Organizer – DIUDC Debate Mohajoggo 1431 ("Amio Jitte Chai")',
    organization:
      'Daffodil International University Debating Club (DIUDC) & Democracy International',
    description:
      'Contributed to organizing and executing every phase of the "Amio Jitte Chai" debate festival while developing event coordination, teamwork, critical thinking, and leadership skills.',
    tags: [
      'Event Coordination',
      'Leadership',
      'Teamwork',
      'Public Speaking & Debate',
      'Civic Engagement',
    ],
  },
  {
    id: 'cpc',
    role: 'Executive Member – Computer & Programming Club',
    organization: 'Daffodil International University (DIU CPC)',
    website: 'https://cpc.daffodilvarsity.edu.bd',
    description:
      'Assisted in organizing and promoting programming activities, community service initiatives, and collaborative events with fellow club members.',
    tags: ['Community Initiatives', 'Event Planning', 'Collaboration'],
  },
];

export const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/alam43', isGithub: true, external: true },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/md-israfil-alam-500037339/',
    isLinkedin: true,
    external: true,
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/mdisrafil.alam.18400',
    icon: withBase('images/icons/facebook.png'),
    external: true,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/i_am_rabby77?hvrq=Nzhka3RiZWpkazJl&utm_source=qr',
    icon: withBase('images/icons/insta.png'),
    external: true,
  },
];
