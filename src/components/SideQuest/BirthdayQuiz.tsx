import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayConfig } from '../../data/birthdayConfig';
import { soundEngine } from '../../utils/audioSystem';
import confetti from 'canvas-confetti';
import { Swords, CheckCircle2, Trophy, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';

export const BirthdayQuiz: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const questions = birthdayConfig.quiz;
  const currentQ = questions[currentIdx];

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    if (idx === currentQ.correctIndex) {
      setScore(prev => prev + 1);
      soundEngine.playFanfare();
    } else {
      soundEngine.playClick(440);
    }
  };

  const handleNext = () => {
    soundEngine.playClick();
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
      soundEngine.playFanfare();

      // Trigger celebratory confetti shower
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // Confetti fallback
      }
    }
  };

  const handleRestart = () => {
    soundEngine.playClick();
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <section className="relative min-h-screen w-full py-24 px-4 bg-[#0A1020]/90 flex flex-col items-center justify-center border-t border-electric/15">
      {/* Background glow elements */}
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-electric/10 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-3xl w-full mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-space-800 border border-electric/30 text-xs font-mono text-electric uppercase tracking-widest mb-3"
          >
            <Swords className="w-3.5 h-3.5 text-gold" />
            <span>SIDE QUEST INITIATION</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight uppercase"
          >
            READY FOR YOUR <span className="text-gradient-gold">BIRTHDAY CHALLENGE?</span>
          </motion.h2>

          <p className="text-silver/70 font-sans mt-2 text-sm sm:text-base">
            Prove your legendary status by conquering this personalized trial.
          </p>
        </div>

        {/* Quiz Game Box */}
        <div className="p-6 sm:p-10 rounded-3xl glass-card border border-electric/30 bg-space-900/90 shadow-2xl relative hud-bracket-tl hud-bracket-br">
          {!isFinished ? (
            <div>
              {/* Progress & Quest Level Tracker */}
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10 font-mono text-xs">
                <span className="text-silver/60">
                  STAGE {currentIdx + 1} OF {questions.length}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-electric">BADGE:</span>
                  <span className="px-2.5 py-0.5 rounded bg-electric/20 text-electric font-semibold">
                    {currentQ.badge}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-1.5 bg-space-950 rounded-full mb-8 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-electric to-violet"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>

              {/* Question Text */}
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-8 leading-snug">
                "{currentQ.question}"
              </h3>

              {/* Options Grid */}
              <div className="space-y-3 mb-8">
                {currentQ.options.map((option, idx) => {
                  let buttonStyle = "bg-space-800/80 border-white/10 text-silver hover:bg-space-700 hover:border-electric/40";

                  if (isAnswered) {
                    if (idx === currentQ.correctIndex) {
                      buttonStyle = "bg-emerald-950/80 border-emerald-500/80 text-emerald-200 shadow-[0_0_20px_rgba(16,185,129,0.3)]";
                    } else if (idx === selectedOption) {
                      buttonStyle = "bg-rose-950/80 border-rose-500/80 text-rose-200";
                    } else {
                      buttonStyle = "bg-space-950/50 border-white/5 text-silver/40 opacity-60";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isAnswered}
                      className={`w-full p-4 rounded-2xl text-left border text-sm sm:text-base font-sans font-medium transition-all duration-200 flex items-center justify-between group ${buttonStyle}`}
                    >
                      <span>{option}</span>
                      {isAnswered && idx === currentQ.correctIndex && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 ml-2" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation & Next Button */}
              <AnimatePresence>
                {isAnswered && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 rounded-xl bg-space-950 border border-white/10 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="text-xs sm:text-sm text-silver/90 font-sans">
                      <span className="font-mono text-gold font-bold block mb-1">
                        AI DIAGNOSTIC:
                      </span>
                      {currentQ.explanation}
                    </div>

                    <button
                      onClick={handleNext}
                      className="px-6 py-2.5 rounded-xl bg-electric hover:bg-electric/90 text-white font-display font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all shrink-0 hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(67,136,255,0.4)]"
                    >
                      <span>{currentIdx + 1 === questions.length ? "VIEW VERDICT" : "NEXT STAGE"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            /* Victory / Mission Completed Screen */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center py-6 flex flex-col items-center"
            >
              {/* Animated Floating Trophy */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-gold via-amber-300 to-yellow-500 p-1 shadow-[0_0_50px_rgba(233,196,119,0.5)] mb-6"
              >
                <div className="w-full h-full rounded-[22px] bg-space-950 flex items-center justify-center">
                  <Trophy className="w-12 h-12 text-gold animate-pulse" />
                </div>
              </motion.div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/20 text-gold text-xs font-mono uppercase tracking-widest mb-3 border border-gold/30">
                <Sparkles className="w-3.5 h-3.5" />
                <span>MISSION COMPLETED</span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-display font-extrabold text-white uppercase mb-2">
                YOU HAVE UNLOCKED: <span className="text-gradient-gold">BIRTHDAY LEGEND</span>
              </h3>

              <p className="text-silver/80 font-sans max-w-md text-sm sm:text-base mb-8">
                Official score: <span className="text-electric font-bold">{score}/{questions.length}</span>. Your main character credentials have been verified at 100% authenticity.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={handleRestart}
                  className="px-5 py-2.5 rounded-xl bg-space-800 hover:bg-space-700 border border-white/10 text-silver font-mono text-xs uppercase flex items-center gap-2 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>REPLAY CHALLENGE</span>
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

