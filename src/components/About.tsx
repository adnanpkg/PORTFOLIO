import { useScrollReveal } from '../hooks/useScrollReveal';
import { GlassButton } from './ui/glass-button';
import { ArrowDown, Cpu } from 'lucide-react';
import { WebGLShader } from './ui/web-gl-shader';

export const About = () => {
  const { ref, isVisible } = useScrollReveal(0.2);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="relative min-h-screen w-full bg-black flex items-center justify-center py-20 px-4 overflow-hidden">
      <WebGLShader />
      
      <div
        ref={ref}
        className={`relative z-10 max-w-4xl mx-auto transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${isVisible ? 'opacity-100 blur-0 translate-y-0 scale-100' : 'opacity-0 blur-xl translate-y-32 scale-95'
          }`}
      >
        <div className="backdrop-blur-xl bg-black/50 border border-white/10 rounded-3xl p-8 md:p-14 shadow-2xl">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-white/10 rounded-xl">
              <Cpu className="w-6 h-6 text-white/80" />
            </div>
            <span className="text-white/40 text-sm tracking-widest uppercase font-mono">AI Dev · 10th Grader</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            About <span className="text-white/40">Meeeeeeeee!</span>
          </h2>

          <div className="space-y-4 text-white/70 text-lg md:text-xl leading-relaxed mb-10">
            <p>
              Hey, I'm <span className="text-white font-semibold">Adnan</span>{' '}
              <span className="text-white/40 font-mono text-base">@adnan.pkg</span> — a 10th grader
              obsessed with AI development and building things that feel{' '}
              <span className="italic text-white/90">alive</span>.
            </p>
            <p>
              I build stuffs that are lowkey fyneee.
            </p>
          </div>

          {/* Live Status */}
          <div className="mb-10 pt-8 border-t border-white/10">
            <div className="flex items-center gap-3 bg-white/[0.03] w-fit px-4 py-2.5 rounded-full border border-white/5">
              <span className="w-1.5 h-1.5 rounded-full bg-white/80 animate-pulse"></span>
              <p className="text-white/60 text-xs font-mono tracking-widest uppercase">
                Hit me up on Instagram! (mostly active there) xP
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <GlassButton
              size="lg"
              onClick={scrollToProjects}
              contentClassName="flex items-center gap-2 font-semibold tracking-wide"
            >
              <ArrowDown className="w-4 h-4" />
              View My Work
            </GlassButton>
          </div>
        </div>
      </div>

      {/* Feathered top edge transition to blend from the dark Hero section into the shader */}
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-[#000000] to-transparent z-20 pointer-events-none" />

      {/* Feathered bottom edge transition to blend into Projects section */}
      <div className="absolute bottom-[-1px] left-0 w-full h-40 bg-gradient-to-t from-[#000000] to-transparent z-20 pointer-events-none" />
    </section>
  );
};
