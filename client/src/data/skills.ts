// client/src/data/skills.ts
import { type SkillCategory } from '../types';

export const skillsData: SkillCategory[] = [
    {
        title: 'Frontend',
        skills: [
            'HTML5',
            'CSS3',
            'JavaScript (ES6+)',
            'React',
            'TypeScript',
            'Tailwind CSS',
            'Next.js',
            'Vite',
        ],
    },
    {
        title: 'Backend & data',
        skills: [
            'Node.js',
            'Express',
            'MongoDB Atlas (Mongoose)',
            'PostgreSQL',
            'Supabase',
            'REST APIs',
        ],
    },
    {
        title: 'Tools & deployment',
        skills: [
            'Git',
            'GitHub',
            'Postman',
            'Jest/Vitest',
            'ClickUp',
            'Vercel',
            'Netlify',
            'Render',
        ],
    },
];
