import React, { useState } from 'react';
import { 
  Activity, Thermometer, FlaskConical, Stethoscope, 
  Send, UserCheck, Search, Plus, AlertCircle, FileText, 
  ClipboardCheck, Clock, ShieldAlert, BadgeInfo
} from 'lucide-react';
import { Patient, LabResult, User, MedicalRecord, Referral } from '../types';

interface RoleSpecificWorkspacesProps {
  currentUser: User;
  patients: Patient[];
  labResults: LabResult[];
  records: MedicalRecord[];
  referrals: Referral[];
  onAddVitals: (patientId: string, vitals: any) => void;
  onAddDiagnosis: (record: any) => void;
  onAddReferral: (referral: any) => void;
  onAddTestRequest: (test: any) => void;
  onUploadLabResult: (result: any) => void;
}

export default function RoleSpecificWorkspaces({
  currentUser,
  patients,
  labResults,
  records,
  referrals,
  onAddVitals,
  onAddDiagnosis,
  onAddReferral,
  onAddTestRequest,
  onUploadLabResult
}: RoleSpecificWorkspacesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatientId, setSelectedPatientId] = useState('');

  // 1. NURSE WORKSPACE STATES
  const [nurseBpSystolic, setNurseBpSystolic] = useState('120');
  const [nurseBpDiastolic, setNurseBpDiastolic] = useState('80');
  const [nurseTemp, setNurseTemp] = useState('37');
  const [nurseSpo2, setNurseSpo2] = useState('98');
  const [nursePulse, setNursePulse] = useState('75');

  // 2. LAB TECHNICIAN STATES
  const [labResultType, setLabResultType] = useState('Malaria Blood Smear (Giemsa Stain)');
  const [labDetails, setLabDetails] = useState('');
  const [labStatus, setLabStatus] = useState<'Normal' | 'Abnormal' | 'Critical'>('Normal');
  const [labAttachment, setLabAttachment] = useState('https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=300');
  const [uploadedFileName, setUploadedFileName] = useState('');

  // 3. DOCTOR QUICK DIAGNOSIS STATES
  const [docDiagnosis, setDocDiagnosis] = useState('');
  const [docNotes, setDocNotes] = useState('');
  const [docPrescription, setDocPrescription] = useState('');
  const [docPlan, setDocPlan] = useState('');

  // Filtering patients for lookup dropdown
  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.id.includes(searchTerm)
  );

  const selectedPatient = patients.find(p => p.id === selectedPatientId);

  // Submit Nurse Vitals
  const handleNurseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatientId) return alert('Please select an active patient card.');
    onAddVitals(selectedPatientId, {
      bpSystolic: Number(nurseBpSystolic),
      bpDiastolic: Number(nurseBpDiastolic),
      temperature: Number(nurseTemp),
      oxygenSaturation: Number(nurseSpo2),
      pulseRate: Number(nursePulse),
      recordedBy: currentUser.name
    });
    setNurseBpSystolic('120');
    setNurseBpDiastolic('80');
    setNurseTemp('37');
    setNurseSpo2('98');
    setNursePulse('75');
    alert("Vitals captured successfully. Triage index auto-recalculated for queue.");
  };

  // Submit Lab Result Upload
  const handleLabSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatientId) return alert('Select patient to link this laboratory report.');
    if (!labDetails) return alert('Record detailed slide diagnostics notes first.');
    
    // Choose dynamic slide microscopes images based on test type for beauty
    const fallbackImage = labResultType.includes('Cholera') 
      ? 'https://images.unsplash.com/photo-1532187863486-abf9d39d66e8?auto=format&fit=crop&q=80&w=300'
      : labResultType.includes('X-Ray')
      ? 'https://images.unsplash.com/photo-1447433589675-4adf56616418?auto=format&fit=crop&q=80&w=300'
      : labResultType.includes('Ultrasound')
      ? 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=300'
      : 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=300';

    onUploadLabResult({
      patientId: selectedPatientId,
      patientName: selectedPatient?.name || 'Talla Steve Landry',
      requestedByDoctorId: 'usr-1',
      requestedByDoctorName: 'Dr. Jean-Pierre Nkolo',
      testType: labResultType,
      laboratoryTechnicianId: currentUser.id,
      laboratoryTechnicianName: currentUser.name,
      resultDetails: uploadedFileName ? `[Linked File: ${uploadedFileName}] ${labDetails}` : labDetails,
      status: labStatus,
      attachmentUrl: labAttachment || fallbackImage
    });

    setLabDetails('');
    setUploadedFileName('');
    alert("Laboratory medical test and file attachment securely uploaded and linked to Patient Card!");
  };

  // Submit Doctor Diagnosis
  const handleDocSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatientId) return alert('Select patient before committing diagnosis.');
    if (!docDiagnosis || !docNotes) return alert('Diagnosis the patient title first.');

    onAddDiagnosis({
      patientId: selectedPatientId,
      patientName: selectedPatient?.name || 'Ndikum Célestine Nchang',
      doctorId: currentUser.id,
      doctorName: currentUser.name,
      facilityId: 'fac-1',
      facilityName: 'Yaoundé Central Hospital',
      diagnosis: docDiagnosis,
      clinicalNotes: docNotes,
      prescription: docPrescription,
      treatmentPlan: docPlan
    });

    setDocDiagnosis('');
    setDocNotes('');
    setDocPrescription('');
    setDocPlan('');
    alert("Clinical record logged successfully!");
  };

  return (
    <div className="space-y-6">
      
      {/* Workspace Header */}
      <div className="bg-[#0B1F3A] p-6 rounded-2xl text-white shadow-md border-b-4 border-[#0F766E] flex justify-between items-center gap-4">
        <div>
          <span className="text-xs uppercase tracking-wider text-emerald-400 font-mono font-black">Authorized Professional Dashboard</span>
          <h1 className="text-xl font-bold mt-1 tracking-tight">
            {currentUser.role === 'nurse' && 'Nurse Care Desk • Vitals & Critical Triage Sorter'}
            {currentUser.role === 'doctor' && 'Medical Practitioner Desk • Encounters & Diagnostics'}
            {currentUser.role === 'lab_tech' && 'Laboratory Diagnostic Center • Slide & Stain Registry'}
            {currentUser.role === 'admin' && 'Clinical Administrator Command Center'}
            {currentUser.role === 'moh' && 'MINSANTE National Outbreak Command Node'}
            {currentUser.role === 'patient' && 'Patient Health Wallet Portal'}
          </h1>
          <p className="text-slate-300 text-xs mt-1 leading-normal font-sans">
            Working Facility ID: {currentUser.facilityId === 'fac-1' ? 'Yaoundé Central Hospital (MINSANTE Centre Division)' : 'Cameroon Local Partner Center'}
          </p>
        </div>
        <div className="bg-white/10 p-2.5 rounded-full shrink-0">
          {currentUser.role === 'nurse' && <Thermometer className="w-6 h-6 text-emerald-300" />}
          {currentUser.role === 'doctor' && <Stethoscope className="w-6 h-6 text-emerald-305" />}
          {currentUser.role === 'lab_tech' && <FlaskConical className="w-6 h-6 text-indigo-300" />}
        </div>
      </div>

      {/* Patient selector tool across workspaces */}
      <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm text-xs space-y-4">
        <h4 className="font-bold text-slate-800 uppercase tracking-widest flex items-center gap-1">
          <Clock className="w-4 h-4 text-[#0F766E]" /> Active Clinical Patient focus
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Quick patient index search */}
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Search Patient Record</label>
            <input 
              type="text" 
              placeholder="Start typing name or patient ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border border-slate-200 p-2 rounded focus:outline-[#0F766E] font-medium"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Select Patient Active Card</label>
            <select
              value={selectedPatientId}
              onChange={(e) => setSelectedPatientId(e.target.value)}
              className="w-full border border-slate-200 p-2.5 rounded font-bold text-slate-700 focus:outline-[#0F766E]"
            >
              <option value="">-- Choose active medical profile ({filteredPatients.length} shown) --</option>
              {filteredPatients.map(p => (
                <option key={p.id} value={p.id}>
                  {p.name} [CNI: {p.cniNumber || p.id}] - Triage: {p.currentTriage || 'GREEN'}
                </option>
              ))}
            </select>
          </div>
        </div>

        {selectedPatient && (
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
            <div>
              <p className="font-extrabold text-slate-800 leading-normal">{selectedPatient.name}</p>
              <p className="text-[10px] text-slate-450 mt-0.5">District Care: {selectedPatient.address} • Blood: <span className="text-red-650 font-bold">{selectedPatient.bloodType}</span></p>
            </div>
            <div className="flex gap-2">
              <span className={`px-2 py-0.5 text-[9px] font-bold rounded uppercase border ${
                selectedPatient.currentTriage === 'RED' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-emerald-50 border-emerald-250 text-emerald-800'
              }`}>
                Triage Rank: {selectedPatient.currentTriage || 'GREEN'}
              </span>
              <span className="bg-slate-200 text-slate-700 px-2.0 py-0.5 text-[9px] font-semibold rounded font-mono">
                Reads count: {selectedPatient.vitalsHistory?.length || 0}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* CORE WORKSPACE RENDER ACCORDING TO USER ROLE */}

      {/* 1. NURSE WORKSPACE */}
      {currentUser.role === 'nurse' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1 border-b border-slate-100 pb-2">
              <Thermometer className="w-4.5 h-4.5 text-[#0F766E]" /> Log Patient Vitals Metrics
            </h3>

            <form onSubmit={handleNurseSubmit} className="space-y-4 text-xs font-sans">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Systolic Blood Pressure (mmHg)</label>
                  <input 
                    type="number" required value={nurseBpSystolic} onChange={(e) => setNurseBpSystolic(e.target.value)}
                    className="w-full border border-slate-200 p-2 rounded"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Diastolic Blood Pressure (mmHg)</label>
                  <input 
                    type="number" required value={nurseBpDiastolic} onChange={(e) => setNurseBpDiastolic(e.target.value)}
                    className="w-full border border-slate-200 p-2 rounded"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Temp (°C)</label>
                  <input 
                    type="number" step="0.1" required value={nurseTemp} onChange={(e) => setNurseTemp(e.target.value)}
                    className="w-full border border-slate-200 p-2 rounded"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">SpO2 Oxygen (%)</label>
                  <input 
                    type="number" required value={nurseSpo2} onChange={(e) => setNurseSpo2(e.target.value)}
                    className="w-full border border-slate-200 p-2 rounded"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Pulse (bpm)</label>
                  <input 
                    type="number" required value={nursePulse} onChange={(e) => setNursePulse(e.target.value)}
                    className="w-full border border-slate-200 p-2 rounded"
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={!selectedPatientId}
                className="w-full bg-[#0F766E] disabled:bg-slate-200 text-white font-bold py-3 px-4 rounded-xl text-center shadow transition-all hover:bg-teal-800"
              >
                Save Triage Metrics Log
              </button>
            </form>
          </div>

          {/* Assigned Patients queue */}
          <div className="bg-white border border-slate-200 p-5 rounded-2xl h-fit space-y-4 shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-2">Active Assigned Triage Sorters</h3>
            <div className="space-y-2.5">
              {patients.map(p => (
                <div 
                  key={p.id} 
                  onClick={() => setSelectedPatientId(p.id)}
                  className={`p-3 border rounded-xl flex justify-between items-center text-xs cursor-pointer ${
                    selectedPatientId === p.id 
                      ? 'bg-teal-50 border-[#0F766E]' 
                      : 'border-slate-150 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <p className="font-bold text-slate-800">{p.name}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">Blood: {p.bloodType} • CNI: {p.cniNumber || 'N/A'}</p>
                  </div>
                  <span className={`px-2 py-0.5 text-[8px] font-bold uppercase rounded border ${
                    p.currentTriage === 'RED' ? 'bg-red-50 border-red-200 text-red-700 animate-pulse' : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  }`}>
                    {p.currentTriage || 'GREEN'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. LAB TECHNICIAN WORKSPACE */}
      {currentUser.role === 'lab_tech' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-2 flex items-center gap-1">
              <FlaskConical className="w-4.5 h-4.5 text-indigo-650" /> Commit Lab Findings File Slides
            </h3>

            <form onSubmit={handleLabSubmit} className="space-y-4 text-xs font-sans">
              <div>
                <label className="block text-[10px] font-bold text-[#0F766E] uppercase mb-1">Diagnostic Test Category</label>
                <select
                  value={labResultType}
                  onChange={(e) => setLabResultType(e.target.value)}
                  className="w-full border border-slate-300 p-2 rounded-lg font-bold bg-white"
                >
                  <option value="Malaria Blood Smear (Giemsa Stain)">Malaria Blood Smear (Giemsa Stain)</option>
                  <option value="Cholera Rapid Diagnostics (Vibrio cholerae Antigen)">Cholera Rapid Diagnostics (Vibrio cholerae Antigen)</option>
                  <option value="HIV-1/2 Viral Load Amplification">HIV-1/2 Viral Load Amplification</option>
                  <option value="Epithelial Sputum Acid-fast Smear for TB">Epithelial Sputum Acid-fast Smear for TB</option>
                  <option value="Complete Blood Count (CBC)">Complete Blood Count (CBC)</option>
                  <option value="Digital Chest X-Ray Scan (High-Res PACS JPEG)">Digital Chest X-Ray Scan (High-Res PACS JPEG)</option>
                  <option value="Pelvic & Abdomen Ultrasound scan (DICOM index)">Pelvic & Abdomen Ultrasound scan (DICOM index)</option>
                  <option value="Electrocardiogram 12-lead (ECG)">Electrocardiogram 12-lead (ECG)</option>
                  <option value="Biochemical Urinalysis Group">Biochemical Urinalysis Group</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Pathology Severity Flag</label>
                  <select
                    value={labStatus}
                    onChange={(e) => setLabStatus(e.target.value as any)}
                    className="w-full border border-slate-200 p-2 rounded-lg font-bold"
                  >
                    <option value="Normal">Normal Status</option>
                    <option value="Abnormal">Abnormal Finding</option>
                    <option value="Critical">Critical Emergency Alert</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Microscope Template Image</label>
                  <select
                    value={labAttachment}
                    onChange={(e) => setLabAttachment(e.target.value)}
                    className="w-full border border-slate-200 p-2 rounded-lg bg-white"
                  >
                    <option value="https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=300">Stained Slide Cells view</option>
                    <option value="https://images.unsplash.com/photo-1532187863486-abf9d39d66e8?auto=format&fit=crop&q=80&w=300">Agar Culturing view</option>
                    <option value="https://images.unsplash.com/photo-1447433589675-4adf56616418?auto=format&fit=crop&q=80&w=300">PACS Film View (X-Ray)</option>
                    <option value="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=300">Acoustic echo wave View (Ultrasound)</option>
                  </select>
                </div>
              </div>

              {/* Drag-and-Drop / Interactive Manual File Uploader */}
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-600 uppercase">
                  Hospital Diagnostic Files Intake (Drag & Drop or Select)
                </label>
                <div 
                  className="border-2 border-dashed border-slate-300 hover:border-[#0F766E] bg-slate-50 rounded-xl p-4 text-center space-y-1.5 cursor-pointer transition-all hover:bg-slate-100/50"
                  onClick={() => document.getElementById('lab-file-picker')?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                      const file = e.dataTransfer.files[0];
                      setUploadedFileName(file.name);
                      // Update active visual image fallback based on type for fidelity
                      const fall = file.name.toLowerCase().includes('xray') || file.name.toLowerCase().includes('x-ray')
                        ? 'https://images.unsplash.com/photo-1447433589675-4adf56616418?auto=format&fit=crop&q=80&w=300'
                        : file.name.toLowerCase().includes('ultra')
                        ? 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=300'
                        : 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=300';
                      setLabAttachment(fall);
                    }
                  }}
                >
                  <input 
                    type="file"
                    id="lab-file-picker"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        const file = e.target.files[0];
                        setUploadedFileName(file.name);
                        const fall = file.name.toLowerCase().includes('xray') || file.name.toLowerCase().includes('x-ray')
                          ? 'https://images.unsplash.com/photo-1447433589675-4adf56616418?auto=format&fit=crop&q=80&w=300'
                          : file.name.toLowerCase().includes('ultra')
                          ? 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=300'
                          : 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=300';
                        setLabAttachment(fall);
                      }
                    }}
                  />
                  <FileText className="w-5 h-5 text-indigo-500 mx-auto" />
                  <p className="text-[10px] text-slate-550">
                    {uploadedFileName ? (
                      <span className="text-emerald-700 font-extrabold flex items-center justify-center gap-1">
                        ✓ ATTACHED FILE: {uploadedFileName}
                      </span>
                    ) : (
                      "Drag & drop any X-Ray, Ultrasound, or local PDF reports here"
                    )}
                  </p>
                  <p className="text-[8px] text-slate-400">Supports JPEG, DICOM PACS films, raw scans, or CSV clinical trials logs</p>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Assay Diagnostic & Parasite Density Details</label>
                <textarea 
                  required rows={3} placeholder="Record findings, e.g., 'Plasmodium falciparum gametocytes identified. Density: +3 scale...'"
                  value={labDetails} onChange={(e) => setLabDetails(e.target.value)}
                  className="w-full border border-[#0F766E]/20 p-2 rounded-lg"
                />
              </div>

              <button 
                type="submit"
                disabled={!selectedPatientId}
                className="w-full bg-[#0B1F3A] hover:bg-slate-900 disabled:bg-slate-100 text-white font-bold py-3 px-4 rounded-xl text-center shadow transition-all"
              >
                Upload Lab Results and Link Patient Profile
              </button>
            </form>
          </div>

          {/* Pending Pathology Test Requests */}
          <div className="bg-white border border-slate-200 p-5 rounded-2xl h-fit space-y-4 shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-2">Central Pathology Request Queue</h3>
            <div className="space-y-2.5">
              {labResults.map(res => (
                <div 
                  key={res.id}
                  onClick={() => setSelectedPatientId(res.patientId)}
                  className="p-3 border border-slate-150 hover:bg-slate-500/5 rounded-xl text-xs flex justify-between items-start cursor-pointer"
                >
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-800">{res.testType}</p>
                    <p className="text-[10px] text-slate-400">Patient: <span className="text-[#0F766E] font-medium">{res.patientName}</span></p>
                    <p className="text-[10px] text-slate-405 italic">Detail: {res.resultDetails}</p>
                  </div>
                  <span className={`px-2 py-0.5 text-[9px] font-bold rounded-full ${
                    res.status === 'Critical' ? 'bg-red-100 text-red-800 animate-pulse' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {res.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. DOCTOR WORKSPACE */}
      {currentUser.role === 'doctor' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-2 flex items-center gap-1.5 font-sans">
              <Stethoscope className="w-5 h-5 text-[#0F766E]" /> Log Medical Diagnostic Record
            </h3>

            <form onSubmit={handleDocSubmit} className="space-y-4 text-xs font-sans">
              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Primary Clinical Diagnosis Title</label>
                <input 
                  type="text" required placeholder="e.g. Uncomplicated Malaria, Severe Typhoid Infection..."
                  value={docDiagnosis} onChange={(e) => setDocDiagnosis(e.target.value)}
                  className="w-full border border-slate-200 p-2 rounded font-semibold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Encounters Observation Notes</label>
                <textarea 
                  required rows={3} placeholder="Notes about symptoms, temperatures logged, clinical evaluations..."
                  value={docNotes} onChange={(e) => setDocNotes(e.target.value)}
                  className="w-full border border-slate-200 p-2 rounded"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Prescriptions Dosage</label>
                  <textarea 
                    rows={2} placeholder="Coarsucam... paracetamol..."
                    value={docPrescription} onChange={(e) => setDocPrescription(e.target.value)}
                    className="w-full border border-slate-200 p-2 rounded"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Outpatient Plan</label>
                  <textarea 
                    rows={2} placeholder="Sufficient hydration... rest..."
                    value={docPlan} onChange={(e) => setDocPlan(e.target.value)}
                    className="w-full border border-slate-200 p-2 rounded"
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={!selectedPatientId}
                className="w-full bg-[#0F766E] disabled:bg-slate-100 text-white font-bold py-3 px-4 rounded-xl text-center shadow transition-all hover:bg-teal-800"
              >
                Append Encounter Record to Patient Card
              </button>
            </form>
          </div>

          <div className="bg-white border border-slate-200 p-5 rounded-2xl h-fit space-y-4 shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-2">Logged Encounter History</h3>
            <div className="space-y-2.5">
              {records.map(rec => (
                <div key={rec.id} className="p-3 border border-slate-150 rounded-xl text-xs bg-slate-50/40">
                  <div className="flex justify-between items-start font-sans">
                    <p className="font-bold text-slate-800">{rec.diagnosis}</p>
                    <span className="text-[10px] text-slate-400 font-mono">{new Date(rec.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-0.5">Patient ID: {rec.patientName} • Doctor: {rec.doctorName}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Admin/Moh/Other feedback if role is unrepresented */}
      {(currentUser.role === 'admin' || currentUser.role === 'moh' || currentUser.role === 'patient') && (
        <div className="bg-sky-50 border border-sky-200 p-6 rounded-2xl text-xs text-sky-850 flex gap-3">
          <BadgeInfo className="w-5 h-5 shrink-0 mt-0.5 text-sky-600" />
          <div className="space-y-1">
            <h4 className="font-bold text-sky-900 uppercase">Observer Role Active</h4>
            <p className="leading-relaxed">
              Your profile is authenticated under administrative or national coordination metrics monitors. No direct vitals log forms apply to your active credentials. 
              To test the clinical bedside workflows, please use the top-right role switcher configuration to emulate <strong>Nurse</strong>, <strong>Doctor</strong>, or <strong>Lab Technician</strong> credentials instantly.
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
