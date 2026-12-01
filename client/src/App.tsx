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
    <div className="min-h-screen bg-paper text-ink font-sans transition-colors duration-200 relative overflow-x-hidden selection:bg-orange-500/20 selection:text-orange-700 dark:selection:text-orange-300">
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
