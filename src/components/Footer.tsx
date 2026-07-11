import { resumeData } from '../data/resumeData';
import { Mail, Github, Linkedin, Heart } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-16 px-6 border-t border-border-subtle">
      <div className="max-w-6xl mx-auto">
        {/* CTA */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent-green/30 bg-accent-green/5 text-accent-green font-mono text-xs mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
            Available for internships & collaborations
          </div>
          <h2 className="text-4xl font-black text-text-primary mb-4">
            Let's Build Something{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple">
              Dangerous
            </span>
          </h2>
          <p className="text-text-secondary max-w-md mx-auto mb-8">
            Whether it's breaking systems ethically or building intelligent ones — I'm in.
          </p>

          <a
            href={`mailto:${resumeData.personal.email}`}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-accent-cyan to-accent-purple text-white font-bold text-sm hover:shadow-glow-cyan transition-all duration-300 hover:scale-105"
          >
            <Mail size={18} />
            Say Hello
          </a>
        </div>

        <div className="glow-line" />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-mono text-xs text-text-muted">
            <span className="text-accent-cyan">&gt;</span>{' '}
            Built with React + TypeScript + Tailwind ·{' '}
            <span className="text-accent-pink">No Figma was harmed</span>
          </div>

          <div className="flex items-center gap-1 font-mono text-xs text-text-muted">
            Made with{' '}
            <Heart size={12} className="text-accent-pink mx-1 animate-pulse" />{' '}
            by{' '}
            <span className="text-text-primary ml-1">{resumeData.personal.name}</span>
            <span className="text-text-muted ml-1">© {year}</span>
          </div>

          <div className="flex gap-4">
            <a
              href={resumeData.personal.github}
              target="_blank"
              rel="noreferrer"
              className="text-text-muted hover:text-accent-cyan transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href={resumeData.personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-text-muted hover:text-accent-cyan transition-colors"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${resumeData.personal.email}`}
              className="text-text-muted hover:text-accent-cyan transition-colors"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
