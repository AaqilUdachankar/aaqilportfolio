import zypherHero from '../assets/mockups/zypher-hero.webp';
import zypherWidget from '../assets/mockups/zypher-widget.webp';
import zypherWidgetCrop from '../assets/mockups/zypher-widget-crop.webp';
import zypherDual from '../assets/mockups/zypher-dual.webp';
import zypherSteps from '../assets/mockups/zypher-steps.webp';
import plotwiseDesktop from '../assets/mockups/plotwise-desktop.webp';
import plotwiseMobile from '../assets/mockups/plotwise-mobile.webp';
import innovaxDesktop from '../assets/mockups/innovax.webp';
import innovaxMobile from '../assets/mockups/innovax-mobile.webp';
import velnovaxDesktop from '../assets/mockups/velnovax.webp';
import velnovaxMobile from '../assets/mockups/velnovax-mobile.webp';
import spyltDesktop from '../assets/mockups/spylt.webp';
import spyltMobile from '../assets/mockups/spylt-mobile.webp';
import mentoraDesktop from '../assets/mockups/mentora-desktop.webp';
import mentoraMobile from '../assets/mockups/mentora-mobile.webp';
import collabEditorDesktop from '../assets/mockups/collab-editor-desktop.webp';
import collabEditorMobile from '../assets/mockups/collab-editor-mobile.webp';

export const PROJECTS = [
  {
    id: 'zypher-ai',
    index: '01',
    title: 'Zypher AI',
    category: 'AI Voice SaaS Platform',
    tags: ['Voice AI', 'SaaS Product'],
    year: '2026',
    domainLabel: 'zypher-ai.app',
    desktopImage: zypherHero,
    mobileImage: zypherWidgetCrop,
    gallery: [
      { src: zypherHero, label: 'Landing & Builder Hero' },
      { src: zypherWidget, label: 'Interactive Voice Widget' },
      { src: zypherDual, label: 'Theme & Assistant Preview' },
      { src: zypherSteps, label: '4-Step Embed Onboarding' },
    ],
    description:
      'Voice AI for modern websites — a SaaS platform to create, customize, train, and embed an intelligent voice-enabled assistant that talks to visitors and helps them navigate sites instantly.',
    technologies: ['React', 'Voice AI', 'Tailwind CSS', 'Node.js', 'Embed Script'],
    visualType: 'zypher',
    liveUrl: null,
    githubUrl: null,
    caseStudy: {
      role: 'Product Design & Full-Stack Development',
      overview:
        'Designed and engineered Zypher AI to let any website owner build, theme, train, and embed a conversational voice assistant with a single script tag in four guided steps.',
      highlights: [
        'Customizable dark/light voice assistant widget with real-time listening waveform and theme presets.',
        'Simple 4-step builder workflow: Sign Up, Customize assistant, Train on business details, and Embed anywhere.',
        'Clean emerald-lime editorial aesthetic with live interactive assistant preview.',
      ],
      interactiveDemoNote: 'Swipe or click through the 4 captured Zypher AI product screens above.',
    },
  },
  {
    id: 'plotwise-ai',
    index: '02',
    title: 'PlotWise AI',
    category: 'AI-Powered Full-Stack',
    tags: ['AI Full-Stack', 'MERN & Gemini'],
    year: '2025',
    domainLabel: 'plotwise-client.onrender.com',
    desktopImage: plotwiseDesktop,
    mobileImage: plotwiseMobile,
    description:
      'An AI-based real estate investment decision-support platform analyzing Indian infrastructure, connectivity, and growth signals across 10 cities and 29+ tracked areas.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini API'],
    visualType: 'plotwise',
    liveUrl: 'https://plotwise-client.onrender.com/',
    githubUrl: null,
    caseStudy: {
      role: 'UI/UX Design & Full-Stack Architecture',
      overview:
        'PlotWise AI transforms fragmented property and municipal data into structured, conversational spatial intelligence for buyers and analysts.',
      highlights: [
        'Tracks 10 Indian cities and 29+ areas with transparent, source-linked infrastructure signals.',
        'Gemini API synthesis layer turning raw regional attributes into concise investment briefs.',
        'Responsive desktop & mobile experience designed for calm, legible decision support.',
      ],
      interactiveDemoNote: 'Live deployment hosted on Render — click Visit Live Site to explore.',
    },
  },
  {
    id: 'innovax',
    index: '03',
    title: 'INNOVAX Hackathon',
    category: 'Creative Web Design',
    tags: ['Hackathon', 'React & Motion'],
    year: '2025',
    domainLabel: 'innovax-hackathon.vercel.app',
    desktopImage: innovaxDesktop,
    mobileImage: innovaxMobile,
    description:
      'INNOVAX: Build. Innovate. Impact. An online developer-focused hackathon platform by Velnovax Technologies combining bold cobalt typography, 3D visual elements, and interactive countdowns.',
    technologies: ['React', 'Tailwind CSS', 'GSAP', 'JavaScript'],
    visualType: 'innovax',
    liveUrl: 'https://innovax-hackathon.vercel.app/',
    githubUrl: null,
    caseStudy: {
      role: 'UI/UX Design & Frontend Development',
      overview:
        'Designed and built the official web experience for INNOVAX, an online hackathon by Velnovax Technologies centered on rapid prototyping, clear registration flows, and high-contrast visual energy.',
      highlights: [
        'Cobalt blue (#0A2BD8) and electric azure (#217CFF) identity paired with violet highlights (#954BFC).',
        'Structured tracks, timeline, and participant onboarding tailored for desktop and mobile builders.',
        'Smooth scroll choreography and crisp typographic hierarchy.',
      ],
      interactiveDemoNote: 'Live deployment available via Visit Live Site.',
    },
  },
  {
    id: 'velnovax',
    index: '04',
    title: 'Velnovax Technologies',
    category: 'Agency & AI Engineering',
    tags: ['AI & Software', 'Corporate Web'],
    year: '2025',
    domainLabel: 'velnovax-website.vercel.app',
    desktopImage: velnovaxDesktop,
    mobileImage: velnovaxMobile,
    description:
      'Engineering intelligent digital solutions that drive growth — showcasing AI automation, software engineering, cloud & DevOps, and enterprise digital products.',
    technologies: ['React', 'Tailwind CSS', 'Motion', 'Responsive UI'],
    visualType: 'velnovax',
    liveUrl: 'https://velnovax-website.vercel.app/',
    githubUrl: null,
    caseStudy: {
      role: 'UI/UX Design & Frontend Architecture',
      overview:
        'Crafted a clean, trust-focused engineering studio platform highlighting Velnovax Technologies’ capabilities across AI automation, enterprise platforms, and cloud infrastructure.',
      highlights: [
        'Crisp off-white (#F5F7FB) canvas paired with royal blue (#1457E8) and deep navy (#101A30) typography.',
        'Structured service pillars covering AI solutions, software engineering, cloud & DevOps, and digital products.',
        'Clear consultation & partnership pathways across desktop and mobile viewports.',
      ],
      interactiveDemoNote: 'Live deployment available via Visit Live Site.',
    },
  },
  {
    id: 'spylt-milk',
    index: '05',
    title: 'SPYLT Milk Experience',
    category: 'Creative Motion & Brand Clone',
    tags: ['GSAP Scroll', 'Creative Dev'],
    year: '2025',
    domainLabel: 'chugspyltclone.vercel.app',
    desktopImage: spyltDesktop,
    mobileImage: spyltMobile,
    description:
      'An interactive creative frontend recreation of the SPYLT Milk brand experience, pairing rich cocoa-and-cream aesthetics with kinetic typography and scroll-driven storytelling.',
    technologies: ['React', 'GSAP', 'Tailwind CSS', 'ScrollTrigger'],
    visualType: 'spylt',
    liveUrl: 'https://chugspyltclone.vercel.app/',
    githubUrl: null,
    caseStudy: {
      role: 'Motion Frontend & Interaction Craft',
      overview:
        'Recreated a high-energy beverage brand showcase focused on tactile product presentation, warm cream (#FAEADE) and deep cocoa (#7F3B2D) contrast, and fluid scroll pacing.',
      highlights: [
        'Expressive display typography and rich cocoa/caramel palette (#FAEADE, #7F3B2D, #A26833).',
        'Scroll-synchronized reveals and responsive section transitions across desktop and mobile.',
        'Tuned transform/opacity animations for smooth playback.',
      ],
      interactiveDemoNote: 'Live deployment available via Visit Live Site.',
    },
  },
  {
    id: 'mentora',
    index: '06',
    title: 'Mentora',
    category: 'EdTech & Mentorship Platform',
    tags: ['Product Design', 'Web App'],
    year: '2025',
    domainLabel: 'mentora-seven-puce.vercel.app',
    desktopImage: mentoraDesktop,
    mobileImage: mentoraMobile,
    description:
      "India's leading verified 1-on-1 mentorship platform — connecting students with background-checked tutors across CBSE, ICSE, NEET, JEE, Coding, and 300+ subjects.",
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Full-Stack'],
    visualType: 'mentora',
    liveUrl: 'https://mentora-seven-puce.vercel.app/',
    githubUrl: null,
    caseStudy: {
      role: 'Product UI/UX & Frontend Engineering',
      overview:
        'Built a mentorship discovery and live 1-on-1 class platform featuring instant subject/city search, map view, verified tutor profiles, and structured learning flows.',
      highlights: [
        'Instant search across 300+ subjects and city areas with popular quick-filter chips.',
        'Live 1-on-1 mentorship showcase card with verified badges, ratings, and instant slot indicators.',
        'Deployed live on Vercel with full desktop and mobile responsiveness.',
      ],
      interactiveDemoNote: 'Live deployment available via Visit Live Site.',
    },
  },
  {
    id: 'collaborative-code-editor',
    index: '07',
    title: 'Collaborative Code Editor',
    category: 'Full-Stack Platform',
    tags: ['Full-Stack', 'Socket.IO'],
    year: '2024',
    domainLabel: 'real-time-code-editor-beige.vercel.app',
    desktopImage: collabEditorDesktop,
    mobileImage: collabEditorMobile,
    description:
      'CollabIDE — a real-time collaborative coding environment with integrated terminal, workspace explorer, live collaborator sync, and multi-user code execution.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO'],
    visualType: 'editor',
    liveUrl: 'https://real-time-code-editor-beige.vercel.app/',
    githubUrl: null,
    caseStudy: {
      role: 'Product Design & Full-Stack Engineering',
      overview:
        'Built CollabIDE, a synchronized VS Code-style workspace allowing distributed developers and teams to create projects, co-author files, and execute code together in real time.',
      highlights: [
        'Room-based Socket.IO state synchronization with live active collaborator indicators.',
        'Workspace file tree, integrated terminal, Run button, and command palette shortcuts.',
        'Persistent project snapshots stored via Express and MongoDB.',
      ],
      interactiveDemoNote: 'Live deployment available via Visit Live Site.',
    },
  },
  {
    id: 'pinterest-affiliate-automation',
    index: '08',
    title: 'Pinterest Affiliate Automation',
    category: 'AI Automation SaaS',
    tags: ['SaaS Concept', 'AI Automation'],
    year: '2025',
    domainLabel: 'automation-saas',
    description:
      'An automation-focused SaaS concept designed to simplify affiliate product discovery, Pinterest content generation, and pin scheduling.',
    technologies: ['MERN Stack', 'AI APIs', 'Automation'],
    visualType: 'automation',
    liveUrl: null,
    githubUrl: null,
    caseStudy: {
      role: 'Product Concept, UX Flow & System Design',
      overview:
        'An end-to-end editorial automation pipeline connecting product curation, AI copy/visual drafting, and timed board publishing.',
      highlights: [
        'Three-stage pipeline: product discovery, AI-assisted pin copy generation, and queue scheduling.',
        'Modular MERN dashboard architecture designed for batch content review.',
        'Calm workflow clarity over cluttered analytics.',
      ],
      interactiveDemoNote: '3-stage workflow preview.',
    },
  },
  {
    id: 'custom-qr-generator',
    index: '09',
    title: 'Custom QR Code Generator',
    category: 'UI/UX & Frontend Tool',
    tags: ['UI/UX Design', 'React App'],
    year: '2024',
    domainLabel: 'qr-studio',
    description:
      'A simple and intuitive tool for generating customized QR codes through a clean and accessible interface.',
    technologies: ['React', 'JavaScript', 'CSS'],
    visualType: 'qrcode',
    liveUrl: null,
    githubUrl: null,
    caseStudy: {
      role: 'UI/UX Design & Frontend Implementation',
      overview:
        'A focused utility crafted around instant feedback, accessible color contrast checks, and crisp vector-ready output.',
      highlights: [
        'Real-time matrix preview with instant foreground/background palette customization.',
        'Zero-clutter single-screen layout designed for fast, effortless generation.',
        'Accessible keyboard controls and contrast-safe defaults.',
      ],
      interactiveDemoNote: 'Live interactive QR pattern preview available inside the card & modal.',
    },
  },
];
