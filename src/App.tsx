import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Socials } from './components/Socials';
import { DottedSurface } from './components/ui/dotted-surface';
import { useEffect } from 'react';
import Lenis from 'lenis';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,             // Slower, smoother damping factor
      wheelMultiplier: 1,     // Standard wheel speed
      touchMultiplier: 2,     // Standard touch speed
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-live-dark overflow-x-hidden relative">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <DottedSurface />
      </div>
      <div className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Socials />
      </div>
    </div>
  );
}

export default App;
