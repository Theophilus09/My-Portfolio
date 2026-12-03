// client/src/data/experience.ts
import { type Experience } from '../types';

export const experienceData: Experience[] = [
    {
        id: 'hng-internship',
        role: 'AI Product Engineer Intern',
        company: 'HNG Internship',
        employmentType: 'Internship',
        period: 'Sep 2026 – Nov 2026',
        location: 'Remote',
        highlights: [
            'Worked in a remote product team on the Zedu frontend through GitHub pull requests and code review.',
            'Proposed Playtest Agents, a feature where AI agents test games and report bugs to creators.',
        ],
        technologies: ['React', 'TypeScript', 'Tailwind CSS', 'GitHub'],
    },
    {
        id: 'kresta-laurel',
        role: 'Graduate Engineering Trainee, Aftersales & Technical Support (NYSC)',
        company: 'Kresta Laurel Limited',
        employmentType: 'Full-time',
        period: 'March 2026 – Present',
        location: 'Lagos',
        highlights: [
            'Troubleshot electro-mechanical equipment.',
            'Handled client status updates and dispatch notices.',
            'Replaced scattered paper job sheets with a centralised Excel log.',
            'Tracked tasks and SLAs in ClickUp.',
        ],
        technologies: ['Excel', 'ClickUp'],
    },
    {
        id: 'team-heron',
        role: 'Open-Source Frontend Contributor',
        company: 'Team Heron',
        employmentType: 'Open Source',
        period: '2026',
        location: 'Remote',
        highlights: [
            'Built reusable components, responsive views and validated forms with React and Tailwind.',
            'Contributed 2 merged pull requests and 3 peer code reviews.',
        ],
        technologies: ['React', 'Tailwind CSS', 'GitHub'],
    },
    {
        id: 'codealpha',
        role: 'Web Development Intern',
        company: 'CodeAlpha',
        employmentType: 'Internship',
        period: 'May 2025 – Aug 2025',
        location: 'Remote',
        highlights: [
            'Built responsive interfaces with HTML5, CSS3, JavaScript and React.',
            'Built modular components and integrated REST APIs.',
            'Cross-browser testing and responsive fixes.',
        ],
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'React', 'REST APIs'],
    },
    {
        id: 'cest',
        role: 'Industrial Training Intern (SIWES)',
        company: 'Centre for Emerging Skills Technology',
        employmentType: 'Internship',
        period: 'Oct 2023 – Mar 2024',
        location: 'Ogbomoso',
        highlights: [
            'Hardware and software diagnostics.',
            'System installations and technical documentation.',
        ],
        technologies: ['Diagnostics', 'Technical Documentation'],
    },
];
