import { Certifications } from './components/Certifications';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Timeline } from './components/Timeline';

export function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Navbar />
      <main id="top">
        <Hero />
        <Projects />
        <Timeline />
        <Skills />
        <Certifications />
      </main>
      <Footer />
    </div>
  );
}

export default App;
