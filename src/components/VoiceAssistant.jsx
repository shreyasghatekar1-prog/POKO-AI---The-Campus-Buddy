import React, { useState } from 'react';
import { Mic, MicOff, X, HelpCircle, Bug, FlaskConical } from 'lucide-react';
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

    // Debug exports
    debugMode,
    toggleDebugMode,
    testMode,
    toggleTestMode,
    debugLog,
    clearDebugLog,
    micPermission,
    recognitionStatus,
    lastTranscript,
    wakeWordDetected,
    recognitionErrorDetail,
  } = useVoiceAssistant();

  const getStatusMessage = () => {
    if (!isEnabled) return 'Voice Assistant is OFF';
    if (testMode) return 'TEST MODE — speak anything';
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
        <div className={`${debugMode ? 'w-96' : 'w-80'} bg-[#0d1222]/95 backdrop-blur-md border border-slate-800 rounded-3xl shadow-2xl overflow-hidden transition-all duration-300`}>
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-900/60 bg-[#0c0f1d]/60">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${isEnabled ? 'bg-purple-500 animate-pulse' : 'bg-slate-600'}`} />
              <span className="text-white font-bold text-sm">Poko Voice</span>
              {testMode && isEnabled && (
                <span className="text-[9px] bg-yellow-500/20 text-yellow-400 px-1.5 py-0.5 rounded font-mono">TEST</span>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              {/* Debug toggle */}
              <button
                type="button"
                onClick={toggleDebugMode}
                className={`p-1 rounded-full transition-all ${
                  debugMode ? 'bg-amber-500/25 text-amber-400' : 'text-slate-600 hover:text-slate-400'
                }`}
                title="Toggle Debug Panel"
              >
                <Bug className="w-3.5 h-3.5" />
              </button>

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
          <div className="px-5 pb-5 space-y-3">
            {/* Test Mode toggle */}
            {isEnabled && (
              <button
                type="button"
                onClick={toggleTestMode}
                className={`w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[10px] font-semibold transition-all ${
                  testMode
                    ? 'bg-yellow-500/15 border border-yellow-500/30 text-yellow-400'
                    : 'bg-slate-800/50 border border-slate-700/50 text-slate-500 hover:text-slate-300'
                }`}
              >
                <FlaskConical className="w-3 h-3" />
                {testMode ? 'TEST MODE ON — Click to switch to Normal' : 'Normal Mode — Click for Test Mode'}
              </button>
            )}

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

          {/* ═══════════════════════════════════════════ */}
          {/* DEBUG PANEL */}
          {/* ═══════════════════════════════════════════ */}
          {debugMode && (
            <div className="border-t border-slate-800/60 px-4 py-3 space-y-2 bg-[#070913]/60 max-h-80 overflow-y-auto custom-scrollbar">
              <div className="flex items-center justify-between">
                <span className="text-amber-400 text-[10px] font-bold uppercase tracking-wider">Debug Panel</span>
                <button
                  type="button"
                  onClick={clearDebugLog}
                  className="text-[9px] text-slate-500 hover:text-slate-300 font-mono"
                >
                  Clear Log
                </button>
              </div>

              {/* Status grid */}
              <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[10px] font-mono">
                <span className="text-slate-500">Browser Support:</span>
                <span className={isSupported ? 'text-green-400' : 'text-red-400'}>
                  {isSupported ? '✓ Supported' : '✗ Unsupported'}
                </span>

                <span className="text-slate-500">Mic Permission:</span>
                <span className={
                  micPermission === 'granted' ? 'text-green-400' :
                  micPermission === 'denied' ? 'text-red-400' :
                  'text-yellow-400'
                }>
                  {micPermission}
                </span>

                <span className="text-slate-500">Recognition:</span>
                <span className={
                  recognitionStatus === 'running' ? 'text-green-400' :
                  recognitionStatus === 'error' ? 'text-red-400' :
                  'text-slate-400'
                }>
                  {recognitionStatus}
                </span>

                <span className="text-slate-500">State:</span>
                <span className="text-purple-400">{state}</span>

                <span className="text-slate-500">Test Mode:</span>
                <span className={testMode ? 'text-yellow-400' : 'text-slate-400'}>
                  {testMode ? 'ON' : 'OFF'}
                </span>

                <span className="text-slate-500">Wake Word:</span>
                <span className={wakeWordDetected ? 'text-green-400' : 'text-slate-500'}>
                  {wakeWordDetected ? '✓ Detected' : 'Not detected'}
                </span>

                {recognitionErrorDetail && (
                  <>
                    <span className="text-slate-500">Last Error:</span>
                    <span className="text-red-400">{recognitionErrorDetail}</span>
                  </>
                )}

                <span className="text-slate-500">Last Transcript:</span>
                <span className="text-slate-300 truncate" title={lastTranscript}>
                  {lastTranscript || '(none)'}
                </span>
              </div>

              {/* Log output */}
              <div className="mt-2 bg-black/40 rounded-lg p-2 max-h-36 overflow-y-auto custom-scrollbar">
                {debugLog.length === 0 ? (
                  <p className="text-slate-600 text-[9px] font-mono">No log entries yet.</p>
                ) : (
                  debugLog.map((entry, i) => (
                    <p key={i} className="text-[9px] font-mono text-slate-400 leading-tight py-0.5 border-b border-slate-800/30 last:border-0">
                      {entry}
                    </p>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
