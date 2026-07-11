import { useRef, useEffect } from 'react';
import { resumeData } from '../data/resumeData';
import { MapPin, Calendar } from 'lucide-react';

export default function Experience() {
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

    const cards = sectionRef.current?.querySelectorAll('.exp-card');
    cards?.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="section-title">&gt; ls ./experience</p>
          <h2 className="text-4xl font-black text-text-primary">
            Where I've{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple">
              Shipped Things
            </span>
          </h2>
          <p className="text-text-secondary mt-2 font-mono text-sm">// Not just pushed to main</p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-accent-cyan/50 via-accent-purple/30 to-transparent hidden lg:block" />

          <div className="space-y-8">
            {resumeData.experience.map((exp, idx) => (
              <div
                key={idx}
                className="exp-card opacity-0 translate-y-8 transition-all duration-700 lg:pl-20 relative"
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 top-6 hidden lg:flex w-5 h-5 rounded-full border-2 border-accent-cyan bg-bg-primary items-center justify-center -translate-x-1/2">
                  <div className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
                </div>

                <div className="card hover:shadow-card-hover group">
                  {/* Card header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-lg font-bold text-text-primary group-hover:text-accent-cyan transition-colors">
                          {exp.company}
                        </h3>
                        <span
                          className={`text-xs font-mono px-2.5 py-0.5 rounded-full border ${
                            exp.type === 'Full-time'
                              ? 'border-accent-green/30 bg-accent-green/10 text-accent-green'
                              : 'border-accent-amber/30 bg-accent-amber/10 text-accent-amber'
                          }`}
                        >
                          {exp.type}
                        </span>
                      </div>
                      <p className="text-accent-cyan font-semibold">{exp.role}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <div className="flex items-center gap-1.5 text-text-muted text-sm justify-end">
                        <Calendar size={13} />
                        <span className="font-mono">{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-text-muted text-sm justify-end">
                        <MapPin size={13} />
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  {/* Bullets */}
                  <ul className="space-y-2.5 mb-5">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3 text-text-secondary text-sm leading-relaxed">
                        <span className="text-accent-cyan mt-1.5 flex-shrink-0">▸</span>
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  {/* Stack tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <span key={tech} className="tag-cyan text-xs">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-24">
          <p className="section-title">&gt; cat education.log</p>
          <h2 className="text-4xl font-black text-text-primary mb-12">
            Where I{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-accent-pink">
              Leveled Up
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {resumeData.education.map((edu, idx) => (
              <div
                key={idx}
                className="exp-card card opacity-0 translate-y-8 transition-all duration-700 group hover:shadow-card-hover"
                style={{ transitionDelay: `${(resumeData.experience.length + idx) * 150}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-3xl">{edu.icon}</span>
                    <h3 className="text-lg font-bold text-text-primary mt-2 group-hover:text-accent-purple transition-colors">
                      {edu.school}
                    </h3>
                    <p className="text-text-secondary text-sm mt-1">{edu.degree}</p>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-2xl font-black text-accent-purple">{edu.gpa}</div>
                    <div className="text-text-muted text-xs font-mono mt-1">{edu.period}</div>
                    <div className="text-text-muted text-xs flex items-center gap-1 justify-end mt-1">
                      <MapPin size={11} />
                      {edu.location}
                    </div>
                  </div>
                </div>

                {edu.coursework.length > 0 && (
                  <div className="mt-4">
                    <p className="text-xs text-text-muted font-mono mb-2">// Relevant Coursework</p>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.coursework.map((c) => (
                        <span key={c} className="tag-purple text-xs">{c}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
