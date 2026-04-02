import { useScrollReveal } from '../hooks/useScrollReveal';
import { GlassButton } from './ui/glass-button';
import { Instagram, Github, MessageCircle, ExternalLink, MessageSquare } from 'lucide-react';
import { SlideButton } from './ui/slide-button';

const socials = [
  {
    name: 'Instagram',
    handle: '@adnan.pkg',
    url: 'https://instagram.com/adnan.pkg',
    icon: Instagram,
    label: 'Follow',
    accent: 'group-hover:border-pink-500/30 group-hover:bg-gradient-to-br group-hover:from-purple-500/10 group-hover:to-pink-500/10',
  },
  {
    name: 'GitHub',
    handle: '@adnanpkg',
    url: 'https://github.com/adnanpkg',
    icon: Github,
    label: 'Star',
    accent: 'group-hover:border-white/25 group-hover:bg-white/8',
  },
  {
    name: 'Reddit',
    handle: 'u/adnanMOV',
    url: 'https://reddit.com/u/adnanMOV',
    icon: MessageCircle,
    label: 'Visit',
    accent: 'group-hover:border-orange-500/30 group-hover:bg-orange-500/10',
  },
  {
    name: 'Discord',
    handle: 'adnan.pkg',
    url: 'https://discord.com/',
    icon: MessageSquare,
    label: 'Add Me',
    accent: 'group-hover:border-indigo-500/30 group-hover:bg-indigo-500/10',
  },
];

export const Socials = () => {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <section id="connect" className="min-h-screen w-full flex items-center justify-center py-20 px-4">
      <div className="max-w-5xl mx-auto w-full">
        <div
          ref={ref}
          className={`transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${isVisible ? 'opacity-100 blur-0 translate-y-0 scale-100' : 'opacity-0 blur-xl translate-y-32 scale-95'
            }`}
        >
          <div className="text-center mb-16">
            <span className="text-white/30 text-xs font-mono tracking-widest uppercase mb-4 block">
              Presence
            </span>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Let's Connect
            </h2>
            <p className="text-xl text-white/40 font-light">
              Find me across the digital space
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {socials.map((social, index) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target={social.url !== '#' ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className={`group backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8
                    transition-all duration-500 ${social.accent} flex items-center justify-between hover:scale-[1.02]`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="flex items-center gap-5">
                    <div className="p-3 bg-white/8 rounded-xl group-hover:bg-white/15 transition-all duration-300">
                      <Icon className="w-7 h-7 text-white/80" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-0.5">{social.name}</h3>
                      <p className="text-white/40 text-sm font-mono">{social.handle}</p>
                    </div>
                  </div>

                  <GlassButton
                    size="sm"
                    contentClassName="flex items-center gap-1.5 font-medium pointer-events-none"
                    tabIndex={-1}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    {social.label}
                  </GlassButton>
                </a>
              );
            })}
          </div>

          {/* Footer note */}
          <div className="mt-20 pt-8 border-t border-white/10 flex justify-center items-center">
            <SlideButton />
          </div>
        </div>
      </div>
    </section>
  );
};
