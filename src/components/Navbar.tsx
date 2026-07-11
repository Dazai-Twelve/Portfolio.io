import { Sun, Moon, Search } from 'lucide-react';

const navItems = [
  { id: 'about', label: 'home' },
  { id: 'experience', label: 'experience' },
  { id: 'projects', label: 'projects' },
  { id: 'skills', label: 'skills' },
];

interface NavbarProps {
  eggCount: number;
  isLightMode: boolean;
  toggleTheme: () => void;
}

export default function Navbar({ isLightMode, toggleTheme }: NavbarProps) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-6 bg-bg-primary/80 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
        {/* Left: Avatar, Handle, Nav Items */}
        <div className="flex items-center gap-6">
          {/* Avatar Icon box */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-border-subtle bg-bg-secondary flex items-center justify-center font-bold text-accent-pink font-mono">
              R
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-sm font-semibold text-text-primary tracking-tight">
                rudra@0x0 <span className="text-accent-pink">:3</span>
              </span>
              {/* Lowercase Links row inline */}
              <div className="flex items-center gap-2 mt-0.5 font-mono text-[11px] text-text-secondary">
                {navItems.map((item, idx) => (
                  <span key={item.id} className="flex items-center gap-2">
                    <button
                      onClick={() => scrollTo(item.id)}
                      className="hover:text-accent-pink transition-colors font-semibold"
                    >
                      {item.label}
                    </button>
                    {idx < navItems.length - 1 && <span className="text-text-muted">|</span>}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Search & Theme Controls */}
        <div className="flex items-center gap-4">
          <button 
            className="text-text-secondary hover:text-text-primary p-2 transition-colors cursor-pointer"
            title="Search"
          >
            <Search size={16} />
          </button>
          
          <button
            onClick={toggleTheme}
            className="text-text-secondary hover:text-text-primary p-2 transition-colors cursor-pointer"
            title="Toggle Theme"
          >
            {isLightMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
