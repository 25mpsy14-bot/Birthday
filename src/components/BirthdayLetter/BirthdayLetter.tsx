import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayConfig } from '../../data/birthdayConfig';
import { soundEngine } from '../../utils/audioSystem';
import { Mail, Heart, Sparkles, Feather, ShieldCheck } from 'lucide-react';

export const BirthdayLetter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenLetter = () => {
    soundEngine.playStarChime();
    soundEngine.playClick(520);
    setIsOpen(true);
  };

  const letter = birthdayConfig.letter;

  return (
    <section className="relative min-h-screen w-full py-28 px-4 bg-gradient-to-b from-[#05060D] via-[#0A1020] to-[#05060D] flex flex-col items-center justify-center">
      {/* Soft warm celestial lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet/10 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-3xl w-full mx-auto text-center">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-space-800 border border-violet/30 text-xs font-mono text-violet-glow uppercase tracking-widest mb-4"
        >
          <Feather className="w-3.5 h-3.5 text-gold" />
          <span>CONFIDENTIAL TRANSMISSION</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight uppercase mb-4"
        >
          ONE LAST <span className="text-gradient-cosmic">MESSAGE</span>
        </motion.h2>

        <p className="text-silver/70 font-sans max-w-md mx-auto mb-12 text-sm sm:text-base">
          Before the celebrations begin, there is something that needed to be said.
        </p>

        {/* Envelope Container */}
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed-envelope"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              className="flex flex-col items-center"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                onClick={handleOpenLetter}
                className="group relative cursor-pointer w-72 sm:w-84 aspect-[4/3] rounded-2xl bg-gradient-to-br from-[#111A33] to-[#0A1020] border-2 border-electric/30 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.7)] hover:border-gold/60 transition-all duration-300 flex flex-col items-center justify-center hud-bracket-tl hud-bracket-br"
              >
                {/* Wax Seal Badge */}
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-gold to-amber-500 flex items-center justify-center shadow-[0_0_25px_rgba(233,196,119,0.5)] group-hover:scale-110 transition-transform mb-4">
                  <Heart className="w-8 h-8 text-space-950 fill-space-950" />
                </div>

                <div className="text-xs font-mono tracking-widest text-gold uppercase mb-1">
                  SEALED FOR {birthdayConfig.name}
                </div>
                <div className="text-[11px] text-silver/60 font-mono">
                  TAP TO BREAK SEAL
                </div>
              </motion.div>

              <button
                onClick={handleOpenLetter}
                className="mt-8 px-8 py-3.5 rounded-full bg-gradient-to-r from-violet via-electric to-violet font-display font-semibold text-white tracking-widest text-sm uppercase transition-all duration-300 shadow-[0_0_25px_rgba(138,92,255,0.4)] hover:shadow-[0_0_40px_rgba(67,136,255,0.6)] hover:scale-105 active:scale-95"
              >
                OPEN YOUR LETTER
              </button>
            </motion.div>
          ) : (
            /* Opened Letter Card */
            <motion.div
              key="opened-letter"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative text-left p-8 sm:p-14 rounded-3xl bg-gradient-to-b from-[#0F172A] to-[#080E1C] border border-gold/30 shadow-[0_20px_60px_rgba(0,0,0,0.8)] hud-bracket-tl hud-bracket-br overflow-hidden"
            >
              {/* Subtle gold top border */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />

              {/* Letter Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-6 mb-8 gap-2">
                <div className="flex items-center gap-2 text-xs font-mono text-gold tracking-widest uppercase">
                  <Sparkles className="w-4 h-4" />
                  <span>TRANSMISSION // PERSONAL LETTER</span>
                </div>
                <span className="text-xs font-mono text-silver/40">{letter.date}</span>
              </div>

              {/* Salutation */}
              <h3 className="text-2xl sm:text-3xl font-serif italic text-white mb-6">
                {letter.salutation}
              </h3>

              {/* Intro quote */}
              <p className="text-base sm:text-lg font-serif italic text-gold/90 mb-6 leading-relaxed">
                "{letter.intro}"
              </p>

              {/* Paragraphs with staggered line reveals */}
              <div className="space-y-5 text-silver-light font-sans text-sm sm:text-base leading-relaxed sm:leading-loose">
                {letter.paragraphs.map((p, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + idx * 0.15 }}
                    className="font-light"
                  >
                    {p}
                  </motion.p>
                ))}
              </div>

              {/* Letter Closing & Signature */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
              >
                <div>
                  <p className="text-xs font-mono text-silver/60 uppercase tracking-widest mb-1">
                    {letter.closing}
                  </p>
                  <p className="text-xl sm:text-2xl font-serif italic text-gold font-semibold">
                    {letter.signature}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-electric">
                  <ShieldCheck className="w-4 h-4" />
                  <span>ENCRYPTED IN TIME</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

