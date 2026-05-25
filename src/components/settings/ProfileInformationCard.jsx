import { Pencil } from 'lucide-react';
import { SettingsInput, SettingsSelect } from './SettingsField';

const BRANCH_OPTIONS = [
  'Computer Science Engineering',
  'Information Technology',
  'Electronics Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
];

const SEMESTER_OPTIONS = [
  '1st Semester',
  '2nd Semester',
  '3rd Semester',
  '4th Semester',
  '5th Semester',
  '6th Semester',
  '7th Semester',
  '8th Semester',
];

function getInitials(name) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function ProfileInformationCard({ profile, onChange, onSave }) {
  return (
    <div className="bg-[#0d1222]/40 backdrop-blur-md border border-slate-800/60 rounded-2xl p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-white">Profile Information</h2>
        <p className="text-sm text-slate-500 mt-1">
          Update your personal details and academic information.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-6 mb-6 pb-6 border-b border-slate-800/40">
        <div className="flex flex-col items-center sm:items-start">
          <div className="relative">
            {profile.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={profile.fullName}
                className="w-24 h-24 rounded-full object-cover border-2 border-slate-700"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#6366f1] to-[#5b21b6] flex items-center justify-center text-2xl font-bold text-white border-2 border-slate-700">
                {getInitials(profile.fullName)}
              </div>
            )}
            <button
              type="button"
              className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#4f46e5] flex items-center justify-center border-2 border-[#0d1222] hover:bg-[#4338ca] transition-colors"
              aria-label="Edit photo"
            >
              <Pencil className="w-3.5 h-3.5 text-white" />
            </button>
          </div>
          <button
            type="button"
            className="text-sm text-[#a855f7] hover:text-[#c084fc] mt-3 font-medium transition-colors"
          >
            Change Photo
          </button>
          <p className="text-[10px] text-slate-500 mt-1 text-center sm:text-left">
            JPG, PNG or GIF. Max 2MB.
          </p>
        </div>

        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SettingsInput
            label="Full Name"
            value={profile.fullName}
            onChange={(v) => onChange('fullName', v)}
          />
          <SettingsSelect
            label="Branch"
            value={profile.branch}
            onChange={(v) => onChange('branch', v)}
            options={BRANCH_OPTIONS}
          />
          <SettingsSelect
            label="Semester"
            value={profile.semester}
            onChange={(v) => onChange('semester', v)}
            options={SEMESTER_OPTIONS}
          />
          <SettingsInput
            label="Date of Birth"
            type="date"
            value={profile.dateOfBirth}
            onChange={(v) => onChange('dateOfBirth', v)}
          />
          <div className="sm:col-span-2">
            <SettingsInput
              label="Email Address"
              value={profile.emailAddress}
              onChange={(v) => onChange('emailAddress', v)}
              disabled
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onSave}
          className="px-6 py-2.5 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white text-sm font-medium transition-colors"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
