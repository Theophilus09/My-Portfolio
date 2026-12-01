// client/src/App.tsx
import { Navbar } from './components/navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Experience } from './sections/Experience';
import { Education } from './sections/Education';
import { Contact } from './sections/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink font-sans transition-colors duration-200 relative overflow-x-hidden selection:bg-orange-700/20 selection:text-orange-700 dark:selection:bg-orange-500/25 dark:selection:text-orange-300">
      {/* Skip to content link for keyboard navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-sm focus:bg-orange-700 focus:text-white dark:focus:bg-orange-500 dark:focus:text-[#0E0E0C] focus:font-mono focus:text-xs focus:font-semibold shadow-md"
      >
        Skip to content
      </a>

      {/* Subtle Blueprint Drafting Grid Texture */}
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-blueprint-grid opacity-75 pointer-events-none -z-10"
      />

      {/* Sticky Top Navigation Bar */}
      <Navbar />

      {/* Main Drafting Sheet Viewports */}
      <main id="main-content" className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 relative z-10">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Education />
        <Contact />
      </main>

      {/* Title Block Engineering Footer */}
      <Footer />
    </div>
  );
}
