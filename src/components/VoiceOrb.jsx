import React from 'react';

/**
 * VoiceOrb represents the premium animated visual assistant orb.
 * It changes animations dynamically based on the current state: idle, listening, processing, or speaking.
 * 
 * @param {string} state - The current voice state ('idle' | 'listening' | 'processing' | 'speaking')
 * @param {function} onClick - Click handler to manually trigger the assistant
 */
export default function VoiceOrb({ state, onClick }) {
  const getOrbStyles = () => {
    switch (state) {
      case 'listening':
        return {
          container: 'scale-110 shadow-[0_0_50px_20px_rgba(168,85,247,0.4)] border-fuchsia-400',
          inner: 'bg-gradient-to-r from-purple-400 to-pink-500 scale-95 animate-pulse',
          glow1: 'animate-ping duration-1000 opacity-70 bg-purple-500 scale-125',
          glow2: 'animate-ping duration-1000 delay-300 opacity-40 bg-pink-500 scale-150',
        };
      case 'processing':
        return {
          container: 'scale-105 shadow-[0_0_40px_15px_rgba(99,102,241,0.4)] border-indigo-400',
          inner: 'bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 animate-spin',
          glow1: 'animate-pulse opacity-60 bg-indigo-500 scale-110',
          glow2: 'animate-spin duration-[4000ms] opacity-30 bg-purple-600 scale-130',
        };
      case 'speaking':
        return {
          container: 'scale-115 shadow-[0_0_60px_25px_rgba(139,92,246,0.5)] border-violet-400',
          inner: 'bg-gradient-to-br from-violet-500 to-indigo-600 scale-105',
          // Speaking ripples mimicking voice waveforms
          glow1: 'animate-pulse opacity-80 bg-violet-400 scale-125 duration-300',
          glow2: 'animate-ping opacity-25 bg-indigo-400 scale-175 duration-700',
        };
      case 'idle':
      default:
        return {
          container: 'hover:scale-105 shadow-[0_0_25px_5px_rgba(99,102,241,0.2)] border-slate-700 hover:border-indigo-500/40',
          inner: 'bg-[#0f142a] group-hover:bg-[#131b3d] border border-slate-800',
          glow1: 'animate-pulse duration-3000 opacity-20 bg-indigo-600 scale-105',
          glow2: 'opacity-0 scale-100',
        };
    }
  };

  const styles = getOrbStyles();

  return (
    <button
      type="button"
      onClick={onClick}
      className="relative flex items-center justify-center w-28 h-28 focus:outline-none group select-none"
      aria-label="Activate Poko AI Voice Assistant"
    >
      {/* Waveform / Glow Layer 2 (Outer Ripple) */}
      <div
        className={`absolute inset-0 rounded-full transition-all duration-700 ${styles.glow2}`}
      />

      {/* Waveform / Glow Layer 1 (Inner Ripple) */}
      <div
        className={`absolute inset-2 rounded-full transition-all duration-700 ${styles.glow1}`}
      />

      {/* Main Orb Container */}
      <div
        className={`absolute inset-4 rounded-full border-2 bg-[#070913] transition-all duration-500 flex items-center justify-center overflow-hidden ${styles.container}`}
      >
        {/* Core Center Bubble */}
        <div
          className={`w-16 h-16 rounded-full transition-all duration-500 flex items-center justify-center shadow-inner ${styles.inner}`}
        >
          {/* Central mascot dot or voice wave graphic */}
          <div className="w-5 h-5 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          </div>
        </div>
      </div>
    </button>
  );
}
