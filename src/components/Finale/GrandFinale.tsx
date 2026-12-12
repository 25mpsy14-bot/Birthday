import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { birthdayConfig } from '../../data/birthdayConfig';
import { soundEngine } from '../../utils/audioSystem';
import confetti from 'canvas-confetti';
import { Sparkles, RotateCcw, Share2, Flame, Heart } from 'lucide-react';

interface GrandFinaleProps {
  onReplay: () => void;
}

export const GrandFinale: React.FC<GrandFinaleProps> = ({ onReplay }) => {
  const [copied, setCopied] = useState(false);

  // Trigger continuous festive fireworks on load
  const triggerFireworks = () => {
    soundEngine.playFirework();
    soundEngine.playFanfare();

    const duration = 3.5 * 1000;
    const end = Date.now() + duration;

    const colors = ['#4388FF', '#8A5CFF', '#E9C477', '#00F0FF', '#FF007F'];

    (function frame() {
      try {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.7 },
          colors: colors
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.7 },
          colors: colors
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      } catch {
        // Confetti fallback
      }
    })();
  };

  useEffect(() => {
    triggerFireworks();
  }, []);

  const handleShare = () => {
    soundEngine.playClick();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section className="relative min-h-screen w-full py-28 px-4 bg-[#05060D] flex flex-col items-center justify-center text-center overflow-hidden">
      {/* Background glow bursts */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-electric/15 rounded-full filter blur-[160px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[450px] h-[450px] bg-gold/15 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl w-full mx-auto flex flex-col items-center">
        {/* Crown & Badge */}
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-electric via-violet to-gold p-1 shadow-[0_0_50px_rgba(233,196,119,0.5)] mb-8"
        >
          <div className="w-full h-full rounded-[20px] bg-space-950 flex items-center justify-center">
            <Sparkles className="w-10 h-10 text-gold animate-pulse" />
          </div>
        </motion.div>

        {/* Happy Birthday Finale Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl sm:text-7xl md:text-8xl font-display font-extrabold tracking-tight uppercase text-white mb-6 leading-none"
        >
          <span className="block text-gradient-cosmic">HAPPY BIRTHDAY,</span>
          <span className="block text-gradient-gold mt-2">{birthdayConfig.name}!</span>
        </motion.h1>

        {/* The Next Chapter Starts Now */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl sm:text-3xl font-display font-bold tracking-wide text-silver-light mb-2 uppercase"
        >
          {birthdayConfig.finale.subheadline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-sm sm:text-lg text-silver/70 font-sans max-w-xl mx-auto mb-12"
        >
          {birthdayConfig.finale.toast}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          {/* Replay Button */}
          <button
            onClick={() => {
              soundEngine.playWarp();
              onReplay();
            }}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-electric via-violet to-electric bg-[length:200%_auto] hover:bg-right font-display font-bold text-white text-sm tracking-widest uppercase transition-all duration-300 shadow-[0_0_30px_rgba(67,136,255,0.4)] hover:shadow-[0_0_50px_rgba(138,92,255,0.7)] hover:scale-105 active:scale-95 flex items-center gap-3 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{birthdayConfig.finale.cta}</span>
          </button>

          {/* Fireworks blast button */}
          <button
            onClick={triggerFireworks}
            className="px-6 py-4 rounded-full bg-space-800 hover:bg-space-700 border border-gold/40 text-gold font-display font-semibold text-xs tracking-wider uppercase transition-all hover:scale-105 active:scale-95 flex items-center gap-2 shadow-[0_0_20px_rgba(233,196,119,0.2)]"
          >
            <Flame className="w-4 h-4 text-gold animate-bounce" />
            <span>MORE FIREWORKS</span>
          </button>

          {/* Share Link button */}
          <button
            onClick={handleShare}
            className="px-6 py-4 rounded-full bg-space-800 hover:bg-space-700 border border-white/10 text-silver font-display font-semibold text-xs tracking-wider uppercase transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <Share2 className="w-4 h-4" />
            <span>{copied ? "COPIED TO CLIPBOARD!" : "SHARE LINK"}</span>
          </button>
        </motion.div>

        {/* Bottom studio watermark / signature */}
        <div className="mt-24 pt-8 border-t border-white/10 text-xs font-mono text-silver/40 flex flex-col sm:flex-row items-center gap-2 justify-between w-full">
          <span>THE LEGEND UNIVERSE // CRAFTED WITH REVERENCE</span>
          <span className="flex items-center gap-1.5 text-silver/60">
            LEVEL {birthdayConfig.age} • ALL RIGHTS RESERVED <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </span>
        </div>
      </div>
    </section>
  );
};

