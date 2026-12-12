import React from 'react';
import { motion } from 'framer-motion';
import { birthdayConfig } from '../../data/birthdayConfig';
import { soundEngine } from '../../utils/audioSystem';
import { Shield, Award, Zap, Heart, Compass, Flame, Smile, Target, Sparkles } from 'lucide-react';

export const PlayerProfile: React.FC = () => {
  const stats = [
    { label: "Humor", value: birthdayConfig.personality.humor, icon: Smile, color: "from-amber-400 to-yellow-500", desc: "absoloute stupid comedic timing" },
    { label: "Confidence", value: birthdayConfig.personality.confidence, icon: Shield, color: "from-blue-500 to-cyan-400", desc: "cant open his mouth infront of others" },
    { label: "Intelligence", value: birthdayConfig.personality.intelligence, icon: Target, color: "from-purple-500 to-indigo-500", desc: "just blindly believes people" },
    { label: "Loyalty", value: birthdayConfig.personality.loyalty, icon: Heart, color: "from-rose-500 to-pink-500", desc: "100% ride or die" },
    { label: "Irritation & Craziness", value: birthdayConfig.personality.irritationAndCraziness, icon: Compass, color: "from-emerald-400 to-teal-500", desc: "Weaponized chaos" },
    { label: "Big Fat Body", value: birthdayConfig.personality.bigFatBody, icon: Flame, color: "from-orange-500 to-red-500", desc: "Maximum mass & presence" },
  ];

  return (
    <section className="relative min-h-screen w-full py-24 px-4 bg-[#0A1020]/80 flex flex-col items-center justify-center border-y border-electric/10">
      {/* Background HUD Grid accents */}
      <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-5xl w-full mx-auto">
        {/* Header HUD Banner */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-space-800 border border-electric/30 text-xs font-mono text-electric uppercase tracking-widest mb-4"
          >
            <Zap className="w-3.5 h-3.5 text-gold animate-bounce" />
            <span>CHARACTER UNLOCKED // SYSTEM DIAGNOSTIC</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-6xl font-display font-extrabold text-white uppercase tracking-tight"
          >
            THE <span className="text-gradient-cosmic">PLAYER PROFILE</span>
          </motion.h2>

          <p className="text-silver/70 font-sans max-w-lg mx-auto mt-2 text-sm sm:text-base">
            Verified dossier for the protagonist of Universe #{birthdayConfig.age}.
          </p>
        </div>

        {/* The Main Character ID Card & Stats Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Character Holographic Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 p-6 rounded-3xl glass-card border border-electric/30 bg-space-900/90 relative hud-bracket-tl hud-bracket-br shadow-2xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-electric via-violet to-gold p-0.5 shadow-lg">
                <div className="w-full h-full rounded-[14px] bg-space-950 flex items-center justify-center overflow-hidden">
                  <Award className="w-8 h-8 text-gold" />
                </div>
              </div>

              <div>
                <span className="text-[10px] font-mono tracking-widest text-electric uppercase">
                  CLASSIFICATION: LEGENDARY S-RANK
                </span>
                <h3 className="text-2xl font-display font-bold text-white uppercase">
                  {birthdayConfig.name}
                </h3>
                <p className="text-xs text-silver/70 font-mono">
                  ALIAS: "{birthdayConfig.nickname || birthdayConfig.name}"
                </p>
              </div>
            </div>

            {/* Quick Metadata Spec Table */}
            <div className="space-y-3 font-mono text-xs border-y border-white/10 py-5 my-5">
              <div className="flex justify-between items-center">
                <span className="text-silver/50">PLAYER CLASS:</span>
                <span className="text-silver-light font-semibold">{birthdayConfig.playerClass}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-silver/50">SYSTEM RANK:</span>
                <span className="text-gold font-bold">{birthdayConfig.rank}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-silver/50">CURRENT LEVEL:</span>
                <span className="text-electric font-bold">LVL {birthdayConfig.age} (STILL UNSUPERVISED)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-silver/50">SERVER TITLE:</span>
                <span className="text-violet font-semibold">{birthdayConfig.title}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-silver/50">MORAL ALIGNMENT:</span>
                <span className="text-emerald-400 font-semibold">CALM EVIL</span>
              </div>
            </div>

            {/* Quirk / Passive Ability */}
            <div className="p-3.5 rounded-xl bg-space-950/70 border border-white/5">
              <span className="text-[10px] font-mono text-gold uppercase tracking-widest block mb-1">
                PASSIVE ABILITY: [AURA OF MAGNETISM]
              </span>
              <p className="text-xs text-silver/80 font-sans leading-relaxed">
                Automatically converts awkward silences into group laughter and attracts epic memories everywhere he goes.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Animated Stats & Attributes */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 sm:p-8 rounded-3xl glass-card border border-white/10 bg-space-900/80 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-white/10">
                <span className="text-xs font-mono text-silver/60 uppercase tracking-widest">
                  CORE ATTRIBUTES & POWER METRICS
                </span>
                <span className="text-xs font-mono text-electric">MAX OVERCLOCK ENABLED</span>
              </div>

              <div className="space-y-5">
                {stats.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      onMouseEnter={() => soundEngine.playClick(600 + idx * 50)}
                      className="group"
                    >
                      <div className="flex justify-between items-center mb-1 text-sm">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-silver/70 group-hover:text-electric transition-colors" />
                          <span className="font-display font-semibold text-white tracking-wide">
                            {stat.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 font-mono">
                          <span className="text-[11px] text-silver/40 hidden sm:inline">{stat.desc}</span>
                          <span className="text-xs font-bold text-silver-light bg-space-800 px-2 py-0.5 rounded border border-white/5">
                            {stat.value}%
                          </span>
                        </div>
                      </div>

                      {/* Progress Bar with glowing fill */}
                      <div className="h-2.5 w-full bg-space-950 rounded-full overflow-hidden p-0.5 border border-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${Math.min(stat.value, 100)}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, delay: 0.2 + idx * 0.1, ease: "easeOut" }}
                          className={`h-full rounded-full bg-gradient-to-r ${stat.color} shadow-[0_0_10px_rgba(67,136,255,0.4)]`}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Achievements Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-6 rounded-3xl glass-card border border-white/10 bg-space-900/60"
            >
              <div className="flex items-center gap-2 mb-4 text-xs font-mono text-gold uppercase tracking-widest">
                <Sparkles className="w-4 h-4" />
                <span>UNLOCKED TROPHIES & MILESTONES</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {birthdayConfig.achievements.map((ach, index) => (
                  <div
                    key={index}
                    onMouseEnter={() => soundEngine.playClick(900)}
                    className="p-3 rounded-xl bg-space-950/60 border border-white/5 hover:border-gold/30 hover:bg-space-800/80 transition-all duration-300"
                  >
                    <div className="flex items-center gap-2 text-xs font-display font-bold text-silver-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                      {ach.title}
                    </div>
                    <p className="text-[11px] text-silver/60 font-sans mt-1 line-clamp-1">
                      {ach.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

