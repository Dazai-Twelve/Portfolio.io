import { useState, useRef, useEffect } from 'react';
import { resumeData } from '../data/resumeData';

export default function SideQuests() {
  const [clicked, setClicked] = useState<Set<number>>(new Set());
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
    const cards = sectionRef.current?.querySelectorAll('.quest-card');
    cards?.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  const totalXP = resumeData.sideQuests
    .filter((q) => q.unlocked)
    .reduce((sum, q) => sum + q.xp, 0);

  const claimedXP = [...clicked].reduce((sum, idx) => {
    return sum + (resumeData.sideQuests[idx]?.xp ?? 0);
  }, 0);

  return (
    <section id="side-quests" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <p className="section-title">&gt; ./life --side-quests</p>
          <h2 className="text-4xl font-black text-text-primary">
            Side{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-amber to-accent-pink">
              Quests
            </span>
          </h2>
          <p className="text-text-secondary mt-2 font-mono text-sm">
            // Achievements unlocked in the real world. Click to claim XP.
          </p>
        </div>

        {/* XP bar */}
        <div className="mb-10 p-5 card border-accent-amber/30 bg-accent-amber/5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🎮</span>
              <div>
                <p className="font-bold text-text-primary">Rudra Verma</p>
                <p className="text-text-muted font-mono text-xs">Level 3 Hacker-Scholar</p>
              </div>
            </div>
            <div className="text-right">
              <div className="font-black font-mono text-2xl text-accent-amber">
                {claimedXP.toLocaleString()} <span className="text-text-muted text-sm">/ {totalXP.toLocaleString()} XP</span>
              </div>
              <p className="text-text-muted font-mono text-xs">Click quests to claim!</p>
            </div>
          </div>

          <div className="h-3 bg-bg-hover rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent-amber via-accent-pink to-accent-purple rounded-full transition-all duration-700 ease-out"
              style={{ width: `${(claimedXP / totalXP) * 100}%` }}
            />
          </div>
        </div>

        {/* Quest cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {resumeData.sideQuests.map((quest, idx) => {
            const isClaimed = clicked.has(idx);
            return (
              <button
                key={idx}
                onClick={() => {
                  if (!quest.unlocked) return;
                  setClicked((prev) => {
                    const next = new Set(prev);
                    if (next.has(idx)) next.delete(idx);
                    else next.add(idx);
                    return next;
                  });
                }}
                disabled={!quest.unlocked}
                className={`quest-card text-left card opacity-0 translate-y-8 transition-all duration-700 group relative overflow-hidden ${
                  quest.unlocked
                    ? isClaimed
                      ? 'border-accent-amber/60 bg-accent-amber/10 shadow-glow-green quest-badge'
                      : 'hover:border-accent-amber/30 hover:shadow-card-hover cursor-pointer'
                    : 'opacity-50 cursor-not-allowed grayscale'
                }`}
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                {/* Unlocked shimmer */}
                {isClaimed && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent-amber/10 to-transparent animate-pulse pointer-events-none" />
                )}

                {/* Lock overlay */}
                {!quest.unlocked && (
                  <div className="absolute inset-0 flex items-center justify-center bg-bg-primary/60 backdrop-blur-sm rounded-2xl z-10">
                    <div className="text-center">
                      <div className="text-3xl">🔒</div>
                      <p className="text-text-muted font-mono text-xs mt-1">Locked</p>
                    </div>
                  </div>
                )}

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl group-hover:scale-110 transition-transform">
                      {quest.icon}
                    </span>
                    <div className={`font-mono text-xs font-bold px-2.5 py-1 rounded-full border ${
                      isClaimed
                        ? 'border-accent-amber/60 bg-accent-amber/20 text-accent-amber'
                        : 'border-border-subtle text-text-muted'
                    }`}>
                      {isClaimed ? '✓ ' : '+'}{quest.xp} XP
                    </div>
                  </div>

                  <h3 className={`font-bold text-sm mb-2 ${isClaimed ? 'text-accent-amber' : 'text-text-primary'}`}>
                    {quest.title}
                  </h3>
                  <p className="text-text-muted text-xs leading-relaxed font-mono">
                    {quest.description}
                  </p>

                  {isClaimed && (
                    <div className="mt-3 text-accent-green text-xs font-mono font-bold animate-fade-in">
                      ✓ Achievement Unlocked!
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Easter egg hint */}
        <div className="mt-10 text-center">
          <p className="text-text-muted font-mono text-xs">
            🥚 psst... try typing <span className="text-accent-cyan">"sudo"</span> anywhere on the page
          </p>
        </div>
      </div>
    </section>
  );
}
