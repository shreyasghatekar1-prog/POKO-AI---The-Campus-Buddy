import { SettingsSelect } from './SettingsField';
import ToggleSwitch from './ToggleSwitch';

const AI_STYLES = ['Concise', 'Balanced', 'Detailed'];
const LANGUAGES = ['English', 'Hindi', 'Spanish', 'French'];

export default function PreferencesCard({ preferences, onChange }) {
  return (
    <div className="bg-[#0d1222]/40 backdrop-blur-md border border-slate-800/60 rounded-2xl p-6">
      <h2 className="text-lg font-semibold text-white mb-2">Preferences</h2>
      <div className="divide-y divide-slate-800/60">
        <ToggleSwitch
          label="Study Reminders"
          enabled={preferences.studyReminders}
          onChange={(v) => onChange('studyReminders', v)}
        />
        <ToggleSwitch
          label="Email Notifications"
          enabled={preferences.emailNotifications}
          onChange={(v) => onChange('emailNotifications', v)}
        />
        <div className="py-3">
          <SettingsSelect
            label="AI Response Style"
            value={preferences.aiResponseStyle}
            onChange={(v) => onChange('aiResponseStyle', v)}
            options={AI_STYLES}
          />
        </div>
        <div className="py-3">
          <SettingsSelect
            label="Language"
            value={preferences.language}
            onChange={(v) => onChange('language', v)}
            options={LANGUAGES}
          />
        </div>
      </div>
    </div>
  );
}
