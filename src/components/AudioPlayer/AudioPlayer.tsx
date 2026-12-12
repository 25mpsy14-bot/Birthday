import React, { useState, useEffect } from 'react';
import { soundEngine } from '../../utils/audioSystem';
import { birthdayConfig } from '../../data/birthdayConfig';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(soundEngine.isPlaying());
  const [isMuted, setIsMuted] = useState(soundEngine.getMuted());
  const [showControls, setShowControls] = useState(false);
  const [volume, setVolume] = useState(soundEngine.getVolume());

  useEffect(() => {
    const syncState = () => {
      setIsPlaying(soundEngine.isPlaying());
      setIsMuted(soundEngine.getMuted());
      setVolume(soundEngine.getVolume());
    };
    syncState();
    return soundEngine.subscribe(syncState);
  }, []);

  const handleTogglePlay = () => {
    soundEngine.playClick(650);
    const active = soundEngine.toggleAmbientSoundtrack();
    setIsPlaying(active);
  };

  const handleToggleMute = () => {
    soundEngine.playClick(550);
    const newMuted = !isMuted;
    soundEngine.setMuted(newMuted);
    setIsMuted(newMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    soundEngine.setVolume(val);
  };

  return (
    <div className="fixed bottom-6 left-6 z-40 flex items-center gap-2">
      {/* Main Music Pill */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 px-3.5 py-2 rounded-full glass-card border border-electric/30 bg-space-900/90 shadow-2xl backdrop-blur-md cursor-pointer text-xs font-mono select-none"
        onClick={() => setShowControls(prev => !prev)}
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleTogglePlay();
          }}
          className="p-1 rounded-full text-electric hover:text-white transition-colors"
          title={isPlaying ? "Pause Ambient Music" : "Play Ambient Music"}
          aria-label="Toggle music"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>

        {/* Visualizer bars */}
        <div className="flex items-center gap-0.5 h-3.5">
          {[1, 2, 3, 4].map((bar) => (
            <motion.div
              key={bar}
              animate={
                isPlaying && !isMuted
                  ? { height: ['20%', '100%', '30%'] }
                  : { height: '20%' }
              }
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: bar * 0.15,
                ease: "easeInOut"
              }}
              className="w-0.5 rounded-full bg-electric"
            />
          ))}
        </div>

        <span className="text-silver/80 font-mono text-[11px] hidden sm:inline">
          {isPlaying ? (isMuted ? "MUTED" : birthdayConfig.audio.title) : "AUDIO: OFF"}
        </span>

        <button
          onClick={(e) => {
            e.stopPropagation();
            handleToggleMute();
          }}
          className="p-1 rounded-full text-silver/60 hover:text-white transition-colors ml-1"
          title={isMuted ? "Unmute" : "Mute"}
          aria-label="Toggle mute"
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
      </motion.div>

      {/* Flyout Volume Slider */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, x: -10, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -10, scale: 0.9 }}
            className="flex items-center gap-2 px-3 py-2 rounded-full glass-card border border-white/10 bg-space-950/95 shadow-xl"
          >
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-16 sm:w-20 accent-electric h-1 bg-space-800 rounded-lg cursor-pointer"
              title="Volume Slider"
            />
            <span className="text-[10px] font-mono text-silver/50 w-7">
              {Math.round(volume * 100)}%
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

