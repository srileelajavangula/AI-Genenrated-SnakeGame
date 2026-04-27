/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Terminal, Activity, Zap, Shield, HelpCircle, Music } from 'lucide-react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { useState } from 'react';
import { TRACKS, type Track } from './types';

export default function App() {
  const [currentTrack, setCurrentTrack] = useState<Track>(TRACKS[0]);

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 md:p-8 overflow-hidden bg-[#050505]">
      {/* Immersive Background Gradients */}
      <div className="absolute inset-0 z-0 atmosphere opacity-80 pointer-events-none" />
      <div className="absolute inset-0 z-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay pointer-events-none" />
      
      {/* Global Hardware Scanlines */}
      <div className="fixed inset-0 pointer-events-none z-[60] scanline opacity-10" />

      {/* Top Header / Status Bar */}
      <header className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-20 border-b border-white/5 glass">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded bg-neon-purple flex items-center justify-center shadow-[0_0_20px_#bc13fe]">
            <Zap size={22} className="text-white" />
          </div>
          <div>
            <h1 className="font-display text-2xl tracking-[0.3em] font-bold italic leading-none">
              SYNTH<span className="text-neon-blue">PULSE</span>
            </h1>
            <div className="flex items-center gap-2 text-[9px] text-zinc-500 font-mono mt-1">
              <span className="flex items-center gap-1 uppercase tracking-widest"><Activity size={10} className="text-neon-green" /> Frequency Locked</span>
              <span className="opacity-30">/</span>
              <span className="uppercase tracking-widest">OS-REF.882</span>
            </div>
          </div>
        </div>

        <nav className="hidden xl:flex items-center gap-12 text-[10px] font-mono text-zinc-400 uppercase tracking-[0.3em]">
          <a href="#" className="hover:text-neon-blue transition-colors relative group">
            Terminal
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-neon-blue transition-all group-hover:w-full" />
          </a>
          <a href="#" className="hover:text-neon-purple transition-colors relative group">
            Security
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-neon-purple transition-all group-hover:w-full" />
          </a>
          <a href="#" className="hover:text-zinc-200 transition-colors">Archive</a>
        </nav>

        <div className="flex items-center gap-6">
          <button className="text-zinc-500 hover:text-white transition-colors">
            <HelpCircle size={20} />
          </button>
          <div className="relative">
             <div className="absolute -inset-1 bg-gradient-to-tr from-neon-purple to-neon-blue blur opacity-20" />
             <div className="relative w-10 h-10 rounded-full border border-white/10 flex items-center justify-center overflow-hidden bg-zinc-900 group cursor-pointer">
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-neon-purple to-neon-blue group-hover:scale-125 transition-transform duration-500" />
             </div>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <div className="relative z-10 w-full max-w-7xl grid grid-cols-1 lg:grid-cols-[1.2fr,2fr,1.2fr] gap-12 items-center mt-24">
        
        {/* Left Panel: Narrative & Data */}
        <section className="hidden lg:flex flex-col gap-10 order-1">
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-zinc-500 mb-2">
              <Terminal size={14} className="text-neon-pink" />
              <span className="text-[10px] font-mono uppercase tracking-[0.2em]">System Narration</span>
            </div>
            <div className="font-mono text-lg text-zinc-400 leading-relaxed max-w-[280px]">
              "In the static between frequencies, we found the rhythm of the <span className="text-neon-pink">Machine</span>."
            </div>
            <div className="h-[1px] w-12 bg-white/10" />
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-zinc-500">
              <Shield size={14} className="text-neon-blue" />
              <span className="text-[10px] font-mono uppercase tracking-[0.2em]">Neural Feed</span>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="glass p-4 rounded-xl border-white/5 group cursor-default relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-neon-blue/5 to-transparent" />
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-[8px] text-zinc-500 uppercase tracking-widest font-mono">Archive_{i}.bin</div>
                    <div className="text-[10px] text-neon-blue font-mono">ACTIVE</div>
                  </div>
                  <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                    <motion.div 
                      animate={{ width: [`${40 + i * 15}%`, `${20 + i * 5}%`, `${60 + i * 10}%`] }}
                      transition={{ repeat: Infinity, duration: 4 + i, ease: "easeInOut" }}
                      className="h-full bg-neon-blue shadow-[0_0_12px_#00f2ff]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Center Panel: The Game */}
        <section className="flex flex-col items-center justify-center order-2">
          <SnakeGame />
        </section>

        {/* Right Panel: Music & Controls */}
        <section className="flex flex-col gap-10 items-center lg:items-end order-3">
          <div className="space-y-4 w-full flex flex-col lg:items-end">
            <div className="flex items-center gap-2 text-zinc-500">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em]">Sonics Interface</span>
            </div>
            <MusicPlayer onTrackChange={setCurrentTrack} />
          </div>

          <div className="glass rounded-2xl p-6 w-full max-w-sm space-y-5 hidden lg:block border-white/5 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                <Music size={64} className="text-neon-purple" />
             </div>
             <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-2 relative z-10">Historical Waveforms</div>
             <div className="space-y-2 relative z-10 max-h-[220px] overflow-hidden mask-fade">
                {TRACKS.map((track) => (
                  <motion.div 
                    key={track.id} 
                    whileHover={{ x: -4 }}
                    className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-all ${track.id === currentTrack.id ? 'bg-white/10 border-l-2 border-neon-purple shadow-[0_0_20px_rgba(188,19,254,0.1)]' : 'hover:bg-white/5 text-zinc-500'}`}
                    onClick={() => setCurrentTrack(track)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={track.coverUrl} alt={track.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-[11px] font-display uppercase tracking-wider text-zinc-200 truncate">{track.title}</span>
                        <span className="text-[9px] uppercase text-zinc-500 tracking-widest truncate">{track.artist}</span>
                      </div>
                    </div>
                    {track.id === currentTrack.id && (
                      <div className="flex gap-0.5 items-end h-3">
                        {[1, 2, 3].map(i => (
                          <motion.div 
                            key={i}
                            animate={{ height: [4, 12, 6, 10] }}
                            transition={{ repeat: Infinity, duration: 0.5 + i * 0.1 }}
                            className="w-0.5 bg-neon-purple"
                          />
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
             </div>
          </div>
        </section>
      </div>

      {/* Decorative Overlays */}
      <div className="fixed inset-0 pointer-events-none z-50">
        <div className="absolute top-8 left-8 w-16 h-16 border-t border-l border-neon-purple/30" />
        <div className="absolute top-8 right-8 w-16 h-16 border-t border-r border-neon-blue/30" />
        <div className="absolute bottom-8 left-8 w-16 h-16 border-b border-l border-neon-blue/30" />
        <div className="absolute bottom-8 right-8 w-16 h-16 border-b border-r border-neon-purple/30" />
      </div>

      {/* Continuous Scanlines Effect */}
      <div className="fixed inset-0 pointer-events-none z-40 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] opacity-10" />
    </main>
  );
}
