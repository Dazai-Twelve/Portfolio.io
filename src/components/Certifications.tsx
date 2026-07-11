import { useRef, useEffect } from 'react';
import { resumeData } from '../data/resumeData';
import { ExternalLink, Award } from 'lucide-react';

const colorMap: Record<string, { border: string; bg: string; text: string; shadow: string }> = {
  cyan: {
    border: 'border-accent-cyan/40',
    bg: 'bg-accent-cyan/5',
    text: 'text-accent-cyan',
    shadow: 'shadow-glow-cyan',
  },
  purple: {
    border: 'border-accent-purple/40',
    bg: 'bg-accent-purple/5',
    text: 'text-accent-purple',
    shadow: 'shadow-glow-purple',
  },
  pink: {
    border: 'border-accent-pink/40',
    bg: 'bg-accent-pink/5',
    text: 'text-accent-pink',
    shadow: 'shadow-glow-pink',
  },
  green: {
    border: 'border-accent-green/40',
    bg: 'bg-accent-green/5',
    text: 'text-accent-green',
    shadow: 'shadow-glow-green',
  },
};

export default function Certifications() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0', 'scale-100');
            entry.target.classList.remove('opacity-0', 'translate-y-8', 'scale-95');
          }
        });
      },
      { threshold: 0.2 }
    );
    const cards = sectionRef.current?.querySelectorAll('.cert-card');
    cards?.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="certifications" ref={sectionRef} className="py-24 px-6 bg-bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <p className="section-title">&gt; ls ~/credentials/</p>
          <h2 className="text-4xl font-black text-text-primary">
            Official{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-amber to-accent-pink">
              Certificates
            </span>
          </h2>
          <p className="text-text-secondary mt-2 font-mono text-sm">
            // Proof that I didn't just watch YouTube tutorials (I did both)
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {resumeData.certifications.map((cert, idx) => {
            const style = colorMap[cert.color] || colorMap.cyan;
            return (
              <div
                key={cert.name}
                className={`cert-card card opacity-0 translate-y-8 scale-95 transition-all duration-700 group cursor-pointer relative overflow-hidden ${
                  style.border
                } hover:${style.shadow} animate-pulse-glow`}
                style={{ transitionDelay: `${idx * 120}ms` }}
              >
                {/* Background glow */}
                <div className={`absolute inset-0 ${style.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />

                {/* Scanline */}
                <div className="absolute inset-0 scanline pointer-events-none" />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {cert.icon}
                  </div>

                  {/* Year badge */}
                  <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border ${style.border} ${style.bg} ${style.text} font-mono text-xs mb-3`}>
                    <Award size={10} />
                    {cert.year}
                  </div>

                  {/* Details */}
                  <h3 className={`font-bold text-sm leading-tight mb-1 ${style.text}`}>
                    {cert.name}
                  </h3>
                  <p className="text-text-muted text-xs font-mono">{cert.issuer}</p>

                  {/* Verify link */}
                  {cert.link && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noreferrer"
                      className={`mt-4 inline-flex items-center gap-1.5 text-xs ${style.text} opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-mono`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink size={11} />
                      Verify
                    </a>
                  )}

                  {/* CEH special badge */}
                  {cert.name.includes('CEH') && (
                    <div className="mt-3 px-2 py-1 rounded bg-accent-pink/10 border border-accent-pink/20 text-center">
                      <span className="text-accent-pink text-xs font-mono font-bold">EC-Council Certified</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Verification note */}
        <div className="mt-10 p-4 rounded-xl border border-border-subtle bg-bg-card/50 flex items-start gap-3">
          <span className="text-accent-amber text-lg mt-0.5">ℹ️</span>
          <p className="text-text-muted text-sm font-mono">
            All certifications are verified and available on request. CEH (EC-Council) is the globally recognized gold standard in ethical hacking. ⚔️
          </p>
        </div>
      </div>
    </section>
  );
}
