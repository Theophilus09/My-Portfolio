// client/src/data/skills.ts
import { type SkillCategory } from '../types';

export const skillsData: SkillCategory[] = [
    {
        title: 'Frameworks & Core',
        description: 'Primary programming languages and core application frameworks.',
        skills: [
            { name: 'React', detail: 'Component hierarchies, custom hooks, context, state management' },
            { name: 'TypeScript', detail: 'Strict type safety, generic interfaces, API data contracts' },
            { name: 'Next.js', detail: 'Modern routing, page layout architectures, performance' },
            { name: 'JavaScript (ES6+)', detail: 'Asynchronous event loops, DOM manipulation, modular architecture' },
            { name: 'Semantic HTML5', detail: 'Accessible document landmarks, WCAG-compliant structure' },
        ],
    },
    {
        title: 'Styling & Systems',
        description: 'Design systems, layout engines, and cross-viewport styling rules.',
        skills: [
            { name: 'Tailwind CSS', detail: 'Design tokens, custom theme configurations, responsive utilities' },
            { name: 'Modern CSS3', detail: 'CSS Grid, Flexbox, custom properties, print & media queries' },
            { name: 'Design Systems', detail: 'Atomic UI component libraries, consistent spacing & typographic scales' },
            { name: 'Accessibility (a11y)', detail: 'Keyboard navigation, visible focus states, ARIA roles, color contrast' },
            { name: 'Responsive Layouts', detail: 'Fluid viewports (360px to 1440px+), zero cumulative layout shifts' },
        ],
    },
    {
        title: 'Tooling & Delivery',
        description: 'Development environment, build pipelines, and production release workflows.',
        skills: [
            { name: 'Vite', detail: 'Fast development servers, production asset bundling, code splitting' },
            { name: 'Git & GitHub', detail: 'Structured commit histories, pull requests, semantic versioning' },
            { name: 'Vercel', detail: 'Automated CI/CD pipelines, preview environments, custom domains' },
            { name: 'REST Client Architecture', detail: 'Fetch pipelines, error boundaries, optimistic UI updates' },
            { name: 'ESLint & Code Standards', detail: 'Static code analysis, formatting rules, maintainability guidelines' },
        ],
    },
];
