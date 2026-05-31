import React, { useState } from 'react';
import { 
  ShieldCheck, UserCheck, KeyRound, AlertCircle, Sparkles, Building2, 
  ArrowRight, CheckCircle, Info, Shield, HelpCircle, FileText, Activity, Stethoscope 
} from 'lucide-react';
import { UserRole, User } from '../types';
// @ts-ignore
import healthImg from '../assets/images/health_illustration_1780169828681.png';

interface LoginProps {
  onLoginSuccess: (user: User) => void;
  availableUsers: User[];
}

export default function Login({ onLoginSuccess, availableUsers }: LoginProps) {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole>('doctor');
  
  // Custom credential inputs for typed authentication
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  
  // Custom Registration entries
  const [customUsername, setCustomUsername] = useState('');
  const [customName, setCustomName] = useState('');
  const [customEmail, setCustomEmail] = useState('');
  const [customFacility, setCustomFacility] = useState('fac-1');
  const [clinicLicense, setClinicLicense] = useState('');
  const [clinicSpecialty, setClinicSpecialty] = useState('');
  
  const [infoMessage, setInfoMessage] = useState('');
  const [errorText, setErrorText] = useState('');
  const [showDemoCredentials, setShowDemoCredentials] = useState(false);
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [recoveredUser, setRecoveredUser] = useState<User | null>(null);

  // Filter preset available medical staff based on selected role
  const presetUsersInRole = availableUsers.filter(u => u.role === selectedRole);

  const handleCredentialsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');
    setInfoMessage('');

    if (!usernameInput.trim()) {
      setErrorText('Please enter your registered clinical portal username.');
      return;
    }

    const cleanedUsername = usernameInput.trim().toLowerCase();
    
    // Authenticate matching user in dataset
    const matchedUser = availableUsers.find(
      u => u.username.toLowerCase() === cleanedUsername && u.role === selectedRole
    );

    if (matchedUser) {
      const requiredPassword = matchedUser.password || 'minsante123';
      if (passwordInput !== requiredPassword) {
        setErrorText(`Access Denied: The authorized system password you input is incorrect.`);
        return;
      }
      onLoginSuccess(matchedUser);
    } else {
      // Allow dynamic onboarding or fallback if they typed custom name, 
      // but otherwise recommend selecting/typing a correct username
      const generalMatchedUser = availableUsers.find(u => u.username.toLowerCase() === cleanedUsername);
      if (generalMatchedUser) {
        setErrorText(`Username exists but is registered as a ${generalMatchedUser.role.replace('_', ' ').toUpperCase()}. Please switch the role tab above or correct your credentials.`);
      } else {
        setErrorText(`No secure credentials match "${usernameInput}" under the ${selectedRole.replace('_', ' ').toUpperCase()} registry. Click 'Show Preseeded Profiles' below to autofill.`);
      }
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');
    setInfoMessage('');

    if (!customUsername || !customName || !customEmail) {
      setErrorText('Please specify a username, full name, and valid clinical email.');
      return;
    }

    const newUser: User = {
      id: `usr-${Date.now()}`,
      username: customUsername.toLowerCase().trim().replace(/\s+/g, '.'),
      name: customName.trim(),
      role: selectedRole,
      facilityId: customFacility,
      email: customEmail.trim(),
      specialty: clinicSpecialty || undefined,
      licenseNumber: clinicLicense || undefined,
      avatarUrl: `https://images.unsplash.com/${selectedRole === 'doctor' || selectedRole === 'lab_tech' ? 'photo-1622253692010-333f2da6031d' : 'photo-1594824813573-246434de83fb'}?auto=format&fit=crop&q=80&w=200`
    };

    onLoginSuccess(newUser);
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');
    setInfoMessage('');
    if (!recoveryEmail.trim()) {
      setErrorText('Please enter your registered clinical email.');
      return;
    }
    const matched = availableUsers.find(u => u.email?.toLowerCase().trim() === recoveryEmail.toLowerCase().trim());
    if (matched) {
      setRecoveredUser(matched);
      setInfoMessage(`✓ Security Recovery Success! A secure NHRMS key reinitialization ticket has been generated for ${matched.name}. Look at the mock email console trace below!`);
    } else {
      setRecoveredUser(null);
      setErrorText(`No registered credentials found matching the corporate email "${recoveryEmail}".`);
    }
  };

  // Helper helper function to quickly autofill demo users
  const triggerAutofill = (user: User) => {
    setUsernameInput(user.username);
    setPasswordInput(user.password || 'minsante123');
    setSelectedRole(user.role);
    setInfoMessage(`Autofilled preseeded credentials for ${user.name}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      
      {/* LEFT COLUMN: Landing Page Presentation with Custom Generated Illustration */}
      <div className="relative md:w-1/2 lg:w-7/12 bg-[#0B1F3A] overflow-hidden flex flex-col justify-between p-8 lg:p-12 text-white">
        
        {/* Subtle geometric grid background overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F766E]/30 via-transparent to-black/60 pointer-events-none z-0"></div>
        <div className="absolute -left-16 -top-16 w-80 h-80 rounded-full bg-[#0F766E]/15 blur-3xl"></div>
        <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-[#0F766E]/10 blur-3xl"></div>

        {/* Top Header Section */}
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-3">
            <div className="bg-[#0F766E] p-2.5 rounded-xl border border-teal-400/20 shadow-md">
              <ShieldCheck className="w-6 h-6 text-emerald-300 animate-pulse" />
            </div>
            <div>
              <p className="text-[10px] tracking-widest font-mono font-black text-teal-400 uppercase">REPUBLIC OF CAMEROON</p>
              <h1 className="text-sm font-extrabold text-white tracking-wider font-sans leading-tight">MINISTRY OF PUBLIC HEALTH — MINSANTE</h1>
            </div>
          </div>
          
          <div className="h-px bg-white/10 w-full"></div>
        </div>

        {/* Main Landing Page Hero Intro */}
        <div className="relative z-10 my-8 lg:my-12 space-y-6">
          <div className="space-y-3">
            <span className="text-[9px] bg-teal-800/85 text-teal-300 font-bold px-3 py-1 rounded-full border border-teal-700/60 font-mono tracking-widest uppercase">
              NHRMS Unified National Portal
            </span>
            <h2 className="text-3xl lg:text-4xl font-black tracking-tight text-white leading-tight">
              National Health Records <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 font-extrabold">
                Management System
              </span>
            </h2>
            <p className="text-xs text-slate-300 max-w-lg leading-relaxed font-normal">
              A cryptographically secured patient care router and clinical dashboard, integrated under ONMC medical licenses to standardize diagnostic tracking and outbreak responses.
            </p>
          </div>

          {/* Core Feature Badges */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 pt-3">
            <div className="bg-white/5 border border-white/10 p-3 rounded-xl flex items-start gap-2.5">
              <FileText className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-[11px] font-bold text-white">Central EHR</h4>
                <p className="text-[10px] text-slate-400">Secure digital medical files registry</p>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 p-3 rounded-xl flex items-start gap-2.5">
              <Activity className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-[11px] font-bold text-white">Dynamic Vitals</h4>
                <p className="text-[10px] text-slate-400">Integrated patient sorting & triage</p>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 p-3 rounded-xl flex items-start gap-2.5 col-span-2 lg:col-span-1">
              <Stethoscope className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-[11px] font-bold text-white">Gemini Care</h4>
                <p className="text-[10px] text-slate-400">AI-assisted diagnosis support</p>
              </div>
            </div>
          </div>

          {/* Beautiful Medical Illustration generated via AI */}
          <div className="mt-8 border border-white/10 p-1 bg-white/5 rounded-2xl overflow-hidden shadow-2xl relative group">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60 z-10 transition-opacity"></div>
            <img 
              src={healthImg} 
              alt="Cameroon Health Practitioners Reviewing Digital Medical Records" 
              className="w-full h-auto max-h-[280px] object-cover rounded-xl transition duration-700 ease-in-out group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-3 left-3 right-3 z-20 flex justify-between items-center bg-black/45 backdrop-blur-md px-3.5 py-2.5 rounded-lg border border-white/10">
              <span className="text-[10px] text-slate-200 font-medium">Secured Node Connection: Yaoundé Core</span>
              <span className="text-[9px] bg-emerald-500/20 text-emerald-300 font-extrabold px-2 py-0.5 rounded uppercase tracking-wide">Active</span>
            </div>
          </div>
        </div>

        {/* Bottom Trust Marks / Stats Section */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10 text-slate-400 text-[10px] font-mono leading-relaxed">
          <span>AUTHORIZED BY THE ORDER OF CAMEROON PHYSICIANS (ONMC)</span>
          <span>© 2026 REPUBLIQUE DU CAMEROUN</span>
        </div>

      </div>

      {/* RIGHT COLUMN: Splendid Login Credentials Interface */}
      <div className="md:w-1/2 lg:w-5/12 flex flex-col justify-between bg-white relative">
        
        {/* Subtle background pattern */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F4F7FA]/40 to-transparent pointer-events-none"></div>

        {/* Top Spacer or helper bar */}
        <div className="p-4 border-b border-slate-100 flex justify-between items-center relative z-10">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
            <Shield className="w-3.5 h-3.5 text-[#0F766E]" />
            SECURE TERMINAL NODE
          </span>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] text-emerald-700 font-bold font-mono">ONLINE</span>
          </div>
        </div>

        {/* Centered Login Box */}
        <div className="flex-1 flex items-center justify-center p-6 lg:p-10 relative z-10">
          <div className="w-full max-w-sm space-y-6">
            
            {/* Logo / Header description */}
            <div className="space-y-2 text-center md:text-left">
              <h2 className="text-xl font-black text-[#0B1F3A] uppercase tracking-wide">
                Staff Credentials Portal
              </h2>
              <p className="text-xs text-slate-500 font-normal leading-relaxed">
                Connect using your MINSANTE government username identifier to initialize your facility role view.
              </p>
            </div>

            {/* Error notifications */}
            {errorText && (
              <div className="bg-rose-50 border border-rose-100 text-rose-800 p-3.5 rounded-xl flex gap-2.5 text-xs font-medium animate-shake">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                <span>{errorText}</span>
              </div>
            )}

            {/* Success notifications */}
            {infoMessage && (
              <div className="bg-teal-50 border border-teal-150 text-teal-900 p-3.5 rounded-xl flex gap-2.5 text-xs font-semibold">
                <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-[#0F766E] animate-pulse" />
                <span>{infoMessage}</span>
              </div>
            )}

            {/* Core conditional forms */}
            {mode === 'login' ? (
              <form onSubmit={handleCredentialsSubmit} className="space-y-5">
                
                {/* 1. ROLE TABS SELECTOR */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-wider flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-[#0F766E]" />
                    1. Select System Role View
                  </label>
                  
                  <div className="grid grid-cols-3 gap-1">
                    {(['doctor', 'nurse', 'lab_tech', 'patient', 'moh', 'admin'] as UserRole[]).map((r) => {
                      const isActive = selectedRole === r;
                      return (
                        <button
                          key={r}
                          type="button"
                          onClick={() => {
                            setSelectedRole(r);
                            setUsernameInput('');
                          }}
                          className={`text-[9px] capitalize py-2 px-1 rounded-lg border-2 transition-all font-bold tracking-wide ${
                            isActive
                              ? 'bg-[#0f766e]/5 border-[#0F766E] text-[#0F766E] shadow-sm font-black'
                              : 'bg-white border-slate-150 text-slate-500 hover:bg-slate-50 hover:border-slate-350'
                          }`}
                        >
                          {r === 'moh' ? 'Govt Node' : r.replace('_', ' ')}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. USERNAME & PIN CREDENTIAL FIELDS */}
                <div className="space-y-3.5">
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-wider">
                      2. Clinical Portal Username
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder="e.g. dr.nkolo"
                        value={usernameInput}
                        onChange={(e) => setUsernameInput(e.target.value)}
                        className="w-full text-xs font-semibold bg-slate-50/50 hover:bg-slate-50 border border-slate-205 py-2.5 px-3.5 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E] transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-450 uppercase tracking-wider">
                      <span>3. Authorized Passkey / Pin</span>
                      <span className="text-[#0F766E] hover:underline cursor-pointer lowercase font-medium" onClick={() => setMode('forgot')}>
                        Request secure recovery
                      </span>
                    </div>
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      className="w-full text-xs font-mono bg-slate-50/50 hover:bg-slate-50 border border-slate-205 py-2.5 px-3.5 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E] transition-all"
                    />
                  </div>
                </div>

                {/* LOG IN TRIGGER BUTTON */}
                <button
                  type="submit"
                  className="w-full bg-[#0B1F3A] hover:bg-slate-900 text-white font-bold py-3 px-4 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5 focus:outline-none text-xs"
                >
                  <KeyRound className="w-4 h-4 text-emerald-400" />
                  Mount Medical Dashboard View
                </button>

                {/* DEMO PROFILER EXPANSION BLOCK FOR RAPID TESTING */}
                <div className="bg-slate-100 p-3 rounded-2xl border border-slate-200 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase font-bold text-slate-450 tracking-wider flex items-center gap-1">
                      <HelpCircle className="w-3.5 h-3.5 text-[#0F766E]" />
                      Demo Sandbox Panel
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowDemoCredentials(!showDemoCredentials)}
                      className="text-[10px] text-[#0F766E] font-black underline hover:text-teal-950 px-2 py-0.5 rounded transition-all"
                    >
                      {showDemoCredentials ? 'Dismiss list' : 'View mock accounts'}
                    </button>
                  </div>
                  
                  {showDemoCredentials && (
                    <div className="mt-2.5 space-y-1.5 pt-2 border-t border-slate-200">
                      <p className="text-[10px] text-slate-500">Tap to instantly fill credentials for the current role:</p>
                      
                      {presetUsersInRole.length > 0 ? (
                        <div className="space-y-1">
                          {presetUsersInRole.map((u) => (
                            <button
                              key={u.id}
                              type="button"
                              onClick={() => triggerAutofill(u)}
                              className="w-full text-left p-2 rounded-lg bg-white border border-slate-201 hover:bg-emerald-50 hover:border-emerald-300 transition-all flex items-center justify-between"
                            >
                              <div>
                                <span className="font-extrabold text-slate-800 text-[10px] block">{u.name}</span>
                                <span className="text-[9px] text-slate-400 font-mono">Username: {u.username} • Pass: {u.password || 'minsante123'}</span>
                              </div>
                              <ArrowRight className="w-3 h-3 text-[#0F766E]" />
                            </button>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[10px] text-amber-700 italic">No preseeded users in this role view. Registered below to test!</p>
                      )}
                    </div>
                  )}
                </div>

                {/* Sub Options Toggle */}
                <div className="flex justify-end items-center text-[11px] font-bold text-[#0F766E] pt-2 border-t border-slate-100">
                  <button type="button" onClick={() => setMode('forgot')} className="hover:underline text-slate-500">
                    Forgot Key PIN?
                  </button>
                </div>

              </form>
            ) : (
              <form onSubmit={handleForgot} className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-sm font-black text-[#0B1F3A] flex items-center gap-1 uppercase">
                    Authorized Password Recovery
                  </h3>
                  <p className="text-slate-500 text-xs leading-normal font-sans">
                    Enact secure system restore instructions. Provide your registered professional email to reinitialize the clinical login access PIN.
                  </p>
                </div>

                {infoMessage && (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-xl text-[10px] leading-normal font-sans">
                    {infoMessage}
                  </div>
                )}
                {errorText && (
                  <div className="bg-red-50 border border-red-200 text-red-800 p-3 rounded-xl text-[10px] leading-normal font-sans">
                    {errorText}
                  </div>
                )}

                <div>
                  <label className="block text-[9px] font-bold text-slate-455 uppercase mb-1">Certified Corporate Email</label>
                  <input
                    type="email"
                    required
                    value={recoveryEmail}
                    onChange={(e) => {
                      setRecoveryEmail(e.target.value);
                      setErrorText('');
                      setInfoMessage('');
                    }}
                    placeholder="e.g. jp.nkolo@health.gov.cm"
                    className="w-full text-xs border border-slate-205 p-3 rounded-lg focus:outline-[#0F766E]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#0B1F3A] hover:bg-slate-900 text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow"
                >
                  Request security recovery token
                </button>

                {recoveredUser && (
                  <div className="bg-slate-900 border border-emerald-500/30 text-[#10B981] p-3.5 rounded-xl space-y-2 text-left font-mono text-[10px] mt-2 shadow-inner">
                    <p className="text-[#A7F3D0] border-b border-[#10B981]/20 pb-1 font-bold flex items-center gap-1">✉ SECURE EMAIL ROUTER SIMULATOR</p>
                    <p><strong>To:</strong> {recoveredUser.email}</p>
                    <p><strong>Subject:</strong> [NHRMS Security Core] PIN & Key Recovery</p>
                    <p className="text-slate-300">Hello {recoveredUser.name},</p>
                    <p className="text-slate-350 text-[10px]">Under Ministry guidelines, we have reinitialized your access key:</p>
                    <div className="bg-slate-950 p-2.5 rounded text-amber-400 font-bold border border-slate-800 space-y-1 text-xs">
                      <p>• Account Username: <span className="text-white">{recoveredUser.username}</span></p>
                      <p>• Recovered Key PIN: <span className="text-emerald-400 font-bold">{recoveredUser.password || 'minsante123'}</span></p>
                      <p>• Associated Role: {recoveredUser.role.toUpperCase()}</p>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setRecoveryEmail('');
                    setRecoveredUser(null);
                    setErrorText('');
                    setInfoMessage('');
                  }}
                  className="w-full text-center hover:underline text-slate-500 font-extrabold text-[10px]"
                >
                  Return to login selection
                </button>
              </form>
            )}

          </div>
        </div>

        {/* Unified Bottom Footer details */}
        <div className="bg-slate-50 p-4 border-t border-slate-150 text-center text-[9px] text-slate-400 font-mono tracking-wider flex items-center justify-center gap-1.5">
          <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
          SYSTEM METRIC STATUS SECURED • NHRMS INTEL v4.1 • CAMEROON CLOUD INTERFACES
        </div>

      </div>

    </div>
  );
}
