import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { birthdayConfig } from '../../data/birthdayConfig';
import { soundEngine } from '../../utils/audioSystem';
import { Sparkles, Crown, ArrowDown, ShieldCheck } from 'lucide-react';

interface MainCharacterRevealProps {
  onScrollNext: () => void;
}

export const MainCharacterReveal: React.FC<MainCharacterRevealProps> = ({ onScrollNext }) => {
  const [imgError, setImgError] = useState(false);

  // 3D Tilt interaction for the hero portrait
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ['-10deg', '10deg']);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXPos = (event.clientX - rect.left) / width - 0.5;
    const mouseYPos = (event.clientY - rect.top) / height - 0.5;
    x.set(mouseXPos);
    y.set(mouseYPos);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-20 overflow-hidden bg-space-900">
      {/* Background radial atmosphere */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-electric/15 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-violet/15 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Storytelling & Hero Typography */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start"
        >
          {/* Spotlight Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-space-800/90 border border-electric/30 text-xs font-mono text-electric mb-6 shadow-[0_0_20px_rgba(67,136,255,0.2)]">
            <Crown className="w-3.5 h-3.5 text-gold" />
            <span className="tracking-widest uppercase">{birthdayConfig.heroSubtitle}</span>
          </div>

          {/* Happy Birthday Prefix */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center gap-3 text-silver/80 text-sm sm:text-base font-mono uppercase tracking-[0.3em] mb-2"
          >
            <Sparkles className="w-4 h-4 text-electric" />
            <span>CHAPTER {birthdayConfig.age} UNLOCKED</span>
          </motion.div>

          {/* Recipient Name Display */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl sm:text-7xl md:text-8xl font-display font-extrabold tracking-tight text-white mb-4 uppercase leading-none"
          >
            <span className="text-gradient-cosmic block">HAPPY BIRTHDAY</span>
            <span className="text-gradient-gold block mt-1">{birthdayConfig.name}</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg sm:text-2xl font-sans text-silver/90 max-w-xl font-light mb-8 leading-relaxed"
          >
            "{birthdayConfig.tagline}"
          </motion.p>

          {/* Quick HUD Metrics pills */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap justify-center lg:justify-start gap-3 text-xs font-mono text-silver/70 mb-10"
          >
            <div className="px-3 py-1.5 rounded-lg bg-space-800/80 border border-white/10 flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-electric" />
              <span>STATUS: S-TIER PROTAGONIST</span>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-space-800/80 border border-white/10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gold animate-ping" />
              <span>CURRENT LEVEL: {birthdayConfig.age}</span>
            </div>
          </motion.div>

          {/* Call to continue */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                soundEngine.playClick();
                onScrollNext();
              }}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-electric to-violet font-display font-semibold text-white text-sm tracking-wider uppercase transition-all duration-300 hover:shadow-[0_0_25px_rgba(67,136,255,0.5)] hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <span>EXPLORE HIS UNIVERSE</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </button>
          </div>
        </motion.div>

        {/* Right Column: 3D Tilting Cinematic Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="lg:col-span-5 flex justify-center perspective-1000"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <motion.div
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
            className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[4/5] rounded-3xl p-3 glass-card border border-electric/30 shadow-[0_20px_50px_rgba(0,0,0,0.8)] hud-bracket-tl hud-bracket-br"
          >
            {/* Holographic frame overlay */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden bg-space-950 group">
              <img
                src={imgError ? birthdayConfig.heroImageFallback : birthdayConfig.heroImage}
                alt={birthdayConfig.name}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-center filter contrast-105 transition-transform duration-700 group-hover:scale-105"
                loading="eager"
              />

              {/* Dynamic lighting gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-space-950 via-space-950/20 to-transparent opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-tr from-electric/20 via-transparent to-violet/20 mix-blend-screen pointer-events-none" />

              {/* Character HUD Badging inside frame */}
              <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10 text-[10px] font-mono text-silver-light">
                <span className="px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 uppercase">
                  ARCHIVE // ID: #{birthdayConfig.age}-LEGEND
                </span>
                <span className="px-2.5 py-1 rounded bg-electric/30 backdrop-blur-md border border-electric/40 text-electric font-bold">
                  S-TIER
                </span>
              </div>

              {/* Bottom portrait identity caption */}
              <div className="absolute bottom-5 left-5 right-5 z-10">
                <div className="text-xs font-mono text-gold tracking-widest uppercase mb-1">
                  MAIN CHARACTER PROFILE
                </div>
                <h3 className="text-2xl font-display font-bold text-white uppercase tracking-tight">
                  {birthdayConfig.name}
                </h3>
                <p className="text-xs text-silver/80 font-sans mt-0.5 line-clamp-1">
                  {birthdayConfig.playerClass} • LEVEL {birthdayConfig.age}
                </p>
              </div>
            </div>

            {/* Corner ornamental glows */}
            <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gold/40 filter blur-md" />
            <div className="absolute -bottom-3 -left-3 w-8 h-8 rounded-full bg-electric/40 filter blur-md" />
          </motion.div>
        </motion.div>
      </div>

      {/* Downward Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        onClick={() => {
          soundEngine.playClick();
          onScrollNext();
        }}
        className="mt-16 flex flex-col items-center gap-2 cursor-pointer text-silver/40 hover:text-silver transition-colors"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase">SCROLL DOWN TO INITIALIZE PROFILE</span>
        <ArrowDown className="w-4 h-4 text-electric" />
      </motion.div>
    </section>
  );
};

