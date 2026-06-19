import { useState, useEffect } from 'react';
import AppShell from '../components/layout/AppShell';
import SettingsHeader from '../components/settings/SettingsHeader';
import SettingsTabs from '../components/settings/SettingsTabs';
import ProfileInformationCard from '../components/settings/ProfileInformationCard';
import AboutYouCard from '../components/settings/AboutYouCard';
import AccountSecurityCard from '../components/settings/AccountSecurityCard';
import PreferencesCard from '../components/settings/PreferencesCard';
import AccountActionsCard from '../components/settings/AccountActionsCard';
import GeminiApiCard from '../components/settings/GeminiApiCard';
import { getUser, updateUser } from '../services/api';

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
  const [activeTab, setActiveTab] = useState('Profile');
  const [userProfile, setUserProfile] = useState(null);
  const [interests, setInterests] = useState([
    'Data Structures',
    'AI & ML',
    'Web Development',
    'Competitive Programming',
  ]);
  const [security, setSecurity] = useState({
    twoFactorAuth: false,
    activeSessionsCount: 2,
  });
  const [preferences, setPreferences] = useState({
    studyReminders: true,
    emailNotifications: true,
    aiResponseStyle: 'Balanced',
    language: 'English',
  });
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    getUser(1)
      .then((data) => {
        setUserProfile({
          fullName: data.name,
          branch: data.branch || '',
          semester: data.semester || '',
          dateOfBirth: data.dob || '',
          emailAddress: data.email,
          avatarUrl: '',
          bio: data.bio || 'Passionate about problem solving and building cool tech!',
        });
      })
      .catch(console.error);
  }, []);

  const page = {
    title: 'Settings',
    subtitle: 'Manage your account, preferences and app settings.',
  };
  const notifications = { count: 3 };

  const handleProfileChange = (field, value) => {
    setUserProfile((prev) => (prev ? { ...prev, [field]: value } : prev));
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

  const handleSave = async () => {
    if (!userProfile) return;
    try {
      await updateUser(1, {
        name: userProfile.fullName,
        email: userProfile.emailAddress,
        branch: userProfile.branch,
        semester: userProfile.semester,
        dob: userProfile.dateOfBirth || null,
      });
      setSaveMessage('Changes saved successfully.');
      setTimeout(() => setSaveMessage(''), 3000);
    } catch (err) {
      setSaveMessage('Failed to save. Please try again.');
      setTimeout(() => setSaveMessage(''), 3000);
    }
  };

  const showProfileLayout = activeTab === 'Profile';
  const showPreferencesLayout =
    activeTab === 'Preferences' || activeTab === 'Notifications';

  if (!userProfile) {
    return (
      <AppShell activePage="Settings" onNavigate={onNavigate}>
        <div className="p-8">
          <p className="text-slate-400">Loading profile...</p>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell activePage="Settings" onNavigate={onNavigate}>
      <div className="page-padding">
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
              <GeminiApiCard />
              <AccountActionsCard />
            </div>
          </div>
        )}

        {showPreferencesLayout && !showProfileLayout && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 max-w-4xl">
            <PreferencesCard preferences={preferences} onChange={handlePreferenceChange} />
            <GeminiApiCard />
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
