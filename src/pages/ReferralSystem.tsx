import React, { useState } from 'react';
import { Tag, Plus, Send, ClipboardCheck, AlertCircle, Building2, UserSquare2, RefreshCcw } from 'lucide-react';
import { Referral, Patient, User } from '../types';

interface ReferralSystemProps {
  referrals: Referral[];
  patients: Patient[];
  onAddReferral: (ref: any) => void;
  onUpdateReferralStatus: (id: string, status: 'Pending' | 'Accepted' | 'Rejected' | 'Completed') => void;
  currentUser: User;
}

export default function ReferralSystem({
  referrals,
  patients,
  onAddReferral,
  onUpdateReferralStatus,
  currentUser
}: ReferralSystemProps) {
  const [showForm, setShowForm] = useState(false);
  const [patientId, setPatientId] = useState('');
  const [targetFacility, setTargetFacility] = useState('fac-2');
  const [reason, setReason] = useState('');

  const selectedPatient = patients.find(p => p.id === patientId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientId || !reason) {
      alert("Please select a patient and write transfer reasons.");
      return;
    }

    const facilitiesMap: Record<string, string> = {
      'fac-1': 'Yaoundé Central Hospital',
      'fac-2': 'Laquintinie Hospital Douala',
      'fac-3': 'Bamenda Regional Hospital',
      'fac-5': 'Maroua Regional Hospital'
    };

    onAddReferral({
      patientId,
      patientName: selectedPatient?.name || 'Nkodo Jean',
      referredByDoctorId: currentUser.id,
      referredByDoctorName: currentUser.name,
      sourceFacilityId: 'fac-1',
      sourceFacilityName: 'Yaoundé Central Hospital',
      targetFacilityId: targetFacility,
      targetFacilityName: facilitiesMap[targetFacility] || 'Target Hospital',
      clinicalReason: reason
    });

    setReason('');
    setShowForm(false);
    alert("Outpatient transfer dispatched to regional database router!");
  };

  return (
    <div className="space-y-6">
      
      {/* Page Title & Referral Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 flex items-center gap-2">
            <Tag className="w-6 h-6 text-[#0F766E]" />
            National Referral & Outpatient Transfer Portal
          </h1>
          <p className="text-slate-400 text-xs mt-0.5">Validate and deploy legal clinical transfers across Cameroonian medical structures</p>
        </div>

        {currentUser.role === 'doctor' && (
          <button
            onClick={() => {
              if (patients.length === 0) return alert("Select at least one patient card before executing referrals.");
              setPatientId(patients[0]?.id || '');
              setShowForm(true);
            }}
            className="bg-[#0f766e] hover:bg-teal-800 text-white font-bold py-2.5 px-4 rounded-xl shadow transition-all flex items-center gap-1.5 text-xs text-center"
          >
            <Plus className="w-4 h-4" /> Issue Inter-Hospital Referral
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs font-sans">
        
        {/* Left column: Referral Builder */}
        {showForm ? (
          <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-2">Referral Dispatcher</h3>
            
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Select Patient Card</label>
                <select
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                  className="w-full border border-slate-205 p-2 rounded bg-slate-50 font-bold"
                >
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name} [{p.id}]</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Target Regional Facility</label>
                <select
                  value={targetFacility}
                  onChange={(e) => setTargetFacility(e.target.value)}
                  className="w-full border border-slate-205 p-2 rounded bg-slate-50 font-bold"
                >
                  <option value="fac-2">Laquintinie Hospital Douala (Littoral)</option>
                  <option value="fac-3">Bamenda Regional Hospital (Nord-Ouest)</option>
                  <option value="fac-5">Maroua Regional Hospital (Extreme-Nord)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1 font-sans">Clinical Justification notes</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Record symptoms, pathology indicators requiring specialist clinical evaluation..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full border border-slate-205 p-2.5 rounded font-sans"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 border border-slate-200 p-2.5 rounded hover:bg-slate-50 text-slate-450 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#0F766E] text-white p-2.5 rounded font-bold hover:bg-teal-850 shadow-sm"
                >
                  Confirm Transfer
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 p-5 rounded-2xl h-fit space-y-3 shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1">
              <ClipboardCheck className="w-4 h-4 text-[#0F766E]" /> Outpatient Transfer Guidelines
            </h3>
            <p className="text-slate-500 leading-relaxed font-sans mt-1">
              All outpatient referrals across Cameroon must bear verified clinical justifications. 
              The system securely routes active charts to target facility administrative boards to await reception and bed allocation.
            </p>
            <div className="bg-sky-50 border border-sky-100 p-3 rounded-xl text-sky-800 font-medium">
              *Only certified attending Doctors (Dr) or Admins can sign and dispatch legal transfer orders.
            </div>
          </div>
        )}

        {/* Right columns: Referral registry list */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm text-slate-600 font-bold">
            Live Central Referral Queue logs: {referrals.length} Records
          </div>

          <div className="space-y-3.5">
            {referrals.map((ref) => {
              return (
                <div key={ref.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3.5">
                  <div className="flex justify-between items-start border-b border-slate-100 pb-2">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5 capitalize">
                        <UserSquare2 className="w-4 h-4 text-[#0F766E]" />
                        {ref.patientName}
                      </h4>
                      <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-slate-400" />
                        From: <span className="text-slate-600 font-bold">{ref.sourceFacilityName}</span> ➡ 
                        To: <span className="text-[#0F766E] font-bold">{ref.targetFacilityName}</span>
                      </p>
                    </div>

                    <div className="text-right">
                      <span className={`px-2.5 py-0.5 text-[9px] font-bold rounded uppercase border ${
                        ref.status === 'Completed' 
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800 font-bold' 
                          : ref.status === 'Rejected'
                          ? 'bg-red-50 border-red-200 text-red-700'
                          : ref.status === 'Accepted'
                          ? 'bg-blue-50 border-blue-200 text-blue-700'
                          : 'bg-amber-50 border-amber-250 text-amber-700 animate-pulse'
                      }`}>
                        {ref.status}
                      </span>
                      <span className="block text-[9px] text-slate-400 font-mono mt-1">
                        {new Date(ref.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl text-slate-700 font-sans italic leading-relaxed">
                    Reason: "{ref.clinicalReason}"
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-50 pt-2">
                    <span>Dispatched by: <strong className="text-slate-600">{ref.referredByDoctorName}</strong></span>
                    
                    {/* Status updates, if relevant */}
                    {ref.status === 'Pending' && currentUser.role !== 'patient' && (
                      <div className="flex gap-1.5 ml-2">
                        <button
                          onClick={() => onUpdateReferralStatus(ref.id, 'Rejected')}
                          className="border border-red-250 text-red-700 py-1 px-2.5 rounded font-bold hover:bg-red-50 text-[9px]"
                        >
                          Reject
                        </button>
                        <button
                          onClick={() => onUpdateReferralStatus(ref.id, 'Accepted')}
                          className="bg-blue-650 hover:bg-blue-700 text-white py-1 px-2.5 rounded font-bold text-[9px]"
                        >
                          Accept Transfer
                        </button>
                      </div>
                    )}

                    {ref.status === 'Accepted' && currentUser.role !== 'patient' && (
                      <button
                        onClick={() => onUpdateReferralStatus(ref.id, 'Completed')}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white py-1.5 px-3 rounded font-bold text-[9px] flex items-center gap-1 shadow-sm"
                      >
                        <RefreshCcw className="w-3.5 h-3.5" /> Log Arrival Completed
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>

    </div>
  );
}
