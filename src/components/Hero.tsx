import { useState } from 'react';
import { resumeData } from '../data/resumeData';
import { Github, Linkedin, Mail, Key, ChevronRight, UserCheck } from 'lucide-react';
import Hero3DCanvas from './Hero3DCanvas';

interface HeroProps {
  isLightMode?: boolean;
}

export default function Hero({ isLightMode = false }: HeroProps) {
  const [showKeys, setShowKeys] = useState(false);
  const [showSocials, setShowSocials] = useState(false);

  // Active peer list mimicking the grid in the reference image
  const peers = [
    { name: 'Himanshu', avatar: 'H', active: true },
    { name: 'Gamer_X', avatar: 'G', active: false },
    { name: 'Devanshu', avatar: 'D', active: true },
    { name: 'You', avatar: 'R', active: true, highlighted: true },
  ];

  return (
    <section id="about" className="relative min-h-screen flex flex-col justify-center pt-32 pb-16 px-6">
      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-start">

          {/* LEFT COLUMN: Main Details & Lingual Handles (Span 7) */}
          <div className="lg:col-span-7 space-y-8">

            {/* Greetings block */}
            <div className="space-y-4">
              <h2 className="font-mono text-2xl font-bold text-text-primary tracking-tight">Hi, I'm</h2>

              {/* Lingual representations list */}
              <div className="space-y-2 font-mono text-sm leading-relaxed">
                <div>
                  <span className="text-text-muted mr-3">(en)</span>
                  <span className="text-accent-pink font-semibold text-lg">{resumeData.personal.name.split(' ')[0]}</span>
                </div>
                <div>
                  <span className="text-text-muted mr-3">(zh)</span>
                  <span className="text-text-secondary">鲁德拉·维尔马</span>
                </div>
                <div>
                  <span className="text-text-muted mr-3">(ja)</span>
                  <span className="text-text-secondary">ルドラ・ヴェルマ</span>
                </div>
                <div>
                  <span className="text-text-muted mr-3">(tok)</span>
                  <span className="text-text-secondary">jan Juna</span>
                </div>
                <div className="text-text-muted text-xs mt-1">
                  (he/him)
                </div>
              </div>
            </div>

            {/* Muted Description */}
            <p className="font-mono text-sm text-text-secondary leading-relaxed max-w-md">
              software engineer, ethical hacker, and ML researcher.
            </p>

            {/* Discord status widget replica */}
            <div className="bg-bg-secondary/40 border border-border-subtle rounded-xl p-4 max-w-sm flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent-pink/10 border border-accent-pink/20 flex items-center justify-center font-bold text-accent-pink font-mono text-sm">
                  RV
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-xs font-semibold text-text-primary">
                    rudra@0x0
                  </span>
                  <span className="font-mono text-[10px] text-text-secondary mt-0.5">
                    No status :3
                  </span>
                </div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-accent-green animate-pulse" />
            </div>

            {/* Socials Icon Row */}
            <div className="flex items-center gap-6 text-text-secondary font-mono text-xs pt-2">
              <a
                href={resumeData.personal.github}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center gap-1.5 hover:text-accent-pink transition-colors group"
              >
                <Github size={20} className="group-hover:scale-110 transition-transform" />
                <span>GitHub</span>
              </a>
              <a
                href={resumeData.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center gap-1.5 hover:text-accent-pink transition-colors group"
              >
                <Linkedin size={20} className="group-hover:scale-110 transition-transform" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${resumeData.personal.email}`}
                className="flex flex-col items-center gap-1.5 hover:text-accent-pink transition-colors group"
              >
                <Mail size={20} className="group-hover:scale-110 transition-transform" />
                <span>Email</span>
              </a>
            </div>

            {/* Collapsible widgets */}
            <div className="space-y-3 font-mono text-xs max-w-md pt-4">

              {/* Other Socials Collapsible */}
              <div className="border border-border-subtle/50 rounded-xl overflow-hidden">
                <button
                  onClick={() => setShowSocials(!showSocials)}
                  className="w-full flex items-center justify-between p-3 bg-bg-secondary/20 hover:bg-bg-secondary/40 transition-colors text-text-secondary hover:text-text-primary text-left"
                >
                  <span className="flex items-center gap-2">
                    <ChevronRight size={14} className={`transform transition-transform ${showSocials ? 'rotate-95' : ''}`} />
                    Other socials
                  </span>
                </button>
                {showSocials && (
                  <div className="p-3 border-t border-border-subtle/30 bg-bg-secondary/10 text-text-muted space-y-1.5">
                    <div>bluesky: @rudraverma.bsky.social</div>
                    <div>discord: rudra0x0</div>
                  </div>
                )}
              </div>

              {/* Public Keys Collapsible */}
              <div className="border border-border-subtle/50 rounded-xl overflow-hidden">
                <button
                  onClick={() => setShowKeys(!showKeys)}
                  className="w-full flex items-center justify-between p-3 bg-bg-secondary/20 hover:bg-bg-secondary/40 transition-colors text-text-secondary hover:text-text-primary text-left"
                >
                  <span className="flex items-center gap-2">
                    <Key size={14} />
                    Public keys
                  </span>
                  <ChevronRight size={14} className={`transform transition-transform ${showKeys ? 'rotate-95' : ''}`} />
                </button>
                {showKeys && (
                  <div className="p-3 border-t border-border-subtle/30 bg-bg-secondary/10 text-text-muted font-mono text-[10px] break-all leading-normal">
                    ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIP...
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* RIGHT COLUMN: Active Peer Grid & 3D WebGL Hologram (Span 5) */}
          <div className="lg:col-span-5 space-y-6">

            {/* Peer Connection grid panel */}
            <div className="bg-bg-secondary/30 border border-border-subtle rounded-2xl p-5 shadow-card relative">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-bold text-text-primary uppercase tracking-wide">
                  Active connection grid
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-accent-green">
                  <UserCheck size={10} /> Online
                </span>
              </div>

              {/* Grid matching screenshot */}
              <div className="grid grid-cols-2 gap-3">
                {peers.map((peer) => (
                  <div
                    key={peer.name}
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-300 ${peer.highlighted
                        ? 'bg-accent-pink/5 border-accent-pink/30 text-accent-pink shadow-glow-pink'
                        : 'bg-bg-card border-border-subtle text-text-secondary hover:border-text-secondary/30'
                      }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono font-bold text-xs ${peer.highlighted ? 'bg-accent-pink/20 text-accent-pink' : 'bg-bg-secondary text-text-secondary'
                      }`}>
                      {peer.avatar}
                    </div>
                    <span className="font-mono text-xs font-semibold truncate">{peer.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Embedded 3D WebGL Quartz Crystal Hologram Window */}
            <div className="bg-bg-card/45 border border-border-subtle rounded-2xl p-4 overflow-hidden relative shadow-card group">
              <div className="absolute top-3 left-4 flex items-center gap-1.5 z-20">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-pink animate-pulse" />
                <span className="font-mono text-[9px] text-accent-pink tracking-wider uppercase">
                  3D Hologram
                </span>
              </div>
              <Hero3DCanvas isLightMode={isLightMode} />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
