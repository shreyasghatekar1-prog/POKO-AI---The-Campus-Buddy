import React, { useState } from 'react';
import { Mic, MicOff, X, Volume2, HelpCircle, ChevronUp, ChevronDown } from 'lucide-react';
import { useVoiceAssistant } from '../hooks/useVoiceAssistant';
import VoiceOrb from './VoiceOrb';

export default function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const {
    state,
    isEnabled,
    isSupported,
    transcript,
    error,
    toggleAssistant,
    triggerManualListen,
  } = useVoiceAssistant();

  const getStatusMessage = () => {
    if (!isEnabled) return 'Voice Assistant is OFF';
    switch (state) {
      case 'listening':
        return 'Listening...';
      case 'processing':
        return 'Processing...';
      case 'speaking':
        return 'Speaking...';
      case 'idle':
      default:
        return 'Say "Hey Poko" to wake me up';
    }
  };

  const statusMsg = getStatusMessage();

  // If the browser is unsupported, we can display a warning but still keep the layout
  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans select-none">
      {/* Collapsed floating action button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className={`flex items-center justify-center w-14 h-14 rounded-full bg-[#0d1222] border-2 shadow-2xl transition-all duration-300 ${
            isEnabled 
              ? 'border-indigo-500 shadow-[0_0_20px_5px_rgba(99,102,241,0.3)] text-indigo-400' 
              : 'border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
          }`}
        >
          {isEnabled ? (
            <Mic className={`w-6 h-6 ${state === 'listening' ? 'animate-pulse text-purple-400' : ''}`} />
          ) : (
            <MicOff className="w-6 h-6" />
          )}
          {isEnabled && state !== 'idle' && (
            <span className="absolute top-0 right-0 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-purple-500"></span>
            </span>
          )}
        </button>
      )}

      {/* Expanded voice assistant card */}
      {isOpen && (
        <div className="w-80 bg-[#0d1222]/95 backdrop-blur-md border border-slate-800 rounded-3xl shadow-2xl overflow-hidden transition-all duration-300">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-900/60 bg-[#0c0f1d]/60">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${isEnabled ? 'bg-purple-500 animate-pulse' : 'bg-slate-600'}`} />
              <span className="text-white font-bold text-sm">Poko Voice</span>
            </div>
            
            <div className="flex items-center gap-2">
              {/* Voice ON/OFF Toggle switch */}
              <button
                type="button"
                onClick={toggleAssistant}
                disabled={!isSupported}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
                  isEnabled
                    ? 'bg-purple-500/25 border border-purple-500/40 text-purple-300'
                    : 'bg-slate-800 border border-slate-700 text-slate-400 disabled:opacity-40'
                }`}
              >
                {isEnabled ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
                {isEnabled ? 'ON' : 'OFF'}
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-slate-500 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Main Visualizer Orb Container */}
          <div className="flex flex-col items-center justify-center p-6 bg-gradient-to-b from-transparent to-[#070913]/40">
            <VoiceOrb
              state={isEnabled ? state : 'idle'}
              onClick={() => {
                if (isEnabled) {
                  triggerManualListen();
                } else if (isSupported) {
                  toggleAssistant();
                }
              }}
            />
            
            <p className={`mt-4 text-xs font-medium tracking-wide transition-colors duration-300 ${
              state === 'listening' ? 'text-purple-400 font-bold' : 'text-slate-400'
            }`}>
              {statusMsg}
            </p>
          </div>

          {/* Live Transcript Log / Display */}
          <div className="px-5 pb-5 space-y-4">
            {isEnabled && transcript && (
              <div className="bg-[#070913]/60 border border-slate-800/80 rounded-2xl p-4 max-h-28 overflow-y-auto custom-scrollbar">
                <p className="text-slate-300 text-xs leading-relaxed font-mono">
                  {state === 'processing' || state === 'listening' ? (
                    <span className="italic text-slate-400">"{transcript}"</span>
                  ) : (
                    transcript
                  )}
                </p>
              </div>
            )}

            {/* Error notifications */}
            {error && (
              <div className="bg-red-500/15 border border-red-500/30 rounded-xl p-3 text-red-400 text-[11px] leading-relaxed">
                {error}
              </div>
            )}

            {/* Micro-instructions */}
            {!error && !transcript && (
              <div className="flex items-center gap-2 justify-center text-[10px] text-slate-500 font-mono">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Wake phrase is active when ON</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
