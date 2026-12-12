import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayConfig, MemoryItem } from '../../data/birthdayConfig';
import { soundEngine } from '../../utils/audioSystem';
import { Calendar, Maximize2, X, Compass, ChevronLeft, ChevronRight, Film } from 'lucide-react';

export const MemoryMultiverse: React.FC = () => {
  const [activeMemory, setActiveMemory] = useState<MemoryItem | null>(null);
  const [selectedTag, setSelectedTag] = useState<string>('ALL');

  const tags = ['ALL', ...Array.from(new Set(birthdayConfig.memories.map(m => m.tag).filter(Boolean)))];

  const filteredMemories = selectedTag === 'ALL'
    ? birthdayConfig.memories
    : birthdayConfig.memories.filter(m => m.tag === selectedTag);

  return (
    <section className="relative min-h-screen w-full py-28 px-4 bg-space-950 overflow-hidden">
      {/* Background radial atmosphere */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-electric/10 rounded-full filter blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[450px] h-[450px] bg-violet/10 rounded-full filter blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl w-full mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-white/10 pb-8">
          <div>
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-space-800 border border-electric/30 text-xs font-mono text-electric uppercase tracking-widest mb-3"
            >
              <Film className="w-3.5 h-3.5 text-violet" />
              <span>THE MEMORY MULTIVERSE // ARCHIVE DATABASE</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight uppercase"
            >
              CHRONICLES OF <span className="text-gradient-cosmic">A LEGEND</span>
            </motion.h2>
          </div>

          <p className="text-silver/70 font-sans max-w-md text-sm sm:text-base mt-4 md:mt-0">
            Selected photographic proof of unforgettable chapters, epic nights, and unrepeatable milestones.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          <span className="text-xs font-mono text-silver/50 mr-2 flex items-center gap-1">
            <Compass className="w-3.5 h-3.5" /> SECTOR:
          </span>
          {tags.map((tag) => (
            <button
              key={tag as string}
              onClick={() => {
                soundEngine.playClick(750);
                setSelectedTag(tag as string);
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all duration-300 ${
                selectedTag === tag
                  ? 'bg-electric text-white font-bold shadow-[0_0_15px_rgba(67,136,255,0.4)]'
                  : 'bg-space-800 text-silver/70 hover:text-white hover:bg-space-700 border border-white/5'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Polaroid / Floating 3D Cards Asymmetrical Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMemories.map((mem, index) => {
            // Give subtle asymmetric tilt to cards
            const tiltAngle = (index % 3 === 0 ? -1.5 : index % 3 === 1 ? 1.5 : -0.5);

            return (
              <motion.div
                key={mem.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, rotate: 0 }}
                style={{ rotate: tiltAngle }}
                className="group relative cursor-pointer"
                onClick={() => {
                  soundEngine.playClick(850);
                  setActiveMemory(mem);
                }}
              >
                {/* Polaroid Frame Container */}
                <div className="p-4 rounded-2xl glass-card border border-white/10 hover:border-electric/50 transition-all duration-500 shadow-xl bg-space-900/90 hud-bracket-tl hud-bracket-br">
                  {/* Photo area */}
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-space-950 mb-4">
                    <img
                      src={mem.image}
                      alt={mem.caption}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-space-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Expand icon pill */}
                    <div className="absolute top-3 right-3 p-2 rounded-full bg-black/60 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Maximize2 className="w-4 h-4 text-electric" />
                    </div>

                    {/* Tag badge */}
                    {mem.tag && (
                      <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md text-[10px] font-mono text-gold border border-gold/20 uppercase tracking-widest">
                        {mem.tag}
                      </div>
                    )}
                  </div>

                  {/* Caption & Date */}
                  <div className="flex items-center justify-between text-xs font-mono text-silver/50 mb-1">
                    <span className="flex items-center gap-1.5 text-electric">
                      <Calendar className="w-3.5 h-3.5" />
                      {mem.date}
                    </span>
                    <span>#{index + 1}</span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-white group-hover:text-electric transition-colors mb-2">
                    {mem.caption}
                  </h3>

                  <p className="text-xs text-silver/70 font-sans line-clamp-2 leading-relaxed">
                    {mem.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {activeMemory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-lg">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-4xl max-h-[90vh] rounded-3xl overflow-hidden glass-card border border-electric/40 bg-space-950 shadow-2xl flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setActiveMemory(null);
                }}
                className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/70 text-silver hover:text-white border border-white/10 hover:border-white/30 transition-colors"
                aria-label="Close image viewer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Image Area */}
              <div className="md:w-3/5 bg-black/90 flex items-center justify-center relative min-h-[300px] md:min-h-[500px] p-2">
                <img
                  src={activeMemory.image}
                  alt={activeMemory.caption}
                  className="w-full h-full object-contain max-h-[60vh] md:max-h-[85vh] rounded-xl"
                />
              </div>

              {/* Modal Information Area */}
              <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between bg-space-900">
                <div>
                  <div className="flex items-center gap-2 mb-3 text-xs font-mono text-electric tracking-widest uppercase">
                    <Calendar className="w-4 h-4" />
                    <span>{activeMemory.date}</span>
                    {activeMemory.tag && (
                      <span className="px-2 py-0.5 rounded bg-violet/20 text-violet text-[10px] ml-auto">
                        {activeMemory.tag}
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white mb-4">
                    {activeMemory.caption}
                  </h3>

                  <div className="p-4 rounded-xl bg-space-950/70 border border-white/5 text-silver-light font-sans text-sm sm:text-base leading-relaxed">
                    "{activeMemory.description}"
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 mt-6 flex items-center justify-between text-xs font-mono text-silver/40">
                  <span>UNIVERSE ARCHIVE ID: {activeMemory.id}</span>
                  <span className="text-gold font-semibold">PERMANENT MEMORY</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

