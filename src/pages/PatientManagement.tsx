import React, { useState } from 'react';
import { 
  Users, UserPlus, Search, Filter, ShieldCheck, Sparkles,
  MapPin, Heart, AlertTriangle, AlertCircle, RefreshCcw, 
  HelpCircle, User
} from 'lucide-react';
import { Patient, User as UserType, MedicalRecord, LabResult, Referral } from '../types';
import PatientProfile from './PatientProfile';

interface PatientManagementProps {
  patients: Patient[];
  onAddPatient: (pat: any) => void;
  onAddVitals: (patientId: string, vitals: any) => void;
  onAddDiagnosis: (record: any) => void;
  onAddReferral: (referral: any) => void;
  onAddTestRequest: (test: any) => void;
  currentUser: UserType;
  records: MedicalRecord[];
  results: LabResult[];
  referrals: Referral[];
}

export default function PatientManagement({
  patients,
  onAddPatient,
  onAddVitals,
  onAddDiagnosis,
  onAddReferral,
  onAddTestRequest,
  currentUser,
  records,
  results,
  referrals
}: PatientManagementProps) {
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  
  // Search and Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [regionFilter, setRegionFilter] = useState('');
  const [bloodFilter, setBloodFilter] = useState('');
  const [triageFilter, setTriageFilter] = useState('');

  // Create Patient Form State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPatName, setNewPatName] = useState('');
  const [newPatUsername, setNewPatUsername] = useState('');
  const [newPatCni, setNewPatCni] = useState('');
  const [newPatGender, setNewPatGender] = useState<'M' | 'F'>('M');
  const [newPatDob, setNewPatDob] = useState('1990-01-01');
  const [newPatPhone, setNewPatPhone] = useState('');
  const [newPatEmail, setNewPatEmail] = useState('');
  const [newPatAddress, setNewPatAddress] = useState('');
  const [newPatRegion, setNewPatRegion] = useState('Centre');
  const [newPatBlood, setNewPatBlood] = useState<'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-'>('O+');
  const [newPatAllergies, setNewPatAllergies] = useState('');
  const [newPatECName, setNewPatECName] = useState('');
  const [newPatECRelation, setNewPatECRelation] = useState('');
  const [newPatECPhone, setNewPatECPhone] = useState('');

  const [createdPatientCredentials, setCreatedPatientCredentials] = useState<{
    name: string;
    username: string;
    password?: string;
  } | null>(null);

  // Find active selected patient object
  const activeSelectedPatient = patients.find(p => p.id === selectedPatientId);

  // Filtering Logic
  const filteredPatients = patients.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (p.cniNumber && p.cniNumber.includes(searchTerm)) ||
                          p.id.includes(searchTerm);
    const matchesRegion = regionFilter ? p.region === regionFilter : true;
    const matchesBlood = bloodFilter ? p.bloodType === bloodFilter : true;
    const matchesTriage = triageFilter ? p.currentTriage === triageFilter : true;

    return matchesSearch && matchesRegion && matchesBlood && matchesTriage;
  });

  const handleEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatName || !newPatPhone) {
      alert("Name and phone number are required!");
      return;
    }

    const preparedAllergies = newPatAllergies 
      ? newPatAllergies.split(',').map(s => s.trim()).filter(Boolean)
      : [];

    const computedUsername = newPatUsername.trim() 
      ? newPatUsername.trim().toLowerCase().replace(/\s+/g, '.')
      : 'patient.' + newPatName.trim().toLowerCase().replace(/[^a-zA-Z0-9]/g, '').replace(/\s+/g, '.');

    const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
    let generatedPassword = 'NHRMS-';
    for (let i = 0; i < 6; i++) {
      generatedPassword += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    onAddPatient({
      cniNumber: newPatCni,
      name: newPatName,
      gender: newPatGender,
      dob: newPatDob,
      phone: newPatPhone,
      email: newPatEmail || `${computedUsername}@example.com`,
      address: newPatAddress,
      region: newPatRegion,
      bloodType: newPatBlood,
      allergies: preparedAllergies,
      emergencyContact: {
        name: newPatECName || 'Spouse',
        relationship: newPatECRelation || 'Spouse',
        phone: newPatECPhone || newPatPhone
      },
      currentTriage: 'GREEN',
      username: computedUsername,
      password: generatedPassword
    });

    setCreatedPatientCredentials({
      name: newPatName,
      username: computedUsername,
      password: generatedPassword
    });

    // Reset Form
    setNewPatName('');
    setNewPatUsername('');
    setNewPatCni('');
    setNewPatPhone('');
    setNewPatEmail('');
    setNewPatAddress('');
    setNewPatAllergies('');
    setNewPatECName('');
    setNewPatECPhone('');
  };

  const handleLocalVitalsAdd = (vitals: any) => {
    if (selectedPatientId) {
      onAddVitals(selectedPatientId, vitals);
    }
  };

  // Render direct profile view if selected
  if (activeSelectedPatient) {
    return (
      <PatientProfile
        patient={activeSelectedPatient}
        onBack={() => setSelectedPatientId(null)}
        currentUserRole={currentUser.role}
        currentUserId={currentUser.id}
        currentUserName={currentUser.name}
        records={records}
        results={results}
        referrals={referrals}
        onAddVitals={handleLocalVitalsAdd}
        onAddDiagnosis={onAddDiagnosis}
        onAddReferral={onAddReferral}
        onAddTestRequest={onAddTestRequest}
      />
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Title & Enroll Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 flex items-center gap-2">
            <Users className="w-6 h-6 text-[#0F766E]" />
            National Patient Wallet Registry
          </h1>
          <p className="text-slate-400 text-xs mt-0.5">Republic of Cameroon Centralized Patient Demographic and Care Directory</p>
        </div>

        {/* Enroll Trigger */}
        {(currentUser.role === 'nurse' || currentUser.role === 'admin' || currentUser.role === 'doctor') && (
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-[#0F766E] hover:bg-teal-800 text-white font-bold py-2.5 px-4 rounded-xl shadow-md transition-all flex items-center gap-1.5 text-xs self-start sm:self-auto"
          >
            <UserPlus className="w-4 h-4" /> Enroll New Patient (CNI)
          </button>
        )}
      </div>

      {/* Advanced search filter panels */}
      <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm text-xs font-sans space-y-3">
        <h4 className="font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
          <Filter className="w-4 h-4 text-[#0F766E]" /> Filter National Archive
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          {/* Search text box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search Name, CNI, or ID ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border border-slate-200 pl-9 pr-3 py-2.5 rounded-lg bg-slate-50 focus:bg-white focus:outline-[#0F766E] font-medium"
            />
          </div>

          {/* Region Filter */}
          <select
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value)}
            className="w-full border border-slate-200 p-2 rounded-lg bg-slate-50 font-semibold"
          >
            <option value="">All Regions of Cameroon</option>
            <optgroup label="Francophone Districts">
              <option value="Centre">Centre (Yaoundé)</option>
              <option value="Littoral">Littoral (Douala)</option>
              <option value="Extreme-Nord">Extreme-Nord (Maroua)</option>
              <option value="Nord">Nord (Garoua)</option>
              <option value="Ouest">Ouest (Bafoussam)</option>
              <option value="Sud">Sud (Ebolowa)</option>
              <option value="Est">Est (Bertoua)</option>
              <option value="Adamaoua">Adamaoua (Ngaoundéré)</option>
            </optgroup>
            <optgroup label="Anglophone Districts">
              <option value="Sud-Ouest">Sud-Ouest (Buea/Limbe)</option>
              <option value="Nord-Ouest">Nord-Ouest (Bamenda)</option>
            </optgroup>
          </select>

          {/* Blood group Filter */}
          <select
            value={bloodFilter}
            onChange={(e) => setBloodFilter(e.target.value)}
            className="w-full border border-slate-200 p-2 rounded-lg bg-slate-50 font-semibold"
          >
            <option value="">All Blood Groups</option>
            <option value="O+">O Rh positive (O+)</option>
            <option value="O-">O Rh negative (O-)</option>
            <option value="A+">A Rh positive (A+)</option>
            <option value="A-">A Rh negative (A-)</option>
            <option value="B+">B Rh positive (B+)</option>
            <option value="B-">B Rh negative (B-)</option>
            <option value="AB+">AB Rh positive (AB+)</option>
            <option value="AB-">AB Rh negative (AB-)</option>
          </select>

          {/* Triage Filter urgency level */}
          <select
            value={triageFilter}
            onChange={(e) => setTriageFilter(e.target.value)}
            className="w-full border border-slate-200 p-2 rounded-lg bg-slate-50 font-semibold text-slate-700"
          >
            <option value="">All Clinical Priorities</option>
            <option value="RED">RED alert (Immediate resuscitation)</option>
            <option value="ORANGE">ORANGE (Urgent care priority)</option>
            <option value="YELLOW">YELLOW (Moderate/Delayed priority)</option>
            <option value="GREEN">GREEN (Non-urgent / standard)</option>
          </select>
        </div>
      </div>

      {/* Grid of registered patients cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPatients.length > 0 ? (
          filteredPatients.map((pat) => {
            const hasVitalsHistory = pat.vitalsHistory && pat.vitalsHistory.length > 0;
            const currentVitals = hasVitalsHistory ? pat.vitalsHistory[0] : null;

            return (
              <div
                key={pat.id}
                onClick={() => setSelectedPatientId(pat.id)}
                className="bg-white border border-slate-200 hover:border-[#0F766E]/50 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between h-48 group font-sans"
              >
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-slate-800 text-sm group-hover:text-[#0F766E] transition-colors">{pat.name}</h3>
                    <span className={`px-2 py-0.5 text-[8px] font-extrabold uppercase rounded border ${
                      pat.currentTriage === 'RED' 
                        ? 'bg-red-50 border-red-200 text-red-700 animate-pulse' 
                        : pat.currentTriage === 'ORANGE'
                        ? 'bg-orange-50 border-orange-200 text-orange-700'
                        : pat.currentTriage === 'YELLOW'
                        ? 'bg-yellow-50 border-yellow-250 text-yellow-800'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    }`}>
                      {pat.currentTriage || 'GREEN'}
                    </span>
                  </div>

                  <p className="text-[10px] text-slate-400 font-mono mt-1">
                    ID: {pat.id} • CNI: {pat.cniNumber || 'N/A'}
                  </p>

                  <div className="flex gap-2 mt-3.5 flex-wrap">
                    <span className="text-[9px] bg-slate-50 border border-slate-150 px-2 py-0.5 rounded flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-450" /> {pat.region} Region
                    </span>
                    <span className="text-[9px] bg-red-50 border border-red-100 text-red-800 px-2 py-0.5 rounded flex items-center gap-1 font-bold">
                      <Heart className="w-3.5 h-3.5" /> Blood Group {pat.bloodType}
                    </span>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-2 flex justify-between items-center text-[10px] text-slate-500">
                  <span>
                    Vitals: {currentVitals 
                      ? `${currentVitals.temperature}°C • BP ${currentVitals.bpSystolic}/${currentVitals.bpDiastolic}`
                      : 'No readings recorded'}
                  </span>
                  <span className="text-[#0F766E] font-bold group-hover:underline">View Profile</span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-1 md:col-span-3 py-10 bg-white border border-slate-200 rounded-2xl text-center space-y-2">
            <AlertCircle className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="text-slate-500 text-xs font-semibold">No registered patient cards match the query filter.</p>
            <button 
              onClick={() => {
                setSearchTerm('');
                setRegionFilter('');
                setBloodFilter('');
                setTriageFilter('');
              }}
              className="text-[#0F766E] text-xs font-bold hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* ENROLL MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-[#0B1F3A]/60 flex items-start sm:items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-2xl max-h-[90vh] sm:max-h-[85vh] flex flex-col my-auto relative overflow-hidden">
            <div className="p-5 pb-3 border-b border-slate-150 shrink-0">
              <h3 className="text-base sm:text-lg font-bold text-slate-800 flex items-center gap-1.5">
                <UserPlus className="w-5 h-5 text-[#0F766E]" />
                Enroll Cameroon Citizen Demographic Card
              </h3>
            </div>

            <div className="flex-grow overflow-y-auto p-5 sm:p-6">
              {createdPatientCredentials ? (
                <div className="space-y-5 py-2 animate-fadeIn">
                <div className="flex items-start gap-2.5 bg-emerald-50 border border-emerald-200 text-emerald-950 p-4 rounded-xl">
                  <Sparkles className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 animate-pulse" />
                  <div>
                    <h4 className="font-extrabold text-sm text-emerald-800">✓ Patient Demographic Card & Login Active!</h4>
                    <p className="text-[11px] text-emerald-700 font-medium">The patient can now log into NHRMS immediately using the single-use system credentials below.</p>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 max-w-md mx-auto shadow-sm">
                  <div className="flex justify-between text-[11px] border-b border-white pb-1.5 font-bold">
                    <span className="text-slate-450 font-medium font-mono">PATIENT NAME:</span>
                    <span className="text-slate-800">{createdPatientCredentials.name}</span>
                  </div>
                  <div className="flex justify-between text-[11px] border-b border-white pb-1.5 font-bold">
                    <span className="text-slate-450 font-medium font-mono">ROLE:</span>
                    <span className="text-emerald-700 font-extrabold uppercase text-[9px] tracking-wider">PATIENT</span>
                  </div>
                  <div className="flex justify-between text-[11px] border-b border-white pb-1.5 font-bold">
                    <span className="text-slate-450 font-medium font-mono">LOGIN USERNAME:</span>
                    <span className="text-[#0F766E] font-mono">{createdPatientCredentials.username}</span>
                  </div>
                  <div className="flex justify-between text-[11px] font-bold">
                    <span className="text-slate-455 font-medium font-mono">AUTO-GENERATED PASSKEY:</span>
                    <span className="text-rose-600 font-mono bg-rose-50 px-2.5 py-0.5 rounded border border-rose-100 font-black tracking-widest text-xs">{createdPatientCredentials.password}</span>
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-slate-150">
                  <button
                    type="button"
                    onClick={() => {
                      setCreatedPatientCredentials(null);
                      setShowAddModal(false);
                    }}
                    className="bg-[#0f766e] text-white py-2.5 px-6 rounded font-bold hover:bg-teal-800 h-10 flex items-center justify-center text-xs"
                  >
                    Close & Return to Registry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleEnrollSubmit} className="space-y-4 text-xs font-sans mt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Full Citizen Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ndjodo Marie Claire"
                      value={newPatName}
                      onChange={(e) => setNewPatName(e.target.value)}
                      className="w-full border border-slate-200 p-2.5 rounded focus:outline-[#0F766E] font-medium bg-slate-50/50"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">National ID Card Number (CNI)</label>
                    <input
                      type="text"
                      placeholder="CNI 109XXXXXXXX"
                      value={newPatCni}
                      onChange={(e) => setNewPatCni(e.target.value)}
                      className="w-full border border-slate-200 p-2.5 rounded focus:outline-[#0F766E] font-mono bg-slate-50/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Gender *</label>
                    <select
                      value={newPatGender}
                      onChange={(e) => setNewPatGender(e.target.value as any)}
                      className="w-full border border-slate-200 p-2 rounded bg-slate-50/50 font-semibold"
                    >
                      <option value="M">Male (M)</option>
                      <option value="F">Female (F)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Date of Birth *</label>
                    <input
                      type="date"
                      required
                      value={newPatDob}
                      onChange={(e) => setNewPatDob(e.target.value)}
                      className="w-full border border-slate-200 p-1.5 rounded font-medium bg-slate-50/50"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Blood Type *</label>
                    <select
                      value={newPatBlood}
                      onChange={(e) => setNewPatBlood(e.target.value as any)}
                      className="w-full border border-slate-200 p-2 rounded bg-slate-50/50 font-semibold"
                    >
                      <option value="O+">O+ positive</option>
                      <option value="O-">O- negative</option>
                      <option value="A+">A+ positive</option>
                      <option value="A-">A- negative</option>
                      <option value="B+">B+ positive</option>
                      <option value="B-">B- negative</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Administrative Region *</label>
                    <select
                      value={newPatRegion}
                      onChange={(e) => setNewPatRegion(e.target.value)}
                      className="w-full border border-slate-200 p-2 rounded bg-slate-50/50 font-semibold"
                    >
                      <option value="Centre">Centre (Yaoundé)</option>
                      <option value="Littoral">Littoral (Douala)</option>
                      <option value="Extreme-Nord">Extreme-Nord (Maroua)</option>
                      <option value="Sud-Ouest">Sud-Ouest (Buea)</option>
                      <option value="Nord-Ouest">Nord-Ouest (Bamenda)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Contact Phone Number *</label>
                    <input
                      type="text"
                      required
                      placeholder="+237 6XX XX XX XX"
                      value={newPatPhone}
                      onChange={(e) => setNewPatPhone(e.target.value)}
                      className="w-full border border-slate-200 p-2.5 rounded focus:outline-[#0F766E] font-mono bg-slate-50/50"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="name@gmail.com"
                      value={newPatEmail}
                      onChange={(e) => setNewPatEmail(e.target.value)}
                      className="w-full border border-slate-200 p-2.5 rounded focus:outline-[#0F766E] bg-slate-50/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Physical Address (Quarter / Street)</label>
                    <input
                      type="text"
                      placeholder="Bastos, Yaoundé"
                      value={newPatAddress}
                      onChange={(e) => setNewPatAddress(e.target.value)}
                      className="w-full border border-slate-200 p-2.5 rounded focus:outline-[#0F766E] bg-slate-50/50"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Allergies (comma separated list)</label>
                    <input
                      type="text"
                      placeholder="Penicillin, Sulfa drugs, Aspirin..."
                      value={newPatAllergies}
                      onChange={(e) => setNewPatAllergies(e.target.value)}
                      className="w-full border border-slate-200 p-2.5 rounded focus:outline-[#0F766E] bg-slate-50/50"
                    />
                  </div>
                </div>

                {/* Account Credentials Settings */}
                <div className="bg-teal-50/40 p-4 rounded-xl space-y-2.5 border border-[#0F766E]/20">
                  <h4 className="font-bold text-[#0F766E] text-xs flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-[#0F766E]" /> Secure Patient Login Credentials
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Target Account Username (Optional custom entry)</label>
                      <input
                        type="text"
                        placeholder="e.g. claire.ndjodo"
                        value={newPatUsername}
                        onChange={(e) => setNewPatUsername(e.target.value.toLowerCase().replace(/\s+/g, ''))}
                        className="w-full border border-slate-200 p-2 rounded bg-white font-mono placeholder:font-sans focus:outline-[#0F766E]"
                      />
                      <span className="text-[9px] text-slate-400 block mt-1">If blank, the system auto-resolves a clean moniker derived from the citizen's name.</span>
                    </div>
                    <div className="flex items-center">
                      <p className="text-[9px] text-teal-800 italic font-semibold leading-relaxed">
                        🔒 **Direct Passkey Generation**: Upon registration, NHRMS automatically generates a robust, secure password linked to this portal username, which will unlock full citizen access.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Emergency Contact */}
                <div className="bg-slate-50 p-4 rounded-xl space-y-3.5 border border-slate-150">
                  <h4 className="font-bold text-[#0B1F3A] text-xs">Emergency Family Contact Points</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Contact Full Name</label>
                      <input
                        type="text"
                        placeholder="Family contact spouse"
                        value={newPatECName}
                        onChange={(e) => setNewPatECName(e.target.value)}
                        className="w-full border border-slate-200 p-2 rounded bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Relationship</label>
                      <input
                        type="text"
                        placeholder="Spouse, Mother, Father..."
                        value={newPatECRelation}
                        onChange={(e) => setNewPatECRelation(e.target.value)}
                        className="w-full border border-slate-200 p-2 rounded bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Contact Phone</label>
                      <input
                        type="text"
                        placeholder="+237 Mobile"
                        value={newPatECPhone}
                        onChange={(e) => setNewPatECPhone(e.target.value)}
                        className="w-full border border-slate-200 p-2 rounded bg-white font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t border-slate-150">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="border border-slate-200 py-2.5 px-4 rounded font-bold hover:bg-slate-50 text-slate-500"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-[#0f766e] text-white py-2.5 px-6 rounded font-bold ml-1 hover:bg-teal-800"
                  >
                    Confirm Registration
                  </button>
                </div>
              </form>
            )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
