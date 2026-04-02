import { useScrollReveal } from '../hooks/useScrollReveal';
import { GlassButton } from './ui/glass-button';
import { Github, ExternalLink, Play } from 'lucide-react';
import { useState } from 'react';
import { VideoModal } from './ui/video-modal';

const projects = [
  {
    title: 'AirCursor',
    tag: 'Gesture Control',
    description: 'Gesture-based cursor control using Python, OpenCV, and MediaPipe. Move your cursor without touching a thing.',
    tech: ['Python', 'OpenCV', 'MediaPipe'],
    github: 'https://github.com/adnanpkg/AirCursor',
    demo: '',
    demoVideo: 'https://docs.google.com/videos/d/1YJRP0wycHOpS8dBHaiR1xa-LzWzB4P2dOmBBT4j6qoE/play#scene=id.p',
  },
  {
    title: 'ADN.ai',
    tag: 'Conversational AI',
    description: 'Intelligent conversational AI built with React and Gemini API. Context-aware, fast, and surprisingly human.',
    tech: ['Gemini API', 'Python'],
    github: 'https://github.com/adnanpkg/ADN.ai',
    demo: '',

  },
  {
    title: 'Iris XR',
    tag: 'VR/AR + AI',
    description: 'Real-time AI assistant involving VR/AR hardware hacks and Gemini integration. Jarvis, but real.',
    tech: ['Python', 'VR/AR', 'Gemini API'],
    github: 'https://github.com/adnanpkg',
    demo: '',
    demoVideo: 'https://youtube.com/shorts/76v4Pqt2xb8?feature=share',
  },
  {
    title: 'Drowsiness Detection',
    tag: 'Computer Vision',
    description: 'Computer vision system for real-time fatigue tracking. Detects microsleeps before they become dangerous.',
    tech: ['Python', 'OpenCV', 'MediaPipe'],
    github: 'https://github.com/adnanpkg/drowsiness-detection-system',
    demo: '',
    demoVideo: 'https://youtube.com/shorts/jovKcwIkz9w?feature=share',
  },
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const { ref, isVisible } = useScrollReveal(0.15);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div
        ref={ref}
        className={`transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${isVisible ? 'opacity-100 blur-0 translate-y-0 scale-100' : 'opacity-0 blur-xl translate-y-32 scale-95'
          }`}
        style={{ transitionDelay: `${index * 150}ms` }}
      >
        <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 hover:bg-white/[0.07] hover:border-white/20 transition-all duration-300 group h-full flex flex-col">
          {/* Tag */}
          <span className="text-white/30 text-xs font-mono tracking-widest mb-3 uppercase">
            {project.tag}
          </span>

          <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-white/90 transition-colors">
            {project.title}
          </h3>
          <p className="text-white/60 text-base md:text-lg mb-6 leading-relaxed flex-1">
            {project.description}
          </p>

          {/* Tech badges */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-xs bg-white/8 backdrop-blur-sm border border-white/15 rounded-full text-white/70 font-mono"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 flex-wrap">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <GlassButton size="sm" contentClassName="flex items-center gap-2 font-medium">
                <Github className="w-4 h-4" />
                Code
              </GlassButton>
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <GlassButton size="sm" contentClassName="flex items-center gap-2 font-medium">
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </GlassButton>
              </a>
            )}

            {project.demoVideo && (
              <div className="inline-block" onClick={() => setIsModalOpen(true)}>
                <GlassButton size="sm" contentClassName="flex items-center gap-2 font-medium">
                  <Play className="w-4 h-4 fill-white" />
                  Watch Demo
                </GlassButton>
              </div>
            )}
          </div>
        </div>
      </div>

      {project.demoVideo && (
        <VideoModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          videoUrl={project.demoVideo}
        />
      )}
    </>
  );
};

export const Projects = () => {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section id="projects" className="min-h-screen w-full py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div
          ref={ref}
          className={`mb-16 transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${isVisible ? 'opacity-100 blur-0 translate-y-0 scale-100' : 'opacity-0 blur-xl translate-y-32 scale-95'
            }`}
        >
          <span className="text-white/30 text-xs font-mono tracking-widest uppercase mb-4 block">
            Project Catalog
          </span>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Projects
          </h2>
          <p className="text-xl text-white/40 font-light">
            Building the future, one AI project at a time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
