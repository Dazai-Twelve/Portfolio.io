import { useState, useCallback, useRef, useEffect } from 'react';
import Background3D from './components/Background3D';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import SideQuests from './components/SideQuests';
import Footer from './components/Footer';
import CursorCat from './components/CursorCat';
import AnimeDoll from './components/AnimeDoll';

// Inline easter egg system to avoid import issues
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight'];

function useEasterEgg(onActivate: (type: 'konami' | 'sudo') => void) {
  const keySequence = useRef<string[]>([]);
  const typedText = useRef('');

  const handleKey = useCallback((e: KeyboardEvent) => {
    keySequence.current.push(e.key);
    if (keySequence.current.length > KONAMI.length) {
      keySequence.current.shift();
    }
    if (JSON.stringify(keySequence.current) === JSON.stringify(KONAMI)) {
      onActivate('konami');
      keySequence.current = [];
    }

    if (e.key.length === 1) {
      typedText.current += e.key.toLowerCase();
      if (typedText.current.length > 4) {
        typedText.current = typedText.current.slice(-4);
      }
      if (typedText.current === 'sudo') {
        onActivate('sudo');
        typedText.current = '';
      }
    }
  }, [onActivate]);

  // Attach on mount
  useEffect(() => {
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleKey]);
}

interface EasterEggData {
  type: 'konami' | 'sudo';
  message: string;
  emoji: string;
}

const EASTER_EGGS: Record<'konami' | 'sudo', { message: string; emoji: string }> = {
  konami: {
    emoji: '🎮',
    message: 'KONAMI CODE DETECTED. +30 lives added to your career. Cheat code activated!',
  },
  sudo: {
    emoji: '💀',
    message: 'sudo: command not found on this OS. But respect for knowing it.',
  },
};

export default function App() {
  const [easterEgg, setEasterEgg] = useState<EasterEggData | null>(null);
  const [foundEggs, setFoundEggs] = useState<Set<string>>(new Set());
  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('light', isLightMode);
  }, [isLightMode]);

  const handleActivate = useCallback((type: 'konami' | 'sudo') => {
    setEasterEgg({ type, ...EASTER_EGGS[type] });
    setFoundEggs((prev) => new Set(prev).add(type));
    setTimeout(() => setEasterEgg(null), 4500);
  }, []);

  useEasterEgg(handleActivate);

  return (
    <div className="relative min-h-screen bg-bg-primary noise">
      {/* Background layers */}
      <Background3D isLightMode={isLightMode} />

      {/* Global Characters */}
      <CursorCat />
      <AnimeDoll />

      {/* Grid overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.015]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,212,255,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,212,255,1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Nav */}
      <Navbar
        eggCount={foundEggs.size}
        isLightMode={isLightMode}
        toggleTheme={() => setIsLightMode(!isLightMode)}
      />

      {/* Main content */}
      <main className="relative z-10">
        <Hero isLightMode={isLightMode} />

        <div className="glow-line mx-6" />

        <Experience />

        <div className="glow-line mx-6" />

        <Projects />

        <div className="glow-line mx-6" />

        <Skills />

        <div className="glow-line mx-6" />

        <Certifications />

        <div className="glow-line mx-6" />

        <SideQuests />
      </main>

      <Footer />

      {/* Easter egg toast */}
      {easterEgg && (
        <div className="fixed top-24 right-6 z-50 animate-slide-right">
          <div className="bg-bg-card border border-accent-amber/40 rounded-2xl p-4 shadow-glow-cyan max-w-xs">
            <div className="flex items-start gap-3">
              <span className="text-3xl">{easterEgg.emoji}</span>
              <div className="flex-1">
                <p className="font-bold text-accent-amber font-mono text-sm">Easter Egg Found! 🥚</p>
                <p className="text-text-secondary text-xs mt-1 font-mono leading-relaxed">{easterEgg.message}</p>
              </div>
              <button
                onClick={() => setEasterEgg(null)}
                className="text-text-muted hover:text-text-primary transition-colors flex-shrink-0 text-xs"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Left Webrings & Hints */}
      <div className="fixed bottom-6 left-6 z-40 hidden lg:flex flex-col gap-3 font-mono text-[10px]">
        {/* Fubuki Webring box */}
        <div className="border border-border-subtle/80 bg-bg-primary/90 p-2.5 rounded-lg text-text-secondary flex items-center justify-between gap-4 select-none hover:border-accent-pink/30 hover:text-accent-pink transition-all duration-300">
          <span>← Fubuki Webring →</span>
        </div>

        {/* IndieWeb Webring box */}
        <div className="border border-border-subtle/80 bg-bg-primary/90 p-2.5 rounded-lg text-text-secondary flex items-center justify-between gap-4 select-none hover:border-accent-pink/30 hover:text-accent-pink transition-all duration-300">
          <span>← An IndieWeb Webring 🌐 →</span>
        </div>

        {/* Cursor hint */}
        <div className="text-text-muted/40 pl-1 mt-1">
          <span className="text-accent-pink/40">$</span> try the konami code ↑↑↓↓←→←→
        </div>
      </div>
    </div>
  );
}
