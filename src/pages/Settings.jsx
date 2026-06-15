import { useState } from 'react';
import AppShell from '../components/layout/AppShell';
import SettingsHeader from '../components/settings/SettingsHeader';
import SettingsTabs from '../components/settings/SettingsTabs';
import ProfileInformationCard from '../components/settings/ProfileInformationCard';
import AboutYouCard from '../components/settings/AboutYouCard';
import AccountSecurityCard from '../components/settings/AccountSecurityCard';
import PreferencesCard from '../components/settings/PreferencesCard';
import AccountActionsCard from '../components/settings/AccountActionsCard';

const settingsState = {
  page: {
    title: 'Settings',
    subtitle: 'Manage your account, preferences and app settings.',
  },
  notifications: { count: 3 },
  userProfile: {
    fullName: 'Aryan Verma',
    branch: 'Computer Science Engineering',
    semester: '3rd Semester',
    dateOfBirth: '2004-05-15',
    emailAddress: 'aryan.verma@example.com',
    avatarUrl: '',
    bio: 'Passionate about problem solving and building cool tech! Always learning and exploring new things.',
  },
  interests: [
    'Data Structures',
    'AI & ML',
    'Web Development',
    'Competitive Programming',
  ],
  securitySettings: {
    twoFactorAuth: false,
    activeSessionsCount: 2,
  },
  preferences: {
    studyReminders: true,
    emailNotifications: true,
    aiResponseStyle: 'Balanced',
    language: 'English',
  },
};

function PlaceholderTab({ name }) {
  return (
    <div className="bg-[#0d1222]/40 border border-slate-800/60 rounded-2xl p-12 text-center">
      <p className="text-slate-400 text-sm">
        {name} settings will be available soon.
      </p>
    </div>
  );
}

export default function Settings({ onNavigate }) {
  const { page, notifications } = settingsState;

  const [activeTab, setActiveTab] = useState('Profile');
  const [userProfile, setUserProfile] = useState(settingsState.userProfile);
  const [interests, setInterests] = useState(settingsState.interests);
  const [security, setSecurity] = useState(settingsState.securitySettings);
  const [preferences, setPreferences] = useState(settingsState.preferences);
  const [saveMessage, setSaveMessage] = useState('');

  const handleProfileChange = (field, value) => {
    setUserProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handlePreferenceChange = (field, value) => {
    setPreferences((prev) => ({ ...prev, [field]: value }));
  };

  const handleRemoveInterest = (interest) => {
    setInterests((prev) => prev.filter((i) => i !== interest));
  };

  const handleAddInterest = (interest) => {
    if (!interests.includes(interest)) {
      setInterests((prev) => [...prev, interest]);
    }
  };

  const handleSave = () => {
    setSaveMessage('Changes saved successfully.');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const showProfileLayout = activeTab === 'Profile';
  const showPreferencesLayout =
    activeTab === 'Preferences' || activeTab === 'Notifications';

  return (
    <AppShell activePage="Settings" onNavigate={onNavigate}>
      <div className="p-8">
        <SettingsHeader
          title={page.title}
          subtitle={page.subtitle}
          notificationCount={notifications.count}
        />

        <SettingsTabs activeTab={activeTab} onTabChange={setActiveTab} />

        {saveMessage && (
          <div className="mb-4 px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-sm text-emerald-400">
            {saveMessage}
          </div>
        )}

        {showProfileLayout && (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2 space-y-6">
              <ProfileInformationCard
                profile={userProfile}
                onChange={handleProfileChange}
                onSave={handleSave}
              />
              <AboutYouCard
                bio={userProfile.bio}
                interests={interests}
                onBioChange={(bio) => handleProfileChange('bio', bio)}
                onRemoveInterest={handleRemoveInterest}
                onAddInterest={handleAddInterest}
              />
            </div>
            <div className="space-y-6">
              <AccountSecurityCard
                security={security}
                onTwoFactorChange={(v) =>
                  setSecurity((prev) => ({ ...prev, twoFactorAuth: v }))
                }
              />
              <PreferencesCard
                preferences={preferences}
                onChange={handlePreferenceChange}
              />
              <AccountActionsCard />
            </div>
          </div>
        )}

        {showPreferencesLayout && !showProfileLayout && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 max-w-4xl">
            <PreferencesCard preferences={preferences} onChange={handlePreferenceChange} />
            <AccountSecurityCard
              security={security}
              onTwoFactorChange={(v) =>
                setSecurity((prev) => ({ ...prev, twoFactorAuth: v }))
              }
            />
          </div>
        )}

        {(activeTab === 'Appearance' || activeTab === 'Privacy & Data') && (
          <PlaceholderTab name={activeTab} />
        )}
      </div>
    </AppShell>
  );
}
