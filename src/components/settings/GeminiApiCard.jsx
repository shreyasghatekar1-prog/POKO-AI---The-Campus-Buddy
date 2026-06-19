import { useState, useEffect } from 'react';
import { SettingsInput } from './SettingsField';

export default function GeminiApiCard() {
  const [apiKey, setApiKey] = useState('');
  const [statusText, setStatusText] = useState('Checking configuration...');
  const [isConfigured, setIsConfigured] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const fetchKeyStatus = async () => {
    try {
      const res = await fetch('http://localhost:8000/chat/settings/api-key');
      const data = await res.json();
      if (data.configured) {
        setIsConfigured(true);
        setStatusText(`Active (Key: ${data.masked_key})`);
      } else {
        setIsConfigured(false);
        setStatusText(data.masked_key || 'Not configured (offline mock mode active)');
      }
    } catch (err) {
      setStatusText('Failed to connect to backend server settings.');
    }
  };

  useEffect(() => {
    fetchKeyStatus();
  }, []);

  const handleSaveKey = async () => {
    if (!apiKey.trim()) return;
    setLoading(true);
    setMessage('');
    try {
      const res = await fetch('http://localhost:8000/chat/settings/api-key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ api_key: apiKey }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('API Key updated successfully!');
        setApiKey('');
        await fetchKeyStatus();
      } else {
        setMessage(data.detail || 'Failed to update API Key.');
      }
    } catch (err) {
      setMessage('Failed to communicate with backend.');
    } finally {
      setLoading(false);
    }
  };

  const handleClearKey = async () => {
    setLoading(true);
    setMessage('');
    try {
      const res = await fetch('http://localhost:8000/chat/settings/api-key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ api_key: 'AIzaSyDummyKeyForStartupCheck' }),
      });
      if (res.ok) {
        setMessage('Reverted to local mock responder mode.');
        setApiKey('');
        await fetchKeyStatus();
      } else {
        setMessage('Failed to clear key.');
      }
    } catch (err) {
      setMessage('Failed to communicate with backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#0d1222]/40 backdrop-blur-md border border-slate-800/60 rounded-2xl p-6">
      <h2 className="text-lg font-semibold text-white mb-2">Gemini AI Settings</h2>
      <p className="text-xs text-slate-500 mb-4 font-normal">
        Configure your Google AI Studio API Key to unlock full, real-time Gemini-powered conversational responses.
      </p>
      
      <div className="space-y-4">
        <div>
          <span className="text-xs text-slate-400 font-medium">Current Status:</span>
          <span className={`text-xs ml-2 font-semibold ${isConfigured ? 'text-emerald-400' : 'text-indigo-400'}`}>
            {statusText}
          </span>
        </div>

        <SettingsInput
          label="New Gemini API Key"
          type="password"
          value={apiKey}
          placeholder="Paste AI Studio API Key (AIzaSy...)"
          onChange={setApiKey}
        />

        {message && (
          <div className={`text-xs p-2.5 rounded-xl border ${message.includes('successfully') || message.includes('Reverted') ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}`}>
            {message}
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={handleSaveKey}
            disabled={loading || !apiKey.trim()}
            className="flex-1 px-4 py-2.5 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-medium transition-colors disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save API Key'}
          </button>
          
          {isConfigured && (
            <button
              type="button"
              onClick={handleClearKey}
              disabled={loading}
              className="px-4 py-2.5 rounded-xl border border-slate-850 bg-slate-900/40 hover:bg-slate-800/50 text-slate-300 text-xs font-medium transition-colors"
            >
              Clear Key
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
