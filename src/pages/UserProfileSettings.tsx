import React, { useState, useRef } from 'react';
import { User } from '../types';
import { Camera, Save, Globe, CheckCircle, Info, Shield, Award } from 'lucide-react';
import { translations, LanguageCode } from '../lib/translations';

interface UserProfileSettingsProps {
  currentUser: User;
  onUpdateCurrentUser: (updatedUser: User) => void;
  currentLanguage: LanguageCode;
  onChangeLanguage: (lang: LanguageCode) => void;
  onSaveProfileApi: (updatedUserData: Partial<User>) => Promise<any>;
}

export default function UserProfileSettings({
  currentUser,
  onUpdateCurrentUser,
  currentLanguage,
  onChangeLanguage,
  onSaveProfileApi
}: UserProfileSettingsProps) {
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email || '');
  const [specialty, setSpecialty] = useState(currentUser.specialty || '');
  const [licenseNumber, setLicenseNumber] = useState(currentUser.licenseNumber || '');
  const [avatar, setAvatar] = useState(currentUser.avatarUrl);
  const [isUploading, setIsUploading] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const dict = translations[currentLanguage] || translations.en;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("Profile picture size exceeds 2MB limit.");
      return;
    }

    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatar(reader.result);
        setIsUploading(false);
      }
    };
    reader.onerror = () => {
      alert("Error reading file");
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveStatus('saving');

    const updatedData: Partial<User> = {
      name,
      email,
      avatarUrl: avatar,
    };

    if (currentUser.role === 'doctor') {
      updatedData.specialty = specialty;
      updatedData.licenseNumber = licenseNumber;
    }

    try {
      await onSaveProfileApi(updatedData);
      onUpdateCurrentUser({
        ...currentUser,
        ...updatedData
      });
      setSaveStatus('success');
      setTimeout(() => setSaveStatus('idle'), 3000);
    } catch (err) {
      console.error(err);
      setSaveStatus('error');
      setTimeout(() => setSaveStatus('idle'), 3500);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm max-w-3xl mx-auto space-y-8 animate-fadeIn">
      {/* Header section with Language Switching */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2">
            <Shield className="w-6 h-6 text-[#0F766E]" /> {dict.profileSettings}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Maintain your verified clinical practitioner identification credentials
          </p>
        </div>

        {/* Global Language selection */}
        <div className="bg-teal-50 border border-teal-100 rounded-xl p-3 flex items-center gap-2 w-full sm:w-auto">
          <Globe className="w-4.5 h-4.5 text-[#0F766E] shrink-0" />
          <div className="flex-1">
            <label className="block text-[9px] font-extrabold text-[#0F766E] uppercase tracking-wider mb-1">
              {dict.language}
            </label>
            <select
              value={currentLanguage}
              onChange={(e) => onChangeLanguage(e.target.value as LanguageCode)}
              className="bg-white border border-teal-200 text-slate-700 py-1 px-2.5 rounded-lg text-xs font-bold focus:outline-[#0F766E]"
            >
              <option value="en">English (UK/US)</option>
              <option value="fr">Français (Cameroon)</option>
              <option value="pcm">West African Pidgin</option>
              <option value="ewo">Ewondo (Grand-Centre)</option>
            </select>
          </div>
        </div>
      </div>

      <form onSubmit={handleSaveProfile} className="space-y-6">
        {/* Avatar Upload block */}
        <div className="flex flex-col sm:flex-row items-center gap-6 bg-slate-50/50 p-5 rounded-2xl border border-slate-205">
          <div className="relative group cursor-pointer" onClick={triggerFileSelect}>
            <img
              src={avatar}
              alt={currentUser.name}
              className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md group-hover:opacity-80 transition-opacity"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="w-6 h-6 text-white" />
            </div>
            {isUploading && (
              <div className="absolute inset-0 bg-white/70 flex items-center justify-center rounded-full">
                <span className="w-5 h-5 border-2 border-[#0F766E] border-t-transparent rounded-full animate-spin"></span>
              </div>
            )}
          </div>

          <div className="text-center sm:text-left space-y-1.5 flex-1 w-full">
            <h4 className="text-sm font-bold text-slate-800">Verified Clinical Avatar Picture</h4>
            <p className="text-xs text-slate-400 leading-normal max-w-md">
              Upload a matching professional biometric format file. Maximum file size 2MB (encoded via Base64 to secure folder database).
            </p>
            <button
              type="button"
              onClick={triggerFileSelect}
              className="mt-1 text-xs font-bold text-[#0F766E] hover:text-teal-800 border border-teal-200 bg-white py-1.5 px-3 rounded-lg hover:shadow-sm transition-all"
            >
              Select Image File
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
          </div>
        </div>

        {/* Input parameters details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 font-sans text-xs">
          <div>
            <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
              Full Legal Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-slate-200 bg-white p-3 rounded-xl font-semibold text-slate-800 focus:outline-[#0F766E] shadow-sm text-xs"
            />
          </div>

          <div>
            <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
              Government Certified Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-slate-200 bg-white p-3 rounded-xl font-semibold text-slate-800 focus:outline-[#0F766E] shadow-sm text-xs"
            />
          </div>

          {currentUser.role === 'doctor' && (
            <>
              <div>
                <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
                  <span className="flex items-center gap-1"><Award className="w-3.5 h-3.5 text-amber-500" /> Medical Specialty</span>
                </label>
                <input
                  type="text"
                  required
                  value={specialty}
                  placeholder="e.g. Pediatrics, Surgery, General Medicine..."
                  onChange={(e) => setSpecialty(e.target.value)}
                  className="w-full border border-slate-200 bg-white p-3 rounded-xl font-semibold text-slate-800 focus:outline-[#0F766E] shadow-sm text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5">
                  National ONMC Registration License Code
                </label>
                <input
                  type="text"
                  required
                  value={licenseNumber}
                  placeholder="e.g. ONMC-2024-XXXXX"
                  onChange={(e) => setLicenseNumber(e.target.value)}
                  className="w-full border border-slate-200 bg-white p-3 rounded-xl font-mono font-bold text-slate-800 focus:outline-[#0F766E] shadow-sm text-xs"
                />
              </div>
            </>
          )}
        </div>

        {/* Informational Warning message */}
        <div className="bg-amber-50 rounded-xl p-4 border border-amber-150 flex gap-2.5 text-xs text-amber-900 leading-normal font-sans">
          <Info className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <strong>Identity Audit Notice:</strong> Updates to clinical credentials undergo direct review under MoH NHRMS guidelines. Any changes will immediately trigger secure ledger events in the National Audit Trails to preserve patient-doctor interaction logs.
          </div>
        </div>

        {/* Form actions and save feedback status */}
        <div className="flex flex-col sm:flex-row items-center gap-4 justify-between border-t border-slate-100 pt-5">
          <div className="flex items-center gap-2">
            {saveStatus === 'saving' && (
              <span className="flex items-center gap-1.5 text-xs text-slate-500 font-bold">
                <span className="w-3.5 h-3.5 border-2 border-[#0F766E] border-t-transparent rounded-full animate-spin"></span>
                Writing updates to secure MongoDB storage...
              </span>
            )}
            {saveStatus === 'success' && (
              <span className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold">
                <CheckCircle className="w-4 h-4" />
                Profile updated successfully. Changes committed!
              </span>
            )}
            {saveStatus === 'error' && (
              <span className="text-xs text-red-500 font-bold">
                Database synchronization failed. Please double check logs.
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={saveStatus === 'saving'}
            className="w-full sm:w-auto bg-[#0F766E] hover:bg-teal-800 text-white font-extrabold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm shadow-[#0F766E]/10"
          >
            <Save className="w-4.5 h-4.5" /> Save Profile Coordinates
          </button>
        </div>
      </form>
    </div>
  );
}
