import React, { useState, useEffect } from 'react';
import { UnknownTransmission } from './components/Intro/UnknownTransmission';
import { MainCharacterReveal } from './components/Hero/MainCharacterReveal';
import { PlayerProfile } from './components/PlayerProfile/PlayerProfile';
import { MemoryMultiverse } from './components/MemoryArchive/MemoryMultiverse';
import { BirthdayQuiz } from './components/SideQuest/BirthdayQuiz';
import { CosmicGalaxy } from './components/Galaxy/CosmicGalaxy';
import { BirthdayLetter } from './components/BirthdayLetter/BirthdayLetter';
import { GrandFinale } from './components/Finale/GrandFinale';
import { AudioPlayer } from './components/AudioPlayer/AudioPlayer';
import { CosmicHUD } from './components/Navigation/CosmicHUD';
import { birthdayConfig } from './data/birthdayConfig';
import { Sparkles } from 'lucide-react';

export const App: React.FC = () => {
  const [hasEntered, setHasEntered] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setHasEntered(false);
    }, 400);
  };

  // Section observer to update HUD
  useEffect(() => {
    if (!hasEntered) return;

    const sections = ['hero', 'profile', 'memories', 'quest', 'galaxy', 'letter', 'finale'];
    const observers: IntersectionObserver[] = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setActiveSection(id);
              }
            });
          },
          { threshold: 0.3 }
        );
        observer.observe(el);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [hasEntered]);

  return (
    <div className="relative min-h-screen bg-[#05060D] text-[#DCE5F5] font-sans selection:bg-electric selection:text-white">
      {/* SCENE 01: The Unknown Transmission */}
      {!hasEntered ? (
        <UnknownTransmission onEnter={() => setHasEntered(true)} />
      ) : (
        <div className="relative w-full">
          {/* Cosmic HUD Header */}
          <CosmicHUD
            activeSection={activeSection}
            onNavigate={(id) => scrollToSection(id)}
          />

          {/* Persistent Audio Player */}
          <AudioPlayer />

          <main className="relative z-10 w-full overflow-hidden">
            {/* SCENE 02: Main Character Reveal */}
            <section id="hero">
              <MainCharacterReveal onScrollNext={() => scrollToSection('profile')} />
            </section>

            {/* SCENE 03: The Player Profile */}
            <section id="profile">
              <PlayerProfile />
            </section>

            {/* SCENE 04: The Memory Multiverse */}
            <section id="memories">
              <MemoryMultiverse />
            </section>

            {/* SCENE 05: The Side Quest (Challenge Quiz) */}
            <section id="quest">
              <BirthdayQuiz />
            </section>

            {/* SCENE 06 & 07: The Galaxy of Good Things & Secret Easter Egg */}
            <section id="galaxy" className="relative min-h-screen w-full py-24 px-4 bg-space-950 flex flex-col items-center justify-center border-t border-electric/15">
              <div className="relative z-20 max-w-5xl w-full mx-auto text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-space-800 border border-electric/30 text-xs font-mono text-electric uppercase tracking-widest mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-gold" />
                  <span>SCENE 06 // HOLOGRAPHIC CELESTIAL BEACONS</span>
                </div>
                <h2 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight uppercase">
                  THE GALAXY OF <span className="text-gradient-cosmic">GOOD THINGS</span>
                </h2>
                <p className="text-silver/70 font-sans max-w-lg mx-auto mt-2 text-sm sm:text-base">
                  Touch or click each glowing constellation star to launch its exclusive video or photo transmission. Look closely: a classified relic is drifting in orbit.
                </p>
              </div>

              {/* 3D Interactive Three.js Galaxy canvas */}
              <div className="w-full max-w-6xl h-[650px] rounded-3xl overflow-hidden glass-card border border-electric/25 relative shadow-2xl">
                <CosmicGalaxy interactive={true} />
              </div>
            </section>

            {/* SCENE 08: The Letter */}
            <section id="letter">
              <BirthdayLetter />
            </section>

            {/* SCENE 09: The Grand Finale */}
            <section id="finale">
              <GrandFinale onReplay={handleReplay} />
            </section>
          </main>
        </div>
      )}
    </div>
  );
};

