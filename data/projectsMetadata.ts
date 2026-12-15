import { Project } from '../types/portfolio';

/**
 * Projects Metadata — Complete
 * 7 featured projects with engineering notes
 */

export const projects: Project[] = [
  {
    id: '10',
    tags: ['Internship Board', 'TypeScript', 'Next.js', 'Filtering'],
    title: 'Internship Board',
    shortDescription: 'A curated internship listing platform with filtering by work type and search across companies, roles, and locations.',
    fullDescription: 'A Next.js app displaying 10 internship opportunities from top tech companies. Filter by remote/onsite/hybrid work type, search by company/role/location, and view detailed internship descriptions with application links.',
    technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
    image: './assets/images/10-internship-board.svg',
    demoUrl: 'https://olayinka-olaniran.github.io/Assessment_Project_10/',
    repoUrl: 'https://github.com/Olayinka-Olaniran/Assessment_Project_10',
    engineeringNotes: {
      problem: 'Needed a curated platform to showcase 10 internship opportunities from top tech companies with filtering and search functionality.',
      keyDecision: 'Used Next.js with TypeScript for type safety, Tailwind CSS for styling, and React useState for client-side filtering state. Each internship card provides key details at a glance.',
      challenge: 'Getting the TypeScript types correct for the internship data structure, especially the union type for work filters, required careful design to avoid the "Argument of type string is not assignable to parameter of type SetStateError" issue.',
      hindsight: 'The type refinement using Exclude<> resolved the build error and made the filter UI much more robust.'
    },
    skillsUsed: ['react', 'typescript', 'next.js', 'tailwind css', 'useState', 'filtering']
  },
  {
    id: '11',
    tags: ['Price Comparison', 'Next.js API Routes', 'Auth', 'TypeScript'],
    title: 'DealScout — Nigerian Price Comparison',
    shortDescription: 'Compare prices, condition (new vs used) and review quality across Jumia, Jiji, Slot, 3CHUB and PayPorte — 617 real harvested listings plus a server-side live search.',
    fullDescription: 'DealScout links shoppers to live listings on Jumia (470), Jiji (108), Slot (51) plus registered live-search stores 3CHUB and PayPorte — 617 NGN-priced products, ≥50 per category, each surfaced with condition and review-count quality so a cheaper used listing is never mistaken for a better deal. Catalogue tab filters/sorts/paginates client-side; Live-search tab fetches fresh listings server-side across stores whose search pages read server-side (Jumia/3CHUB/PayPorte Shopify feeds, Jiji ?query=), degrading honestly to an open-on-store link for bot-walled stores. Sign-up/login, cart, price alerts and a sell flow run on Next.js API routes over a JSON file store. DealScout never processes payment — every Buy link opens the merchant page with rel="sponsored nofollow".',
    technologies: ['React', 'TypeScript', 'Next.js API Routes', 'Tailwind CSS v4'],
    image: './assets/images/11-ecommerce-storefront.svg',
    demoUrl: 'https://olayinka-olaniran.github.io/Assessment_Project_11/',
    repoUrl: 'https://github.com/Olayinka-Olaniran/Assessment_Project_11',
    engineeringNotes: {
      problem: 'Nigerian shoppers cannot compare the same product across local stores (Jumia new retail vs Jiji pre-owned), seeing only prices without condition or review quality.',
      keyDecision: 'Harvested real listings (Jumia/Jiji/Slot product pages) into a JSON catalogue instead of inventing products; live search runs server-side in lib/extract.ts and honestly reports blocked stores instead of faking offers. Auth/cart/alerts as API routes over a file store; Track modal rendered via createPortal to document.body so fixed positioning escapes the card\'s overflow-hidden.',
      challenge: 'Six stores (Konga, Temu, Shein, eBay, AliExpress, Amazon) all served JS shells/captcha/404 to automated fetchers — live-tested each, dropped them, and kept only the three with readable listings. Also fixed white-on-light pill text (brand colours darkened to WCAG AA) and a ?tab=live highlight that did not react to the URL.',
      hindsight: 'Test reachability before designing around a data source; surface condition and review volume per offer, because the cheapest listing is often used/low-review. Portal modals out of transformed ancestors.'
    },
    skillsUsed: ['react', 'typescript', 'next.js', 'tailwind css v4', 'useState', 'fetch-api', 'async-await', 'form-validation', 'modal-dialogs', 'api routes']
  },
  {
    id: '12',
    tags: ['Resource Directory', 'TypeScript', 'Next.js', 'Filtering'],
    title: 'Resource Directory',
    shortDescription: 'A curated directory of developer tools and resources with category filtering, search, and detail modals.',
    fullDescription: 'A Next.js resource directory featuring 12 developer tools (React docs, Tailwind, TypeScript, Vercel, Supabase, Framer Motion, Radix, Lucide, Zod, shadcn/ui, React Query, MDX). Category filtering, free/total search, and interactive detail modals for each resource.',
    technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
    image: './assets/images/12-resource-directory.svg',
    demoUrl: 'https://olayinka-olaniran.github.io/Assessment_Project_12/',
    repoUrl: 'https://github.com/Olayinka-Olaniran/Assessment_Project_12',
    engineeringNotes: {
      problem: 'Needed a curated directory of developer resources with search and filtering capabilities, all in Next.js with TypeScript.',
      keyDecision: 'Used Next.js with TypeScript and Tailwind CSS, RESOURCES array of 12 dev tools with category/free filters, search functionality, and detail modals using next/link. All conditional classNames correctly use backtick template literals.',
      challenge: 'Ensuring all conditional classNames in the resource cards and modals use backtick syntax (not double-quotes with ${}) to avoid JSX parse failures during build.',
      hindsight: 'Project 12 was the cleanest of the three — all template literals correctly used from the start, making it the most robust of the three Next.js apps.'
    },
    skillsUsed: ['react', 'typescript', 'next.js', 'tailwind css', 'useState', 'filtering', 'modals', 'next/link']
  },
  {
    id: '04',
    tags: ['Data Table', 'Report Cards', 'Live Search'],
    title: 'Student Record System',
    shortDescription: 'Tabbed records manager with live search, editable student data, and automatic report card generation.',
    fullDescription: 'Add, update, and delete student records inline in a table. Live search filters by name. Automatic calculation of totals and averages. Generate per-student report cards with letter grades and personalized remarks based on performance.',
    technologies: ['JavaScript', 'HTML5', 'CSS3'],
    image: './assets/images/04-student-record-system.svg',
    demoUrl: 'https://olayinka-olaniran.github.io/Assessment_Project_4/',
    repoUrl: 'https://github.com/Olayinka-Olaniran/Assessment_Project_4',
    engineeringNotes: {
      problem: 'Needed to build an editable table that could handle multiple data states (new, edit, saved) with input validation and live filtering, all persisted to localStorage.',
      keyDecision: 'Used inline edit-in-place for records rather than a modal form — more intuitive for a data-entry tool.',
      challenge: 'Preventing invalid input (numbers in age/score fields) without blocking legitimate edits required blocking specific key codes (e, E, +, -) on number inputs.',
      hindsight: 'Input type="number" has built-in restrictions, but I added extra guards for a tighter UX. Balancing permissiveness and validation is hard to get right first try.'
    },
    skillsUsed: ['form-validation', 'array-methods', 'dom-manipulation', 'event-delegation']
  },
  {
    id: '07',
    tags: ['Timed Quiz', '3 Categories', 'Data-Driven'],
    title: 'Quiz App',
    shortDescription: 'Timed, category-based quiz with HTML/CSS/JavaScript topics, data-driven from a reusable config file.',
    fullDescription: 'Select a category (HTML, CSS, or JavaScript), answer timed questions with instant feedback, navigate via numbered jump buttons. All questions and feedback live in a separate data file (quizData.js), making the app reusable.',
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'ES6 Modules'],
    image: './assets/images/07-quiz-app.svg',
    demoUrl: 'https://olayinka-olaniran.github.io/Assessment_Project_7/',
    repoUrl: 'https://github.com/Olayinka-Olaniran/Assessment_Project_7',
    engineeringNotes: {
      problem: 'Needed a quiz tool where new questions could be added without touching the app logic — a true data-driven design.',
      keyDecision: 'Separated quiz engine (logic, timing, navigation) from quiz content (questions, answers, feedback). Data lives in quizData.js as an ES6 export.',
      challenge: 'Handling the countdown timer and auto-submit when time runs out required careful state management.',
      hindsight: 'This data-driven approach is a real skill — seeing the boundary between engine and content is how you build reusable tools.'
    },
    skillsUsed: ['error-handling', 'modal-dialogs', 'dom-manipulation']
  },
  {
    id: '08',
    tags: ['Live Weather', 'Open-Meteo API', '°F/°C Toggle'],
    title: 'Weather App',
    shortDescription: 'Real-time weather lookup using Open-Meteo API with state machine error handling and °F/°C toggle.',
    fullDescription: 'Select a location, fetch live weather data, toggle between Celsius and Fahrenheit. Explicit state machine handles Idle → Loading → Success/Error flow with distinct UI per state.',
    technologies: ['JavaScript', 'HTML5', 'CSS3'],
    image: './assets/images/08-weather-app.svg',
    demoUrl: 'https://olayinka-olaniran.github.io/Assessment_Project_8/',
    repoUrl: 'https://github.com/Olayinka-Olaniran/Assessment_Project_8',
    engineeringNotes: {
      problem: 'Building a real-time app meant handling network delays, timeouts, and partial failures gracefully without leaving the UI stuck in a loading state.',
      keyDecision: 'Implemented a strict state machine (Idle → Loading → Success/Error) where only valid state transitions are allowed. This makes the UI predictable.',
      challenge: 'Implementing proper timeout handling (AbortController) so a hung request doesn\'t lock up the interface.',
      hindsight: 'State machines feel like overkill for simple apps, but they\'re the foundation of robust UIs. Learned that lesson here.'
    },
    skillsUsed: ['fetch-api', 'async-await', 'dom-manipulation']
  },
  {
    id: '09',
    tags: ['Portfolio', 'Skill Graph', 'Vanilla JS', 'Vite', 'Tailwind'],
    title: 'Portfolio Website',
    shortDescription: 'Vanilla JS + Tailwind + Vite portfolio showcasing an interactive skill-to-project graph with 5 projects and engineering notes.',
    fullDescription: 'Pre-React/Next.js JS mastery demo. SVG skill graph, engineering notes toggle (Problem/Key Decision/Challenge/Hindsight), responsive nav, Netlify Forms with honeypot, accessible disclosure patterns for skills.',
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'Vite', 'Tailwind CSS'],
    image: './assets/images/09-portfolio-homepage.svg',
    demoUrl: 'https://olayinka-olaniran.github.io/Assessment_Project_9/',
    repoUrl: 'https://github.com/Olayinka-Olaniran/Assessment_Project_9',
    engineeringNotes: {
      problem: 'Portfolio to showcase 5 assessment projects with interactive skill graph, proving vanilla JS before React/Next.js.',
      keyDecision: 'Zero frameworks — vanilla ES6 + Vite + Tailwind. SVG edges on hover (desktop); tap-to-reveal planned for mobile.',
      challenge: 'SVG overflow/clipping across breakpoints; merging mobile tap-to-reveal with accordion without state drift.',
      hindsight: 'No framework forced deeper DOM/event/module skills. Data-driven updates (projectsMetadata, skillsGraphData) scale easily.'
    },
    skillsUsed: ['dom-manipulation', 'event-delegation', 'modal-dialogs', 'array-methods', 'localstorage']
  }
];