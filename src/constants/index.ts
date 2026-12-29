import comfee1 from '../app/assets/projects/comfee1.jpg';
import comfee2 from '../app/assets/projects/comfee2.jpg';
import comfee3 from '../app/assets/projects/comfee3.jpg';
import comfee4 from '../app/assets/projects/comfee4.jpg';
import comfee5 from '../app/assets/projects/comfee5.jpg';
import tara1 from '../app/assets/projects/tara1.png';
import tara2 from '../app/assets/projects/tara2.png';
import tara3 from '../app/assets/projects/tara3.png';
import tara4 from '../app/assets/projects/tara4.png';
import tara5 from '../app/assets/projects/tara5.png';
import agap1 from '../app/assets/projects/agap1.png';
import agap2 from '../app/assets/projects/agap2.png';
import agap3 from '../app/assets/projects/agap3.png';
import agap4 from '../app/assets/projects/agap4.png';
import agap5 from '../app/assets/projects/agap5.png';
import agap6 from '../app/assets/projects/agap6.png';
import agap7 from '../app/assets/projects/agap7.png';
import bj1 from '../app/assets/projects/bj1.png';
import bj2 from '../app/assets/projects/bj2.png';
import bj3 from '../app/assets/projects/bj3.png';
import type { CaseStudy, Highlight } from '../types';



export const DISPLAY = "'Playfair Display', Georgia, serif";
export const BODY = "'Lato', sans-serif";
export const MONO = "'DM Mono', monospace";

export const navLinks = [
  { id: 'quote', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const projects = [
  {
    name: 'Comfee',
    desc: 'A social coffee app for sharing tastes, discovering hidden gems, and connecting with coffee lovers.',
    tech: ['React Native', 'Android', 'Supabase'],
    github: 'https://github.com/YxaBlue/Comfee',
    apk: 'https://drive.google.com/file/d/1rowXyPLT-y7YoKIP0400VOK9PsQrGnPt/view?usp=sharing',
    flowerColor: '#d4758a',
    petalColor: '#f0c0d4',
    centerColor: '#7a3248',
    stemColor: '#4a6741',
  },
  {
    name: 'TARA',
    desc: 'Tech Access Reskilling with AI — An AI-powered platform for accessible tech learning and personalized reskilling opportunities.',
    tech: ['Python', 'Flet', 'AI'],
    github: 'https://github.com/Ileryadeh/TARA_App',
    flowerColor: '#d4a830',
    petalColor: '#f5d878',
    centerColor: '#6b4800',
    stemColor: '#4a6741',
  },
  {
    name: 'BlackJack Mafia',
    desc: 'A mafia-themed Blackjack game developed with the Godot Engine featuring bonus moves, strategic twists, and crime-inspired gameplay mechanics.',
    tech: ['Godot Engine', 'GDScript', 'Game'],
    github: 'https://github.com/Ileryadeh/BlackJackMafia',
    flowerColor: '#52a04a',
    petalColor: '#90c48c',
    centerColor: '#2a5c24',
    stemColor: '#3a5232',
  },
  {
    name: 'Agap',
    desc: 'An e-referral and emergency response platform that uses Medical NLP, real-time mapping, and hospital system integration to optimize EMT dispatch, patient routing, and healthcare coordination.',
    tech: ['Frontend', 'UI Design'],
    figma: 'https://www.figma.com/proto/TqeKo4UvIzfsad8tAZj47i/Prototype?node-id=65-112&starting-point-node-id=65%3A112&t=dxYXmqYDbmmdKOCq-1',
    flowerColor: '#5a88c8',
    petalColor: '#9ab8e8',
    centerColor: '#1e4888',
    stemColor: '#4a6741',
  },
  {
    name: 'First Aid Chatbot',
    desc: 'A chatbot that gives step-by-step first aid guidance, using retrieval-augmented generation to base its answers on reference material.',
    tech: ['Llama', 'RAG', 'NLP'],
    flowerColor: '#9a68c8',
    petalColor: '#d4b0f0',
    centerColor: '#4a2478',
    stemColor: '#4a6741',
  },
  {
    name: 'Satellite Image Classification',
    desc: 'Evaluates how a model trained on EuroSAT images performs on Philippine satellite tiles.',
    tech: ['Image Processing', 'EuroSAT'],
    flowerColor: '#c87840',
    petalColor: '#e8b07a',
    centerColor: '#6a3410',
    stemColor: '#4a6741',
  },
];

export const highlights: Highlight[] = [
  {
    title: 'I lead software teams',
    text: 'I lead 4–5 developers and 3–5 QA testers, interview applicants for tech roles, and present progress and plans to the CEO and CTO.',
    target: 'experience',
  },
  {
    title: 'I plan with data',
    text: 'I built a Monte Carlo simulation that assesses developer performance and predicts a tentative project timeline.',
    target: 'experience',
  },
  {
    title: 'I design and code',
    text: "I'm also a UI/UX designer and developer, and I've been building software since 2023.",
  },
  {
    title: 'I understand how AI works',
    text: "I've studied and worked with machine learning, image processing and natural language processing, beyond using tools like Claude and ChatGPT.",
    target: 'projects',
  },
];

export const nCompass = {
  name: 'N-Compass TV',
  dates: 'June 2026 – Present',
  roles: ['Project Manager (Intern)', 'UI/UX Designer (Intern)'],
  intro: 'I work directly with the CTO and lead 4–5 developers and 3–5 QA testers on a SaaS platform.',
  items: [
    { label: 'Delivery', text: "Plan sprints, turn the CTO's requests into clear tasks in Jira, and follow them through development and QA" },
    { label: 'Releases', text: 'Monitor the project launch and version releases' },
    { label: 'Costs', text: 'Built a tool that breaks down third-party API spending' },
    { label: 'Quality', text: 'Created a score breakdown that developers build from and QA tests against' },
    { label: 'Forecasting', text: 'Built a Monte Carlo simulation to assess developer performance and predict a tentative project timeline' },
    { label: 'Hiring', text: 'Interviewed applicants for tech roles' },
    { label: 'Leadership updates', text: 'Present progress, costs, simulation results and future plans to the CEO and CTO' },
    { label: 'Design', text: 'Design interfaces for selected features of the platform' },
  ],
};

export const caseStudies: CaseStudy[] = [
  {
    title: 'SaaS Platform (confidential)',
    role: 'Project Manager for 4–5 developers and 3–5 QA testers',
    challenge: "Turn the CTO's requirements into working features while keeping API costs visible.",
    whatIDid: [
      'Planned sprints and tracked tasks and progress in Jira',
      'Defined how key features and error handling should work',
      'Built an API cost breakdown tool',
      'Created a score breakdown as a shared reference for developers and QA',
      'Built a Monte Carlo simulation to assess developer performance and predict a tentative project timeline',
      'Monitored the launch and version releases',
    ],
    outcome: 'Developers and QA work from the same requirements, API spending is tracked in one place, and the CEO and CTO see progress, costs and plans in one presentation.',
  },
];

export const skillShelves = [
  {
    label: 'Project Management & Design',
    note: 'Sprint planning, requirements, cost monitoring, QA coordination, release monitoring. Adaptable to ClickUp, Monday.com, and similar tools.',
    names: ['Jira', 'Google Workspace', 'Figma', 'GitHub'],
  },
  {
    label: 'AI & Development',
    note: 'Machine learning, image processing, NLP, RAG, Llama',
    names: ['Claude', 'Python', 'React / React Native', 'TypeScript', 'PostgreSQL'],
  },
];

export const COMFEE_SCREENS = [comfee1, comfee2, comfee3, comfee4, comfee5];

export const AGAP_SCREENS = [agap1, agap2, agap3, agap4, agap5, agap6, agap7];

export const TARA_SCREENS = [tara1, tara2, tara3, tara4, tara5];

export const BLACKJACK_MAFIA_SCREENS = [bj1, bj2, bj3, '/videos/bj_mafia.mp4'];

export const FLOWER_COLORS: Record<string, { petal: string; center: string }> = {
  'React / React Native': { petal: '#70e8f8', center: '#10b0d0' },
  'TypeScript':   { petal: '#78b0f8', center: '#2858c8' },
  'Python':       { petal: '#f8d470', center: '#d0a010' },
  'GitHub':       { petal: '#c0a0e8', center: '#6838c0' },
};

export const PETAL_ANGLES = [0, 60, 120, 180, 240, 300];

export const VINE_H = 260;
export const VINE_SECTION_Y = [10, 60, 109, 159, 208, 258];
export const VINE_PATH_LEN = 290;
export const VINE_PATH = `M22 10 Q19 35 22 60 Q25 85 22 109 Q19 134 22 159 Q25 184 22 208 Q19 233 22 258`;

export const BUTTERFLIES = [
  { id: 0, startX: 12,  startY: 22,  color1: '#f5a0c8', color2: '#e060a0', scale: 0.85, duration: 18, delay: 0,    driftX: 14,  driftY: -12 },
  { id: 1, startX: 78,  startY: 35,  color1: '#f5d878', color2: '#d4a830', scale: 0.7,  duration: 22, delay: 3,    driftX: -10, driftY: 18  },
  { id: 2, startX: 55,  startY: 15,  color1: '#9ab8e8', color2: '#5a88c8', scale: 0.9,  duration: 26, delay: 6,    driftX: 18,  driftY: 10  },
  { id: 3, startX: 88,  startY: 72,  color1: '#b0e8a8', color2: '#5a9c55', scale: 0.75, duration: 20, delay: 9,    driftX: -16, driftY: -8  },
  { id: 4, startX: 30,  startY: 80,  color1: '#f0b07a', color2: '#c87840', scale: 0.8,  duration: 24, delay: 12,   driftX: 12,  driftY: -16 },
  { id: 5, startX: 65,  startY: 55,  color1: '#d4a0f0', color2: '#9040c8', scale: 0.65, duration: 19, delay: 4,    driftX: -8,  driftY: 14  },
];
