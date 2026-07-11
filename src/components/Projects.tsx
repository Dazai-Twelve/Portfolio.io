import { useState, useRef, useEffect } from 'react';
import { resumeData } from '../data/resumeData';
import { Github, Shield, Brain } from 'lucide-react';

const tagMap: Record<string, string> = {
  cyan: 'tag-cyan',
  purple: 'tag-purple',
  green: 'tag-green',
  pink: 'tag-pink',
  amber: 'tag-amber',
};

const borderMap: Record<string, string> = {
  cyan: 'hover:border-accent-cyan/40 group-hover:shadow-glow-cyan',
  purple: 'hover:border-accent-purple/40 group-hover:shadow-glow-purple',
  green: 'hover:border-accent-green/40 group-hover:shadow-glow-green',
  pink: 'hover:border-accent-pink/40 group-hover:shadow-glow-pink',
};

const statColorMap: Record<string, string> = {
  cyan: 'text-accent-cyan',
  purple: 'text-accent-purple',
  green: 'text-accent-green',
  pink: 'text-accent-pink',
};

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'cybersecurity' | 'ai-ml'>('all');
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-8');
          }
        });
      },
      { threshold: 0.1 }
    );
    const cards = sectionRef.current?.querySelectorAll('.proj-card');
    cards?.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, [filter]);

  const filtered = filter === 'all'
    ? resumeData.projects
    : resumeData.projects.filter((p) => p.category === filter);

  return (
    <section id="projects" ref={sectionRef} className="py-24 px-6 bg-bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <p className="section-title">&gt; git log --oneline --author="rudra"</p>
          <h2 className="text-4xl font-black text-text-primary">
            Things I've{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-green to-accent-cyan">
              Built & Broken
            </span>
          </h2>
          <p className="text-text-secondary mt-2 font-mono text-sm">// Mostly built. Sometimes both.</p>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-3 mb-10 flex-wrap">
          {(['all', 'cybersecurity', 'ai-ml'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`flex items-center gap-2 px-5 py-2 rounded-xl font-mono text-xs uppercase tracking-wider border transition-all duration-300 ${
                filter === cat
                  ? 'bg-accent-cyan/10 border-accent-cyan/40 text-accent-cyan shadow-glow-cyan'
                  : 'border-border-subtle text-text-muted hover:border-accent-cyan/20 hover:text-text-secondary'
              }`}
            >
              {cat === 'cybersecurity' && <Shield size={12} />}
              {cat === 'ai-ml' && <Brain size={12} />}
              {cat === 'all' && <span>⚡</span>}
              {cat === 'all' ? 'All Projects' : cat === 'cybersecurity' ? 'Cybersecurity' : 'AI / ML'}
            </button>
          ))}
        </div>

        {/* Project cards grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((proj, idx) => (
            <div
              key={proj.name}
              className={`proj-card card group opacity-0 translate-y-8 transition-all duration-700 flex flex-col ${borderMap[proj.color] || ''}`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {/* Top row */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="text-3xl animate-float" style={{ animationDelay: `${idx * 0.5}s` }}>
                    {proj.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-black text-text-primary text-lg">{proj.name}</h3>
                      <span className={`text-xs font-mono px-2 py-0.5 rounded-full border ${
                        proj.category === 'cybersecurity'
                          ? 'border-accent-cyan/30 bg-accent-cyan/5 text-accent-cyan'
                          : 'border-accent-purple/30 bg-accent-purple/5 text-accent-purple'
                      }`}>
                        {proj.category === 'cybersecurity' ? '🔒 Security' : '🧠 AI/ML'}
                      </span>
                    </div>
                    <p className="text-text-muted text-xs font-mono mt-0.5">{proj.tagline}</p>
                  </div>
                </div>

                {/* GitHub link */}
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg border border-border-subtle hover:border-accent-cyan/40 text-text-muted hover:text-accent-cyan transition-all duration-200"
                >
                  <Github size={16} />
                </a>
              </div>

              {/* Stats bar */}
              <div className="grid grid-cols-3 gap-3 mb-5 p-3 rounded-xl bg-bg-secondary/50 border border-border-subtle">
                {Object.entries(proj.stats).map(([key, val]) => (
                  <div key={key} className="text-center">
                    <div className={`font-black font-mono text-lg ${statColorMap[proj.color] || 'text-accent-cyan'}`}>
                      {val}
                    </div>
                    <div className="text-text-muted text-xs capitalize">{key}</div>
                  </div>
                ))}
              </div>

              {/* Bullets */}
              <ul className="space-y-2 mb-5 flex-1">
                {proj.bullets.map((b, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5 text-text-secondary text-xs leading-relaxed">
                    <span className={`mt-1.5 flex-shrink-0 ${statColorMap[proj.color]}`}>▸</span>
                    {b}
                  </li>
                ))}
              </ul>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {proj.stack.map((tech) => (
                  <span key={tech} className={`${tagMap[proj.color] || 'tag-cyan'} text-xs`}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
