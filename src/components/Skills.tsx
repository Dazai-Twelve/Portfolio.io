import { useRef, useEffect, useState } from 'react';
import { resumeData } from '../data/resumeData';

interface SkillBarProps {
  name: string;
  delay?: number;
}

function SkillBar({ name, delay = 0 }: SkillBarProps) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(Math.floor(Math.random() * 25) + 70), delay);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className="group">
      <div className="flex justify-between items-center mb-1.5">
        <span className="font-mono text-sm text-text-secondary group-hover:text-text-primary transition-colors">
          {name}
        </span>
        <span className="font-mono text-xs text-accent-cyan opacity-0 group-hover:opacity-100 transition-opacity">
          {width}%
        </span>
      </div>
      <div className="h-1.5 bg-bg-hover rounded-full overflow-hidden">
        <div
          className="h-full skill-bar-fill rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

const categoryMeta = [
  {
    key: 'languages' as const,
    title: 'Languages',
    icon: '📝',
    color: 'cyan',
    description: 'Code I speak fluently',
  },
  {
    key: 'security' as const,
    title: 'Security Tools',
    icon: '🔒',
    color: 'pink',
    description: 'Ethical hacking arsenal',
  },
  {
    key: 'ml' as const,
    title: 'ML / Data Science',
    icon: '🧠',
    color: 'purple',
    description: 'Training models, not just vibes',
  },
  {
    key: 'web' as const,
    title: 'Web & APIs',
    icon: '🌐',
    color: 'green',
    description: 'The internet is my playground',
  },
  {
    key: 'tools' as const,
    title: 'DevOps & Tools',
    icon: '🛠️',
    color: 'amber',
    description: 'Shipping and wrangling things',
  },
  {
    key: 'cloud' as const,
    title: 'Cloud',
    icon: '☁️',
    color: 'cyan',
    description: 'Someone else\'s computer',
  },
];

const tagColorMap: Record<string, string> = {
  cyan: 'tag-cyan',
  pink: 'tag-pink',
  purple: 'tag-purple',
  green: 'tag-green',
  amber: 'tag-amber',
};

const headerColorMap: Record<string, string> = {
  cyan: 'text-accent-cyan border-accent-cyan/30',
  pink: 'text-accent-pink border-accent-pink/30',
  purple: 'text-accent-purple border-accent-purple/30',
  green: 'text-accent-green border-accent-green/30',
  amber: 'text-accent-amber border-accent-amber/30',
};

export default function Skills() {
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
    const cards = sectionRef.current?.querySelectorAll('.skill-card');
    cards?.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <p className="section-title">&gt; pip list && npm list</p>
          <h2 className="text-4xl font-black text-text-primary">
            My{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-pink to-accent-purple">
              Tech Arsenal
            </span>
          </h2>
          <p className="text-text-secondary mt-2 font-mono text-sm">
            // Hover the bars for percentages (completely made up, but accurate vibes)
          </p>
        </div>

        {/* Skill categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryMeta.map((cat, idx) => {
            const items = resumeData.skills[cat.key];
            return (
              <div
                key={cat.key}
                className="skill-card card opacity-0 translate-y-8 transition-all duration-700 hover:shadow-card-hover group"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                {/* Card header */}
                <div className={`flex items-center gap-3 mb-5 pb-4 border-b ${headerColorMap[cat.color]}`}>
                  <span className="text-2xl">{cat.icon}</span>
                  <div>
                    <h3 className={`font-bold text-sm ${headerColorMap[cat.color].split(' ')[0]}`}>
                      {cat.title}
                    </h3>
                    <p className="text-text-muted text-xs font-mono">{cat.description}</p>
                  </div>
                </div>

                {/* Skill bars */}
                <div className="space-y-3">
                  {items.map((skill, sIdx) => (
                    <SkillBar key={skill} name={skill} delay={idx * 100 + sIdx * 80} />
                  ))}
                </div>

                {/* Tag cloud overlay on hover */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {items.map((skill) => (
                    <span key={skill} className={`${tagColorMap[cat.color]} text-xs opacity-0 group-hover:opacity-100 transition-all duration-300`}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
