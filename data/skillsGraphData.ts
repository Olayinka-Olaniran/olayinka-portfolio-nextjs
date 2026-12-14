import { Skill } from '../types/portfolio';

/**
 * Skill/Technique Graph Metadata — Complete
 * 16 verified techniques mapped to projects (including Next.js projects 10, 11, 12)
 */

export const skills: Skill[] = [
  {
    id: 'nextjs',
    name: 'Next.js App Router',
    category: 'Framework',
    icon: '/assets/icons/nextjs.svg',
    projects: ['project-10', 'project-11', 'project-12'],
    description: 'Building full-stack React applications with file-based routing, server components, and static export.'
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Language',
    icon: '/assets/icons/typescript.svg',
    projects: ['project-10', 'project-11', 'project-12'],
    description: 'Type-safe JavaScript with interfaces, generics, and strict mode for robust applications.'
  },
  {
    id: 'tailwindcss',
    name: 'Tailwind CSS',
    category: 'Styling',
    icon: '/assets/icons/tailwindcss.svg',
    projects: ['project-10', 'project-11', 'project-12'],
    description: 'Utility-first CSS framework for rapid UI development without custom CSS.'
  },
  {
    id: 'react-hooks',
    name: 'React Hooks (useState)',
    category: 'React',
    icon: '/assets/icons/react-hooks.svg',
    projects: ['project-10', 'project-11', 'project-12'],
    description: 'Managing local component state with useState for interactive UIs.'
  },
  {
    id: 'filtering-search',
    name: 'Filtering & Search',
    category: 'Algorithm',
    icon: '/assets/icons/filtering-search.svg',
    projects: ['project-10', 'project-11', 'project-12'],
    description: 'Client-side filtering by category and search queries across datasets.'
  },
  {
    id: 'modal-dialogs',
    name: 'Modal Dialogs',
    category: 'UI Components',
    icon: '/assets/icons/modal-dialogs.svg',
    projects: ['project-04', 'project-07', 'project-09', 'project-11', 'project-12'],
    description: 'Native and custom modal/dialog components for focused interactions.'
  },
  {
    id: 'form-validation',
    name: 'Form Validation',
    category: 'User Input',
    icon: '/assets/icons/form-validation.svg',
    projects: ['project-04', 'project-07', 'project-09', 'project-11'],
    description: 'Client-side validation of form inputs before submission.'
  },
  {
    id: 'localstorage',
    name: 'localStorage Persistence',
    category: 'Storage',
    icon: '/assets/icons/localstorage.svg',
    projects: ['project-07', 'project-09'],
    description: 'Saving and retrieving user data in the browser.'
  },
  {
    id: 'fetch-api',
    name: 'API / Fetch',
    category: 'Networking',
    icon: '/assets/icons/fetch-api.svg',
    projects: ['project-08', 'project-09', 'project-11'],
    description: 'Making HTTP requests and handling responses asynchronously.'
  },
  {
    id: 'api-routes',
    name: 'API Routes & Auth',
    category: 'Backend',
    icon: '/assets/icons/fetch-api.svg',
    projects: ['project-11'],
    description: 'Next.js route handlers for auth, cart and price alerts backed by a JSON file store.'
  },
  {
    id: 'server-scraping',
    name: 'Server-Side HTML Extraction',
    category: 'Backend',
    icon: '/assets/icons/fetch-api.svg',
    projects: ['project-11'],
    description: 'Fetching store search pages server-side and extracting structured listings, with honest fallbacks for bot-walled stores.'
  },
  {
    id: 'url-state',
    name: 'URL-Driven State',
    category: 'React',
    icon: '/assets/icons/react-hooks.svg',
    projects: ['project-11'],
    description: 'Syncing tab/filter state to the query string (useSearchParams) so views are shareable and highlights stay reactive.'
  },
  {
    id: 'array-methods',
    name: 'Array Methods (map/filter)',
    category: 'JavaScript',
    icon: '/assets/icons/array-methods.svg',
    projects: ['project-04', 'project-09', 'project-10', 'project-11', 'project-12'],
    description: 'Functional array operations for transforming collections.'
  },
  {
    id: 'dom-manipulation',
    name: 'DOM Manipulation',
    category: 'JavaScript',
    icon: '/assets/icons/dom-manipulation.svg',
    projects: ['project-04', 'project-07', 'project-09'],
    description: 'Selecting, creating, and modifying HTML elements dynamically.'
  },
  {
    id: 'async-await',
    name: 'Async/Await',
    category: 'JavaScript',
    icon: '/assets/icons/async-await.svg',
    projects: ['project-08', 'project-09', 'project-11'],
    description: 'Writing asynchronous code that reads like synchronous logic.'
  },
  {
    id: 'event-delegation',
    name: 'Event Delegation',
    category: 'Events',
    icon: '/assets/icons/event-delegation.svg',
    projects: ['project-04', 'project-09'],
    description: 'Efficient event handling via bubbling and delegation to parent elements.'
  }
];