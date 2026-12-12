import React, { useState, useEffect } from 'react';
import { birthdayConfig } from '../../data/birthdayConfig';
import { soundEngine } from '../../utils/audioSystem';
import { Compass, Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CosmicHUDProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const CosmicHUD: React.FC<CosmicHUDProps> = ({ activeSection, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'HERO', num: '01' },
    { id: 'profile', label: 'PROFILE', num: '02' },
    { id: 'memories', label: 'MEMORIES', num: '03' },
    { id: 'quest', label: 'QUEST', num: '04' },
    { id: 'galaxy', label: 'GALAXY', num: '05' },
    { id: 'letter', label: 'LETTER', num: '06' },
    { id: 'finale', label: 'FINALE', num: '07' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    soundEngine.playClick(720);
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-space-950/80 backdrop-blur-md border-b border-electric/15'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand / Main Character Pill */}
        <div
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-electric to-violet p-0.5 shadow-[0_0_15px_rgba(67,136,255,0.4)]">
            <div className="w-full h-full rounded-[6px] bg-space-950 flex items-center justify-center font-display font-bold text-xs text-white">
              {birthdayConfig.name.charAt(0)}
            </div>
          </div>
          <div>
            <span className="text-xs font-display font-bold text-white tracking-widest uppercase block group-hover:text-electric transition-colors">
              THE LEGEND
            </span>
            <span className="text-[9px] font-mono text-gold tracking-widest uppercase block">
              UNIVERSE #{birthdayConfig.age}
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 glass-card px-3 py-1.5 rounded-full border border-white/10 bg-space-900/60 shadow-lg">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-1 rounded-full text-xs font-mono transition-all duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-electric text-white font-bold shadow-[0_0_12px_rgba(67,136,255,0.4)]'
                    : 'text-silver/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="text-[9px] opacity-60">{item.num}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right HUD status indicator & Mobile Menu Trigger */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-space-800/80 border border-white/10 text-[10px] font-mono text-silver/70">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>SYS STATUS: NOMINAL</span>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(prev => !prev)}
            className="md:hidden p-2 rounded-xl bg-space-800 border border-white/10 text-silver hover:text-white"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-space-950/95 backdrop-blur-xl border-b border-electric/20 px-6 py-6"
          >
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between p-3 rounded-xl text-left text-sm font-mono ${
                    activeSection === item.id
                      ? 'bg-electric/20 text-electric border border-electric/40 font-bold'
                      : 'text-silver/70 hover:bg-space-800'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-xs text-silver/40">{item.num}</span>
                    <span>{item.label}</span>
                  </span>
                  {activeSection === item.id && <Sparkles className="w-4 h-4 text-electric" />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

