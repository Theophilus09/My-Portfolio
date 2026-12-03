// client/src/App.tsx
import { Header } from './components/Header';
import { IntroCard } from './components/IntroCard';
import { StackCard } from './components/StackCard';
import { AboutCard } from './components/AboutCard';
import { ProjectCard } from './components/ProjectCard';
import { ExperienceCard } from './components/ExperienceCard';
import { ContactCard } from './components/ContactCard';
import { Footer } from './components/Footer';
import { projectsData, experienceData } from './data';

const EXPERIENCE_SPANS = [
  'sm:col-span-1 bento:col-span-2',
  'sm:col-span-1 bento:col-span-2',
  'sm:col-span-1 bento:col-span-1',
  'sm:col-span-1 bento:col-span-1',
  'sm:col-span-2 bento:col-span-2',
];

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-ink font-sans flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-btn focus:bg-lime focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-bg"
      >
        Skip to content
      </a>

      <Header />

      <main
        id="main-content"
        className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 space-y-12 sm:space-y-14"
      >
        {/* Top Bento Grid: Intro (2x2), Stack (2x1), About (2x1) */}
        <section
          aria-label="Introduction"
          className="grid grid-cols-1 sm:grid-cols-2 bento:grid-cols-4 gap-5"
        >
          <IntroCard />
          <StackCard />
          <AboutCard />
        </section>

        {/* Projects Section */}
        <section id="projects" aria-labelledby="projects-heading" className="space-y-6">
          <h2
            id="projects-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink"
          >
            Projects
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 bento:grid-cols-4 gap-5">
            {projectsData.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" aria-labelledby="experience-heading" className="space-y-6">
          <h2
            id="experience-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink"
          >
            Experience
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 bento:grid-cols-4 gap-5">
            {experienceData.map((exp, index) => (
              <ExperienceCard
                key={exp.id}
                experience={exp}
                spanClass={EXPERIENCE_SPANS[index] ?? 'sm:col-span-1 bento:col-span-2'}
              />
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" aria-label="Contact">
          <ContactCard />
        </section>
      </main>

      <Footer />
    </div>
  );
}
