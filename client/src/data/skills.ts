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
            'Vite',
        ],
    },
    {
        title: 'Backend & data',
        skills: [
            'Node.js',
            'Express',
            'MongoDB Atlas (Mongoose)',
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
            'ClickUp',
            'Vercel',
            'Netlify',
            'Render',
        ],
    },
    {
        title: 'Also learning / early use',
        skills: [
            'Next.js',
            'PostgreSQL',
            'Jest/Vitest',
        ],
    },
];
