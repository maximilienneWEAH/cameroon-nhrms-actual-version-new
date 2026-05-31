import React, { useState } from 'react';
import { 
  Heart, Calendar, Activity, AlertTriangle, 
  Plus, Users, FileText, FileSpreadsheet, ArrowLeft,
  ActivitySquare, TrendingUp, ShieldCheck, Thermometer,
  Stethoscope, Send, Phone, ClipboardCheck, Tag
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Patient, MedicalRecord, LabResult, Appointment, Referral, UserRole } from '../types';

interface PatientProfileProps {
  patient: Patient;
  onBack: () => void;
  currentUserRole: UserRole;
  currentUserId: string;
  currentUserName: string;
  records: MedicalRecord[];
  results: LabResult[];
  referrals: Referral[];
  onAddVitals: (vitals: any) => void;
  onAddDiagnosis: (record: any) => void;
  onAddReferral: (referral: any) => void;
  onAddTestRequest: (test: any) => void;
}

export default function PatientProfile({
  patient,
  onBack,
  currentUserRole,
  currentUserId,
  currentUserName,
  records,
  results,
  referrals,
  onAddVitals,
  onAddDiagnosis,
  onAddReferral,
  onAddTestRequest
}: PatientProfileProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'vitals' | 'records' | 'labs' | 'referrals'>('overview');
  
  // Vitals form state
  const [bpSystolic, setBpSystolic] = useState('120');
  const [bpDiastolic, setBpDiastolic] = useState('80');
  const [temperature, setTemperature] = useState('37');
  const [oxygenSaturation, setOxygenSaturation] = useState('98');
  const [pulseRate, setPulseRate] = useState('75');

  // Diagnostic record form state
  const [diagnosis, setDiagnosis] = useState('');
  const [notes, setNotes] = useState('');
  const [prescription, setPrescription] = useState('');
  const [plan, setPlan] = useState('');

  // Referral form state
  const [targetFacility, setTargetFacility] = useState('fac-2');
  const [referralReason, setReferralReason] = useState('');

  // Lab test form state
  const [testType, setTestType] = useState('Malaria Blood Smear (Giemsa Stain)');

  // Filter lists for this specific patient
  const patientRecords = records.filter(r => r.patientId === patient.id);
  const patientResults = results.filter(r => r.patientId === patient.id);
  const patientReferrals = referrals.filter(r => r.patientId === patient.id);

  // Parse chart data for Recharts
  const chartData = [...(patient.vitalsHistory || [])].reverse().map(v => ({
    name: new Date(v.recordedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    temperature: Number(v.temperature),
    systolic: Number(v.bpSystolic),
    diastolic: Number(v.bpDiastolic),
    oxygen: Number(v.oxygenSaturation),
    pulse: Number(v.pulseRate)
  }));

  const handleVitalsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddVitals({
      bpSystolic: Number(bpSystolic),
      bpDiastolic: Number(bpDiastolic),
      temperature: Number(temperature),
      oxygenSaturation: Number(oxygenSaturation),
      pulseRate: Number(pulseRate),
      recordedBy: currentUserName,
    });
    setBpSystolic('120');
    setBpDiastolic('80');
    setTemperature('37');
    setOxygenSaturation('98');
    setPulseRate('75');
    alert("New Vitals logged successfully! System triage updated.");
  };

  const handleDiagnosisSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!diagnosis || !notes) return alert("Diagnosis title and clinical notes are required.");
    onAddDiagnosis({
      patientId: patient.id,
      patientName: patient.name,
      doctorId: currentUserId,
      doctorName: currentUserName,
      facilityId: 'fac-1',
      facilityName: 'Yaoundé Central Hospital',
      diagnosis,
      clinicalNotes: notes,
      prescription,
      treatmentPlan: plan
    });
    setDiagnosis('');
    setNotes('');
    setPrescription('');
    setPlan('');
    alert("Diagnosis written & and committed to patient health ledger!");
  };

  const handleReferralSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!referralReason) return alert("Reason is required.");
    
    const facilitiesList: Record<string, string> = {
      'fac-1': 'Yaoundé Central Hospital',
      'fac-2': 'Laquintinie Hospital Douala',
      'fac-3': 'Bamenda Regional Hospital',
      'fac-5': 'Maroua Regional Hospital'
    };

    onAddReferral({
      patientId: patient.id,
      patientName: patient.name,
      referredByDoctorId: currentUserId,
      referredByDoctorName: currentUserName,
      sourceFacilityId: 'fac-1',
      sourceFacilityName: 'Yaoundé Central Hospital',
      targetFacilityId: targetFacility,
      targetFacilityName: facilitiesList[targetFacility] || 'Referral Partner Clinic',
      clinicalReason: referralReason
    });
    setReferralReason('');
    alert("Patient outpatient transfer referred. Track live status under 'Referrals List'.");
  };

  const handleLabRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddTestRequest({
      patientId: patient.id,
      patientName: patient.name,
      requestedByDoctorId: currentUserId,
      requestedByDoctorName: currentUserName,
      testType: testType,
      laboratoryTechnicianId: 'usr-3',
      laboratoryTechnicianName: 'Tech. Amadou Fofana',
      resultDetails: 'Pending laboratory analysis and slide mounting...',
      status: 'Normal'
    });
    alert("Specialized Pathology requisition dispatched to Central Laboratory Fofana.");
  };

  return (
    <div className="space-y-6">
      {/* Header and profile overview card */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <button 
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#0F766E] border border-slate-200 bg-white shadow-sm py-2 px-3 rounded-lg w-fit transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> Back to National Database
        </button>
        <span className="text-xs text-slate-400 font-mono">National Patient ID: {patient.id}</span>
      </div>

      <div className="bg-white border border-slate-250 rounded-2xl p-6 shadow-sm grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1 flex flex-col items-center text-center space-y-3.5 border-r border-slate-100 pr-1 md:pr-4">
          <div className="bg-[#0F766E]/10 p-5 rounded-full text-[#0F766E]">
            <Users className="w-10 h-10" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">{patient.name}</h2>
            <span className={`px-2.5 py-0.5 text-[9px] font-extrabold uppercase rounded-full shadow-sm border ${
              patient.currentTriage === 'RED' 
                ? 'bg-red-50 border-red-200 text-red-700 font-extrabold' 
                : patient.currentTriage === 'ORANGE'
                ? 'bg-orange-50 border-orange-200 text-orange-700'
                : patient.currentTriage === 'YELLOW'
                ? 'bg-yellow-50 border-yellow-200 text-yellow-800'
                : 'bg-emerald-50 border-emerald-200 text-emerald-850'
            }`}>
              Triage: {patient.currentTriage || 'GREEN'}
            </span>
          </div>

          <table className="text-xs text-left w-full space-y-1">
            <tbody>
              <tr>
                <td className="text-slate-400 py-1 font-semibold">Gender:</td>
                <td className="text-slate-700 py-1 font-bold">{patient.gender === 'M' ? 'Male' : 'Female'}</td>
              </tr>
              <tr>
                <td className="text-slate-400 py-1 font-semibold">DoB / Age:</td>
                <td className="text-slate-700 py-1 font-bold">{patient.dob}</td>
              </tr>
              <tr>
                <td className="text-slate-400 py-1 font-semibold">Blood Class:</td>
                <td className="text-slate-755 font-bold py-1 text-red-650">{patient.bloodType}</td>
              </tr>
              <tr>
                <td className="text-slate-400 py-1 font-semibold">CNI Card ID:</td>
                <td className="text-slate-700 py-1 font-mono">{patient.cniNumber || 'N/A'}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="md:col-span-3 space-y-4">
          <div className="border-b border-slate-200 pb-3">
            <h3 className="text-sm font-bold text-slate-800">Cameroon Patient Digital Wallet Summary</h3>
            <p className="text-xs text-slate-400 mt-0.5">Republic of Cameroon Public Health Security Infrastructure</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
            <div className="bg-slate-50 border border-slate-150 p-3.5 rounded-xl space-y-1.5">
              <span className="font-bold text-slate-800 flex items-center gap-1.5">
                <AlertTriangle className="w-4.5 h-4.5 text-amber-500" /> Allergies
              </span>
              <div className="flex flex-wrap gap-1">
                {patient.allergies.length > 0 ? (
                  patient.allergies.map((a, idx) => (
                    <span key={idx} className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded text-[10px] font-bold">
                      {a}
                    </span>
                  ))
                ) : (
                  <span className="text-slate-400 italic">No allergies listed</span>
                )}
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-150 p-3.5 rounded-xl space-y-1.5">
              <span className="font-bold text-slate-800 flex items-center gap-1.5">
                <Phone className="w-4.5 h-4.5 text-[#0F766E]" /> Emergency Contact
              </span>
              <p className="text-slate-700 font-semibold">{patient.emergencyContact?.name} ({patient.emergencyContact?.relationship})</p>
              <p className="text-slate-500 font-mono font-medium">{patient.emergencyContact?.phone}</p>
            </div>
          </div>

          <div className="text-xs space-y-1.5 bg-teal-50/40 border border-teal-100 p-3.5 rounded-xl text-teal-900 leading-normal">
            <div><strong>Registered Location:</strong> {patient.address}, {patient.region} Region • <strong>Mobile Contact:</strong> {patient.phone}</div>
            {patient.username && (
              <div className="pt-1.5 border-t border-teal-100/50 flex flex-wrap items-center gap-2">
                <span className="bg-teal-700 text-white px-2 py-0.5 rounded text-[9px] font-black tracking-wider uppercase">PORTAL AUTHENTICATED</span>
                <span className="text-slate-600 font-medium">Username: <strong className="font-mono text-[#0F766E]">@{patient.username}</strong></span>
                {patient.password && (
                  <span className="text-slate-500 font-medium"> • Generated Passkey: <span className="font-mono text-rose-600 bg-rose-50 border border-rose-100 rounded px-1.5 py-0.5 font-black">{patient.password}</span></span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="bg-white border border-slate-200 rounded-xl p-1 shadow-sm flex font-sans text-xs gap-1">
        {([
          { id: 'overview', name: 'Overview & Vitals Chart' },
          { id: 'vitals', name: 'Nurse Vitals Entry' },
          { id: 'records', name: 'Clinical Diagnoses Log' },
          { id: 'labs', name: 'Microbiology Pathology' },
          { id: 'referrals', name: 'Outpatient Transfers' }
        ] as const).map((t) => {
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex-1 text-center py-2 px-1 rounded-lg font-bold transition-all ${
                isActive
                  ? 'bg-[#0F766E] text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {t.name}
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
        
        {/* TAB 1: OVERVIEW & CHART */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 border-b border-slate-100 pb-3">
              <div>
                <h4 className="font-bold text-slate-800 text-sm flex items-center gap-1">
                  <TrendingUp className="w-4.5 h-4.5 text-[#0F766E]" /> Vitals Analytics Trajectory
                </h4>
                <p className="text-[11px] text-slate-400">Chronological telemetry checks uploaded from Cameroon field nursing staff</p>
              </div>
              <span className="text-[9px] bg-[#0B1F3A] text-white px-2 py-0.5 rounded font-bold font-mono">Live Session logs: {chartData.length}</span>
            </div>

            {chartData.length > 0 ? (
              <div className="h-64 font-sans text-xs">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorPulse" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#f8fafc' }} />
                    <Area type="monotone" dataKey="temperature" name="Temp (°C)" stroke="#ef4444" fillOpacity={1} fill="url(#colorTemp)" />
                    <Area type="monotone" dataKey="pulse" name="Pulse (bpm)" stroke="#3b82f6" fillOpacity={1} fill="url(#colorPulse)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="py-8 text-center text-slate-400 italic text-xs">
                No vitals readings on record. Please execute vitals intake under the entry tab.
              </div>
            )}

            {/* Current Metrics summary list */}
            <div>
              <h5 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-3">Recorded Patient Telemetry Feed</h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {patient.vitalsHistory?.map((v, idx) => (
                  <div key={idx} className="border border-slate-150 p-4 rounded-xl space-y-2 text-xs">
                    <div className="flex justify-between border-b border-slate-100 pb-1 text-slate-500">
                      <span className="font-semibold text-[10px]">Record #{idx + 1}</span>
                      <span className="font-mono text-[10px]">{new Date(v.recordedAt).toLocaleString()}</span>
                    </div>
                    <div className="grid grid-cols-5 text-center gap-1 font-sans">
                      <div className="bg-slate-50 p-1.5 rounded">
                        <span className="text-[9px] text-slate-400 block font-bold uppercase">BP (Sys)</span>
                        <span className="font-bold text-slate-800">{v.bpSystolic}</span>
                      </div>
                      <div className="bg-slate-50 p-1.5 rounded">
                        <span className="text-[9px] text-slate-400 block font-bold uppercase">BP (Dia)</span>
                        <span className="font-bold text-slate-800">{v.bpDiastolic}</span>
                      </div>
                      <div className="bg-red-50 p-1.5 rounded text-red-700">
                        <span className="text-[9px] text-red-500 block font-bold uppercase">Temp</span>
                        <span className="font-bold">{v.temperature}°C</span>
                      </div>
                      <div className="bg-blue-50 p-1.5 rounded text-blue-700">
                        <span className="text-[9px] text-blue-500 block font-bold uppercase">SpO2</span>
                        <span className="font-bold">{v.oxygenSaturation}%</span>
                      </div>
                      <div className="bg-indigo-50 p-1.5 rounded text-indigo-700">
                        <span className="text-[9px] text-indigo-500 block font-bold uppercase">Pulse</span>
                        <span className="font-bold">{v.pulseRate}</span>
                      </div>
                    </div>
                    <div className="text-[10px] text-slate-400 pt-1 text-right">
                      Intake by: <strong className="text-slate-600">{v.recordedBy}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: NURSE VITALS FORM */}
        {activeTab === 'vitals' && (
          <div className="space-y-4">
            <div className="border-b border-slate-100 pb-2">
              <h4 className="font-bold text-slate-800 text-sm flex items-center gap-1">
                <Thermometer className="w-4.5 h-4.5 text-[#0F766E]" /> Intake Diagnostic Metrics
              </h4>
              <p className="text-[11px] text-slate-400">Record fresh telemetry metrics to adjust triage severity parameters.</p>
            </div>

            {currentUserRole === 'nurse' || currentUserRole === 'doctor' || currentUserRole === 'admin' ? (
              <form onSubmit={handleVitalsSubmit} className="grid grid-cols-2 sm:grid-cols-5 gap-4 items-end text-xs font-sans">
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Blood Pres. Systolic</label>
                  <input 
                    type="number" required value={bpSystolic} onChange={(e) => setBpSystolic(e.target.value)}
                    className="w-full border border-slate-200 p-2 rounded focus:outline-[#0F766E]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Blood Pres. Diastolic</label>
                  <input 
                    type="number" required value={bpDiastolic} onChange={(e) => setBpDiastolic(e.target.value)}
                    className="w-full border border-slate-200 p-2 rounded focus:outline-[#0F766E]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Temp (Celsius)</label>
                  <input 
                    type="number" step="0.1" required value={temperature} onChange={(e) => setTemperature(e.target.value)}
                    className="w-full border border-slate-200 p-2 rounded focus:outline-[#0F766E]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Pulse (bpm)</label>
                  <input 
                    type="number" required value={pulseRate} onChange={(e) => setPulseRate(e.target.value)}
                    className="w-full border border-slate-200 p-2 rounded focus:outline-[#0F766E]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Oxygen Sat SpO2 (%)</label>
                  <input 
                    type="number" required value={oxygenSaturation} onChange={(e) => setOxygenSaturation(e.target.value)}
                    className="w-full border border-slate-200 p-2 rounded focus:outline-[#0F766E]"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <button 
                    type="submit"
                    className="w-full bg-[#0F766E] hover:bg-teal-800 text-white font-bold py-2.5 px-3 rounded flex items-center justify-center gap-1 shadow-sm transition-all text-xs"
                  >
                    <Plus className="w-4 h-4" /> Save Vitals
                  </button>
                </div>
              </form>
            ) : (
              <div className="bg-amber-50 text-amber-800 p-4 rounded-xl text-xs flex gap-2 border border-amber-200">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>You are currently simulating client access. Nurse Vitals logs can only be saved by registered Clinical Personnel (Nurse/Doctor/Admin).</span>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: DOCTOR DIAGNOSIS RECORDS */}
        {activeTab === 'records' && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-2">
              <h4 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                <FileText className="w-5 h-5 text-[#0F766E]" /> Patient Diagnoses Records Archive
              </h4>
              <p className="text-[11px] text-slate-400 font-sans">Official committed clinical observations issued under MINSANTE guidance</p>
            </div>

            {/* Existing Records */}
            <div className="space-y-4">
              {patientRecords.length > 0 ? (
                patientRecords.map((r) => (
                  <div key={r.id} className="border border-slate-200 rounded-xl p-5 shadow-sm space-y-3 text-xs bg-slate-50/20">
                    <div className="flex justify-between items-start border-b border-slate-100 pb-2">
                      <div>
                        <h5 className="font-extrabold text-slate-900 text-sm">{r.diagnosis}</h5>
                        <p className="text-[10px] text-slate-400 mt-0.5">By {r.doctorName} • {r.facilityName}</p>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">{new Date(r.createdAt).toLocaleDateString()}</span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <strong className="block text-slate-500 text-[10px] uppercase font-bold">Clinical Diagnosis Notes:</strong>
                        <p className="text-slate-700 leading-normal bg-white p-2.5 rounded-lg border border-slate-100 mt-1">{r.clinicalNotes}</p>
                      </div>
                      <div className="space-y-2">
                        <div>
                          <strong className="block text-slate-500 text-[10px] uppercase font-bold">Prescription:</strong>
                          <p className="text-emerald-805 bg-emerald-50/50 p-2.5 rounded-lg font-mono text-xs border border-emerald-100 mt-1">{r.prescription}</p>
                        </div>
                        <div>
                          <strong className="block text-slate-500 text-[10px] uppercase font-bold">Treatment Plan:</strong>
                          <p className="text-slate-650 bg-slate-100/50 p-2.5 rounded-lg mt-1">{r.treatmentPlan}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-slate-400 italic text-xs">
                  No medical clinical entries on record for this patient card.
                </div>
              )}
            </div>

            {/* Doctor diagnosis writing form */}
            {(currentUserRole === 'doctor' || currentUserRole === 'admin') ? (
              <form onSubmit={handleDiagnosisSubmit} className="bg-slate-50/60 border border-slate-200 p-5 rounded-2xl space-y-4 text-xs font-sans">
                <h5 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1">
                  <Stethoscope className="w-4 h-4 text-[#0F766E]" /> Add New Encounter Diagnosis Record
                </h5>

                <div className="grid grid-cols-1 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Primary Diagnosis Title</label>
                    <input 
                      type="text" required placeholder="e.g. Uncomplicated Malaria falciparum, Bacterial infection..."
                      value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)}
                      className="w-full border border-slate-200 p-2.5 rounded focus:outline-[#0F766E] font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Clinical Observation Notes</label>
                    <textarea 
                      required rows={3} placeholder="Record clinical observations, triage response indicators, symptoms, and diagnostic parameters..."
                      value={notes} onChange={(e) => setNotes(e.target.value)}
                      className="w-full border border-slate-200 p-2.5 rounded focus:outline-[#0F766E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Prescription Details</label>
                    <textarea 
                      rows={2} placeholder="Artesunate tabs... paracetamol, dosage timetables..."
                      value={prescription} onChange={(e) => setPrescription(e.target.value)}
                      className="w-full border border-slate-200 p-2.5 rounded focus:outline-[#0F766E]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Treatment / Outpatient Plan</label>
                    <textarea 
                      rows={2} placeholder="Drink water, review at clinic in 3 days..."
                      value={plan} onChange={(e) => setPlan(e.target.value)}
                      className="w-full border border-slate-200 p-2.5 rounded focus:outline-[#0F766E]"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="bg-[#0B1F3A] hover:bg-slate-900 text-white font-bold py-2.5 px-4 rounded shadow-sm transition-all text-xs"
                >
                  Write Diagnosis to Ledger
                </button>
              </form>
            ) : (
              <div className="bg-slate-50 text-slate-500 p-4 rounded-xl text-xs flex gap-2 border border-slate-200">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>You are logged in as a {currentUserRole}. Only registered Medical Doctors (Dr) or Admins can append clinical diagnoses to Cameroon health registers.</span>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: LABORATORY PATHOLOGY SLIDES */}
        {activeTab === 'labs' && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-2 flex justify-between items-center">
              <div>
                <h4 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                  <ClipboardCheck className="w-5 h-5 text-[#0F766E]" /> Laboratory Test Pathology
                </h4>
                <p className="text-[11px] text-slate-400 font-sans">Slide diagnostics, stains and molecular analysis linking patients with laboratory</p>
              </div>
            </div>

            <div className="space-y-4">
              {patientResults.length > 0 ? (
                patientResults.map((r) => (
                  <div key={r.id} className="border border-slate-200 rounded-xl p-5 shadow-sm space-y-3 bg-slate-50/20 text-xs">
                    <div className="flex justify-between items-start border-b border-slate-100 pb-2">
                      <div>
                        <h5 className="font-bold text-slate-950 text-sm">{r.testType}</h5>
                        <p className="text-[10px] text-slate-400 mt-0.5">Technician: {r.laboratoryTechnicianName}</p>
                      </div>
                      <div>
                        <span className={`px-2 py-0.5 text-[9px] font-extrabold rounded-full uppercase border ${
                          r.status === 'Critical' 
                            ? 'bg-red-50 border-red-250 text-red-700 animate-pulse' 
                            : r.status === 'Abnormal'
                            ? 'bg-amber-50 border-amber-200 text-amber-700'
                            : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        }`}>
                          {r.status}
                        </span>
                        <span className="block text-[9px] text-slate-400 text-right mt-1 font-mono">
                          {new Date(r.createdAt).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-sans text-xs">
                      <div className="md:col-span-2 space-y-2">
                        <strong className="block text-slate-500 text-[10px] uppercase font-bold">Biochemical Assay Result Details</strong>
                        <p className="bg-white p-3 rounded-xl border border-slate-150 leading-relaxed text-slate-700 italic">"{r.resultDetails}"</p>
                        <p className="text-[10px] text-slate-400">Authorized diagnostic order initiated by: <strong>{r.requestedByDoctorName}</strong></p>
                      </div>
                      
                      {r.attachmentUrl && (
                        <div>
                          <strong className="block text-slate-500 text-[10px] uppercase font-bold mb-1.5">Slides / Microscopic Imaging</strong>
                          <img 
                            src={r.attachmentUrl} 
                            alt="Lab slide view" 
                            className="rounded-lg h-24 w-full object-cover border border-slate-200"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-slate-400 italic text-xs">
                  No pathological laboratory results logged.
                </div>
              )}
            </div>

            {/* Doctor pathology request form */}
            {currentUserRole === 'doctor' && (
              <form onSubmit={handleLabRequestSubmit} className="bg-slate-50/60 border border-slate-200 p-5 rounded-2xl space-y-4 text-xs font-sans">
                <h5 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1">
                  <Send className="w-4 h-4 text-[#0F766E]" /> Dispatched Lab Assay Requisition
                </h5>
                <div className="flex flex-col sm:flex-row gap-4 items-end">
                  <div className="flex-1">
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Select Laboratory Diagnostic Test</label>
                    <select
                      value={testType}
                      onChange={(e) => setTestType(e.target.value)}
                      className="w-full border border-slate-200 p-2.5 rounded font-medium focus:outline-[#0F766E]"
                    >
                      <option value="Malaria Blood Smear (Giemsa Stain)">Malaria Blood Smear (Giemsa Stain)</option>
                      <option value="Cholera Rapid Diagnostics (Vibrio cholerae Antigen)">Cholera Rapid Diagnostics (Vibrio cholerae Antigen)</option>
                      <option value="HIV-1/2 Viral Load Amplification">HIV-1/2 Viral Load Amplification</option>
                      <option value="Epithelial Sputum Acid-fast Smear for TB">Epithelial Sputum Acid-fast Smear for TB</option>
                      <option value="Complete Blood Count (CBC) and Platelets">Complete Blood Count (CBC) and Platelets</option>
                    </select>
                  </div>
                  <button 
                    type="submit"
                    className="bg-[#0F766E] hover:bg-teal-800 text-white font-bold py-2.5 px-4 rounded w-full sm:w-auto text-xs"
                  >
                    Dispatch Lab Order
                  </button>
                </div>
                <p className="text-[10px] text-slate-400">
                  *This sends direct tasking to Tech. Amadou Fofana in the pathology loop. Result flags will trigger critical colors in triage dashboard automatically.
                </p>
              </form>
            )}
          </div>
        )}

        {/* TAB 5: REFERRALS */}
        {activeTab === 'referrals' && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-2">
              <h4 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                <Tag className="w-4.5 h-4.5 text-[#0F766E]" /> Outpatient Inter-Facility Referral Sorter
              </h4>
              <p className="text-[11px] text-slate-400 font-sans">Secure transfer validation tracking patients between regional and national hospitals</p>
            </div>

            <div className="space-y-4">
              {patientReferrals.length > 0 ? (
                patientReferrals.map((r) => (
                  <div key={r.id} className="border border-slate-200 rounded-xl p-4 shadow-sm bg-slate-50/20 text-xs space-y-2">
                    <div className="flex justify-between items-start border-b border-slate-100 pb-1.5">
                      <div>
                        <p className="font-bold text-slate-950">From: {r.sourceFacilityName} ➡ To: {r.targetFacilityName}</p>
                        <p className="text-[10px] text-slate-400">Dispatched by: {r.referredByDoctorName}</p>
                      </div>
                      <span className={`px-2 py-0.5 text-[9px] font-bold rounded uppercase ${
                        r.status === 'Pending' 
                          ? 'bg-amber-100 text-amber-800' 
                          : r.status === 'Accepted'
                          ? 'bg-blue-100 text-blue-800'
                          : r.status === 'Completed'
                          ? 'bg-emerald-105 text-emerald-800'
                          : 'bg-red-101 text-red-800'
                      }`}>
                        {r.status}
                      </span>
                    </div>
                    <p className="text-slate-650 italic italic text-xs bg-white p-2.5 rounded-lg border border-slate-100">"{r.clinicalReason}"</p>
                    <p className="text-[10px] text-slate-400 text-right mt-1">Registry created on: {new Date(r.createdAt).toLocaleDateString()}</p>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-slate-400 italic text-xs">
                  No outgoing outpatient referrals found for this patient profile.
                </div>
              )}
            </div>

            {/* Referral Form */}
            {currentUserRole === 'doctor' && (
              <form onSubmit={handleReferralSubmit} className="bg-[#F4F7FA] border border-slate-200 p-5 rounded-2xl space-y-4 text-xs font-sans">
                <h5 className="font-bold text-[#0B1F3A] text-xs uppercase tracking-wider">Deploy Inter-Hospital Referral Pathway</h5>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                  <div className="md:col-span-1">
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Select Target Facility</label>
                    <select
                      value={targetFacility}
                      onChange={(e) => setTargetFacility(e.target.value)}
                      className="w-full border border-slate-200 p-2 rounded focus:outline-[#0F766E] font-semibold bg-white"
                    >
                      <option value="fac-2">Laquintinie Hospital Douala (Littoral)</option>
                      <option value="fac-3">Bamenda Regional Hospital (Nord-Ouest)</option>
                      <option value="fac-5">Maroua Regional Hospital (Extreme-Nord)</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Reason for Referral Transfer</label>
                    <input 
                      type="text" required placeholder="Specify clinical reason, specialist consultation requirements..."
                      value={referralReason} onChange={(e) => setReferralReason(e.target.value)}
                      className="w-full border border-slate-200 p-2 rounded focus:outline-[#0F766E] bg-white font-medium"
                    />
                  </div>
                </div>
                <button 
                  type="submit"
                  className="bg-[#0B1F3A] hover:bg-slate-900 text-white font-bold py-2.5 px-4 rounded shadow-sm text-xs"
                >
                  Confirm Referral Transfer
                </button>
              </form>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
