// client/src/types/index.ts

export type ProjectCategory = 'All' | 'Full-Stack' | 'Frontend' | 'Open Source';

export interface Project {
    id: string;
    number: string; // e.g. "01", "02"
    title: string;
    description: string;
    problem?: string;
    hardestPart?: string;
    whatIBuilt: string[];
    category: ProjectCategory;
    tags: string[];
    liveUrl?: string;
    githubUrl?: string;
    image?: string;
    expectedScreenshotPath: string;
    featured?: boolean;
}

export interface SkillCategory {
    title: string;
    description?: string;
    skills: {
        name: string;
        detail?: string;
    }[];
}

export interface Experience {
    id: string;
    role: string;
    company: string;
    employmentType: 'Full-time' | 'Internship' | 'Contract' | 'Open Source';
    period: string;
    location: string;
    highlights: string[];
    technologies: string[];
}

export interface Education {
    institution: string;
    qualification: string;
    course: string;
    period: string;
    location?: string;
    honors?: string;
    capstone?: string;
}
