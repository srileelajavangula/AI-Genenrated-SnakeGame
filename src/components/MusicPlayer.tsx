/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Music, Volume2 } from 'lucide-react';
import { useState } from 'react';
import { TRACKS, type Track } from '../types';

interface MusicPlayerProps {
  onTrackChange?: (track: Track) => void;
}

export default function MusicPlayer({ onTrackChange }: MusicPlayerProps) {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const currentTrack = TRACKS[currentTrackIndex];

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    const nextIndex = (currentTrackIndex + 1) % TRACKS.length;
    setCurrentTrackIndex(nextIndex);
    onTrackChange?.(TRACKS[nextIndex]);
  };

  const handlePrev = () => {
    const prevIndex = (currentTrackIndex - 1 + TRACKS.length) % TRACKS.length;
    setCurrentTrackIndex(prevIndex);
    onTrackChange?.(TRACKS[prevIndex]);
  };

  return (
    <div className="glass rounded-3xl p-6 flex flex-col gap-6 w-full max-w-sm neon-border-blue relative overflow-hidden group/player" id="music-player">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-blue/50 to-transparent" />
      
      <div className="flex items-center gap-5 relative z-10">
        <motion.div 
          key={currentTrack.id}
          initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          className="relative w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 neon-border-purple shadow-[0_0_30px_rgba(188,19,254,0.2)]"
        >
          <img 
            src={currentTrack.coverUrl} 
            alt={currentTrack.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover/player:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          
          {isPlaying && (
            <div className="absolute bottom-2 left-0 w-full flex justify-center items-end gap-0.5 px-2">
              {[...Array(6)].map((_, i) => (
                <motion.div 
                  key={i} 
                  animate={{ height: [4, 12, 8, 16, 6] }}
                  transition={{ repeat: Infinity, duration: 0.8 + i * 0.1, ease: "easeInOut" }}
                  className="w-1 bg-neon-blue rounded-t-sm"
                />
              ))}
            </div>
          )}
        </motion.div>
        
        <div className="flex-1 min-w-0">
          <div className="text-[10px] font-mono text-neon-blue uppercase tracking-[0.2em] mb-1 opacity-70">Playing Now</div>
          <h3 className="font-display text-xl tracking-wider truncate mb-0.5">{currentTrack.title}</h3>
          <p className="text-zinc-500 text-xs font-mono truncate uppercase tracking-widest">{currentTrack.artist}</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 relative z-10">
        <div className="h-1.5 bg-zinc-900/50 rounded-full overflow-hidden border border-white/5 p-[1px]">
          <motion.div 
            animate={{ width: isPlaying ? '100%' : '35%' }}
            transition={{ duration: isPlaying ? 180 : 0.5, ease: "linear" }}
            className="h-full bg-gradient-to-r from-neon-purple to-neon-blue rounded-full shadow-[0_0_10px_rgba(0,221,255,0.5)]"
          />
        </div>
        <div className="flex justify-between text-[9px] font-mono text-zinc-500 uppercase tracking-[0.3em]">
          <span className="text-neon-blue">01:42:09</span>
          <span>{currentTrack.duration}</span>
        </div>
      </div>

      <div className="flex items-center justify-between relative z-10 pt-2 border-t border-white/5">
        <button className="text-zinc-600 hover:text-white transition-colors">
          <Volume2 size={18} />
        </button>
        
        <div className="flex items-center gap-8">
          <button onClick={handlePrev} className="text-zinc-400 hover:text-neon-blue transition-all hover:scale-110 active:scale-90">
            <SkipBack fill="currentColor" size={24} />
          </button>
          
          <button 
            onClick={handleTogglePlay}
            className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center hover:bg-neon-blue hover:text-white transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.1)] active:scale-95"
          >
            {isPlaying ? <Pause fill="currentColor" size={24} /> : <Play fill="currentColor" size={24} className="ml-1" />}
          </button>
          
          <button onClick={handleNext} className="text-zinc-400 hover:text-neon-blue transition-all hover:scale-110 active:scale-90">
            <SkipForward fill="currentColor" size={24} />
          </button>
        </div>

        <button className="text-zinc-600 hover:text-neon-purple transition-colors">
          <Music size={18} />
        </button>
      </div>

      {/* Hardware Accents */}
      <div className="absolute bottom-2 right-6 flex gap-1 opacity-20">
        <div className="w-1 h-1 rounded-full bg-neon-green animate-pulse" />
        <div className="w-1 h-1 rounded-full bg-zinc-600" />
        <div className="w-1 h-1 rounded-full bg-zinc-600" />
      </div>
    </div>
  );
}
