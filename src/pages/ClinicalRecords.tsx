import React, { useState } from 'react';
import { FileText, Search, Filter, ClipboardList, Stethoscope, AlertCircle } from 'lucide-react';
import { MedicalRecord } from '../types';

interface ClinicalRecordsProps {
  records: MedicalRecord[];
}

export default function ClinicalRecords({ records }: ClinicalRecordsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [facilityFilter, setFacilityFilter] = useState('');

  const filteredRecords = records.filter(rec => {
    const matchesSearch = rec.diagnosis.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          rec.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          rec.doctorName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFacility = facilityFilter ? rec.facilityId === facilityFilter : true;
    return matchesSearch && matchesFacility;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-800 flex items-center gap-2">
          <FileText className="w-6 h-6 text-[#0F766E]" />
          National Medical Records Ledger
        </h1>
        <p className="text-slate-400 text-xs mt-0.5">Republic of Cameroon Immutable Clinical Diagnose Journals Database</p>
      </div>

      {/* Filter and search utilities */}
      <div className="bg-white border border-slate-205 p-4 rounded-xl shadow-sm text-xs flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by diagnosis title, patient name, or doctor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border border-slate-200 pl-9 pr-3 py-2.5 rounded-lg bg-slate-50 focus:bg-white focus:outline-[#0F766E]"
          />
        </div>

        <select
          value={facilityFilter}
          onChange={(e) => setFacilityFilter(e.target.value)}
          className="border border-slate-200 p-2.5 rounded-lg bg-slate-50 font-semibold"
        >
          <option value="">All Care Facilities</option>
          <option value="fac-1">Yaoundé Central Hospital</option>
          <option value="fac-2">Laquintinie Hospital Douala</option>
          <option value="fac-3">Bamenda Regional Hospital</option>
        </select>
      </div>

      {/* Grid of clinical cards */}
      <div className="space-y-4">
        {filteredRecords.length > 0 ? (
          filteredRecords.map((rec) => (
            <div key={rec.id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4 text-xs font-sans">
              <div className="flex justify-between items-start border-b border-slate-100 pb-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="bg-teal-50 text-[#0F766E] p-1.5 rounded-lg">
                      <Stethoscope className="w-4.5 h-4.5" />
                    </span>
                    <h3 className="text-sm font-extrabold text-slate-900">{rec.diagnosis}</h3>
                  </div>
                  <p className="text-slate-400 text-[10px] pl-8">
                    Facility: <strong className="text-[#0F766E]">{rec.facilityName}</strong> • Attending: {rec.doctorName}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-slate-400">{new Date(rec.createdAt).toLocaleString()}</span>
                  <span className="block text-[9px] text-[#0F766E] font-medium uppercase tracking-widest mt-0.5">Record ID: {rec.id}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Clinical notes */}
                <div className="md:col-span-2 space-y-1.5">
                  <h4 className="font-bold text-slate-550 text-[10px] uppercase tracking-wider">Bedside Consultation Logs</h4>
                  <p className="bg-slate-50 border border-slate-150 p-3 rounded-xl text-slate-700 leading-relaxed italic">
                    "{rec.clinicalNotes}"
                  </p>
                </div>

                {/* Prescriptions and plan */}
                <div className="space-y-3.5">
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-550 text-[10px] uppercase tracking-wider">Authorized Prescriptions</h4>
                    <p className="bg-emerald-50/50 border border-emerald-100 p-2.5 rounded-lg text-emerald-800 font-mono">
                      {rec.prescription || 'No medications ordered'}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-550 text-[10px] uppercase tracking-wider font-sans">Outpatient Rehabilitation Plan</h4>
                    <p className="bg-slate-50 border border-slate-100 p-2.5 rounded-lg text-slate-600">
                      {rec.treatmentPlan || 'Observe standard precautions'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Patient details block footer */}
              <div className="bg-[#F4F7FA] p-3 rounded-xl flex justify-between items-center text-[10px] text-slate-550">
                <span>Subject: <strong>{rec.patientName}</strong></span>
                <span>Encounter Reference Holder: <strong className="font-mono text-slate-650">{rec.patientId}</strong></span>
              </div>
            </div>
          ))
        ) : (
          <div className="py-12 bg-white rounded-2xl border border-slate-200 text-center space-y-2">
            <AlertCircle className="w-8 h-8 text-slate-350 mx-auto" />
            <p className="text-slate-500 font-bold">No clinical journals matches the active filtration.</p>
          </div>
        )}
      </div>

    </div>
  );
}
