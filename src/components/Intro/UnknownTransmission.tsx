import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayConfig } from '../../data/birthdayConfig';
import { soundEngine } from '../../utils/audioSystem';
import { Radio, ChevronRight, Sparkles } from 'lucide-react';

interface UnknownTransmissionProps {
  onEnter: () => void;
}

export const UnknownTransmission: React.FC<UnknownTransmissionProps> = ({ onEnter }) => {
  const [step, setStep] = useState<number>(0);
  const [isWarping, setIsWarping] = useState<boolean>(false);

  useEffect(() => {
    // Timed cinematic sequence
    const t1 = setTimeout(() => setStep(1), 1200); // Transmission arrived
    const t2 = setTimeout(() => setStep(2), 3400); // Created for someone special
    const t3 = setTimeout(() => setStep(3), 5600); // Recipient Name reveal
    const t4 = setTimeout(() => setStep(4), 7400); // CTA button ready

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  const handleEnterClick = (shouldPlayAudio: boolean = true) => {
    soundEngine.playWarp();
    if (shouldPlayAudio) {
      soundEngine.startAmbientSoundtrack();
    }
    setIsWarping(true);

    setTimeout(() => {
      onEnter();
    }, 1200);
  };

  return (
    <div className="relative fixed inset-0 w-full h-full bg-[#05060D] z-50 flex items-center justify-center overflow-hidden px-4 select-none">
      {/* Background ambient particle grid */}
      <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />

      {/* Center glowing beacon */}
      <div className="absolute w-96 h-96 rounded-full bg-electric/10 filter blur-3xl animate-pulse pointer-events-none" />
      <div className="absolute w-48 h-48 rounded-full bg-violet/20 filter blur-2xl animate-pulse-slow pointer-events-none" />

      {/* Warp expansion effect when entering */}
      <AnimatePresence>
        {isWarping && (
          <motion.div
            initial={{ scale: 0.1, opacity: 0 }}
            animate={{ scale: 30, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.7, 0, 0.84, 0] }}
            className="absolute w-64 h-64 rounded-full bg-radial from-white via-electric to-transparent z-40 pointer-events-none"
          />
        )}
      </AnimatePresence>

      <div className="relative z-10 max-w-2xl w-full text-center flex flex-col items-center">
        {/* Pulsing signal icon and wave lines */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative mb-8"
        >
          <div className="w-16 h-16 rounded-full border border-electric/40 flex items-center justify-center bg-space-800/80 shadow-[0_0_30px_rgba(67,136,255,0.4)]">
            <Radio className="w-8 h-8 text-electric animate-pulse" />
          </div>

          {/* Sound wave bars */}
          <div className="flex items-center justify-center gap-1.5 mt-4 h-6">
            {[40, 70, 100, 60, 90, 50, 85, 30].map((h, i) => (
              <motion.div
                key={i}
                animate={{ height: [`${h * 0.3}%`, `${h}%`, `${h * 0.2}%`] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.12,
                }}
                className="w-1 rounded-full bg-gradient-to-t from-violet to-electric"
              />
            ))}
          </div>
        </motion.div>

        {/* Step 1: Transmission Arrived */}
        <AnimatePresence>
          {step >= 1 && (
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-xs sm:text-sm font-mono tracking-[0.25em] text-electric uppercase mb-3 flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-electric animate-ping" />
              AN UNUSUAL TRANSMISSION HAS ARRIVED
            </motion.p>
          )}
        </AnimatePresence>

        {/* Step 2: Created for Someone Special */}
        <AnimatePresence>
          {step >= 2 && (
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-base sm:text-xl text-silver/80 font-sans tracking-wide max-w-lg mb-6"
            >
              THIS UNIVERSE HAS BEEN CREATED FOR SOMEONE SPECIAL.
            </motion.p>
          )}
        </AnimatePresence>

        {/* Step 3: Recipient Name Reveal */}
        <AnimatePresence>
          {step >= 3 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.9, type: "spring", stiffness: 120 }}
              className="mb-10"
            >
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold tracking-tight text-white uppercase text-gradient-cosmic">
                {birthdayConfig.name}
              </h1>
              <div className="mt-2 text-xs font-mono text-gold tracking-widest flex items-center justify-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>LEVEL {birthdayConfig.age} • PROTAGONIST DESIGNATED</span>
                <Sparkles className="w-3.5 h-3.5" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Step 4: ENTER CTA */}
        <AnimatePresence>
          {step >= 4 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-2"
            >
              <button
                onClick={() => handleEnterClick(true)}
                disabled={isWarping}
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-electric via-violet to-electric bg-[length:200%_auto] hover:bg-right font-display font-semibold text-white tracking-widest text-sm uppercase transition-all duration-500 shadow-[0_0_30px_rgba(67,136,255,0.4)] hover:shadow-[0_0_50px_rgba(138,92,255,0.7)] hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span>ENTER THE EXPERIENCE</span>
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Skip button for quick review */}
      <button
        onClick={() => handleEnterClick(false)}
        className="absolute bottom-6 right-6 text-[11px] font-mono tracking-widest text-silver/40 hover:text-silver/90 transition-colors uppercase"
      >
        [SKIP INTRO →]
      </button>
    </div>
  );
};

