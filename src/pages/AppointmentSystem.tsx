import React, { useState } from 'react';
import { Calendar, Plus, Clock, Search, Filter, AlertCircle, CheckCircle2, XCircle, UserPlus2 } from 'lucide-react';
import { Appointment, Patient, User } from '../types';

interface AppointmentSystemProps {
  appointments: Appointment[];
  patients: Patient[];
  onBookAppointment: (appt: any) => void;
  onUpdateStatus: (id: string, status: 'Scheduled' | 'Completed' | 'Cancelled' | 'Confirmed' | 'Rejected') => void;
  currentUser: User;
}

export default function AppointmentSystem({
  appointments,
  patients,
  onBookAppointment,
  onUpdateStatus,
  currentUser
}: AppointmentSystemProps) {
  const [showBookForm, setShowBookForm] = useState(false);
  const [patientId, setPatientId] = useState('');
  const [doctorId, setDoctorId] = useState('usr-1');
  const [doctorName, setDoctorName] = useState('Dr. Jean-Pierre Nkolo');
  const [dateTime, setDateTime] = useState('2026-06-01T10:00');
  const [reason, setReason] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('');

  const selectedPatientData = patients.find(p => p.id === patientId);

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientId || !reason) {
      alert("Please select a patient and describe the consultation reason.");
      return;
    }

    const doctorsList: Record<string, string> = {
      'usr-1': 'Dr. Jean-Pierre Nkolo',
      'usr-5': 'Dr. Manaouda Foe'
    };

    onBookAppointment({
      patientId,
      patientName: selectedPatientData?.name || 'Talla Steve Landry',
      doctorId,
      doctorName: doctorsList[doctorId] || doctorName,
      facilityId: 'fac-1',
      facilityName: 'Yaoundé Central Hospital',
      dateTime: new Date(dateTime).toISOString(),
      status: 'Scheduled',
      reason
    });

    setReason('');
    setShowBookForm(false);
    alert("Appointment scheduled and locked into patient record ledger.");
  };

  const filteredAppts = appointments.filter(a => {
    return filterStatus ? a.status === filterStatus : true;
  });

  return (
    <div className="space-y-6">
      
      {/* Page Title & Booking Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-[#0F766E]" />
            National Consultation Scheduler
          </h1>
          <p className="text-slate-400 text-xs mt-0.5">Manage patient clinical encounters calendars and follow-ups securely</p>
        </div>

        {currentUser.role !== 'patient' && (
          <button
            onClick={() => {
              if (patients.length === 0) return alert("Select at least one patient card before executing appointments.");
              setPatientId(patients[0]?.id || '');
              setShowBookForm(true);
            }}
            className="bg-[#0F766E] hover:bg-teal-800 text-white font-bold py-2.5 px-4 rounded-xl shadow transition-all flex items-center gap-1.5 text-xs self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" /> Schedule Outpatient Consultation
          </button>
        )}
      </div>

      {/* Grid containing book form and active list */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans text-xs">
        
        {/* Left col: Appointment booking form (when triggered) */}
        {showBookForm ? (
          <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-4">
            <div className="border-b border-slate-100 pb-2">
              <h3 className="font-bold text-slate-800 text-sm">Schedule Care Session</h3>
              <p className="text-[10px] text-slate-405 mt-0.5">Configure clinical date-times vectors</p>
            </div>

            <form onSubmit={handleBookSubmit} className="space-y-3.5">
              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Target Patient Card</label>
                <select
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                  className="w-full border border-slate-205 p-2 rounded bg-slate-50/50 text-slate-705 font-bold"
                >
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name} [{p.id}]</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Attending Clinician</label>
                <select
                  value={doctorId}
                  onChange={(e) => setDoctorId(e.target.value)}
                  className="w-full border border-slate-205 p-2 rounded bg-slate-50/50 text-slate-705 font-bold"
                >
                  <option value="usr-1">Dr. Jean-Pierre Nkolo (Internal Med.)</option>
                  <option value="usr-5">Dr. Manaouda Foe (Specialist Practitioner)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Appointment Date & Time</label>
                <input
                  type="datetime-local"
                  required
                  value={dateTime}
                  onChange={(e) => setDateTime(e.target.value)}
                  className="w-full border border-slate-202 p-2 rounded bg-slate-50/50"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Clinical Indication / Consultation Reason</label>
                <textarea
                  required
                  rows={3}
                  placeholder="e.g. malaria recovery compliance check, biochemistry follow-up..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full border border-slate-205 p-2.5 rounded"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowBookForm(false)}
                  className="flex-1 border border-slate-200 p-2.5 rounded hover:bg-slate-50 font-bold text-slate-450"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#0F766E] text-white p-2.5 rounded font-bold hover:bg-teal-800"
                >
                  Lock Booking
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 p-5 rounded-2xl h-fit space-y-3 shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1">
              <Clock className="w-4 h-4 text-[#0F766E]" /> Scheduler Guidelines
            </h3>
            <p className="text-slate-500 leading-relaxed leading-normal">
              NHRMS calendars link patients securely with their designated doctors. 
              Clinicians are authorized to mark scheduled slots as <strong>Completed</strong> following consultation, or <strong>Cancelled</strong> if patients miss their time boundaries.
            </p>
            <div className="bg-teal-50 border border-teal-100 p-3 rounded-xl text-teal-900 leading-normal">
              *Actions update the security audit timeline to track practitioner punctuality.
            </div>
          </div>
        )}

        {/* Right col: List of current booked appointments */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* List Search Filter */}
          <div className="bg-white border border-slate-202 p-4 rounded-xl shadow-sm flex justify-between items-center gap-3">
            <span className="font-bold text-slate-700">Filter appointments queue:</span>
            <div className="flex gap-1 flex-wrap">
              {([
                { id: '', name: 'All' },
                { id: 'Scheduled', name: 'Scheduled' },
                { id: 'Confirmed', name: 'Confirmed' },
                { id: 'Rejected', name: 'Rejected' },
                { id: 'Completed', name: 'Completed' },
                { id: 'Cancelled', name: 'Cancelled' }
              ]).map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setFilterStatus(opt.id)}
                  className={`py-1.5 px-3 rounded font-bold uppercase tracking-widest text-[10px] ${
                    filterStatus === opt.id
                      ? 'bg-[#0B1F3A] text-white shadow-sm'
                      : 'border border-slate-150 hover:bg-slate-50 text-slate-550'
                  }`}
                >
                  {opt.name}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 max-h-[450px] overflow-y-auto pr-1">
            {filteredAppts.length > 0 ? (
              filteredAppts.map((appt) => {
                return (
                  <div key={appt.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3 font-sans">
                    <div className="flex justify-between items-start border-b border-slate-100 pb-2">
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm">{appt.patientName}</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">Doctor: {appt.doctorName} • {appt.facilityName}</p>
                      </div>
                      
                      <div className="text-right">
                        <span className={`px-2.5 py-0.5 text-[9px] font-extrabold uppercase rounded border ${
                          appt.status === 'Completed' 
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
                            : appt.status === 'Cancelled' || appt.status === 'Rejected'
                            ? 'bg-red-50 border-red-200 text-red-700'
                            : appt.status === 'Confirmed'
                            ? 'bg-[#0F766E]/10 border-[#0F766E]/30 text-[#0F766E]'
                            : 'bg-amber-50 border-amber-250 text-amber-700 animate-pulse'
                        }`}>
                          {appt.status}
                        </span>
                        <span className="block text-[9px] text-slate-400 font-mono mt-1">
                          {new Date(appt.dateTime).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <p className="text-slate-650 italic italic text-xs leading-normal">
                      Indication: "{appt.reason}"
                    </p>

                    {appt.status === 'Scheduled' && currentUser.role !== 'patient' && currentUser.role !== 'nurse' && (
                      <div className="flex gap-2 justify-end border-t border-slate-50 pt-2 text-[10px]">
                        {(currentUser.role === 'doctor' || currentUser.role === 'admin') && (
                          <>
                            <button
                              onClick={() => onUpdateStatus(appt.id, 'Confirmed' as any)}
                              className="bg-[#0F766E] hover:bg-teal-800 text-white py-1.5 px-3 rounded font-bold flex items-center gap-1 shadow-sm"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" /> Confirm
                            </button>
                            <button
                              onClick={() => onUpdateStatus(appt.id, 'Rejected' as any)}
                              className="border border-slate-205 text-slate-700 hover:bg-slate-55 py-1.5 px-3 rounded font-bold flex items-center gap-1"
                            >
                              <XCircle className="w-3.5 h-3.5" /> Reject
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => onUpdateStatus(appt.id, 'Cancelled')}
                          className="border border-red-200 text-red-700 hover:bg-red-50 py-1.5 px-3 rounded font-bold flex items-center gap-1"
                        >
                          <XCircle className="w-3.5 h-3.5" /> Cancel Visit
                        </button>
                        <button
                          onClick={() => onUpdateStatus(appt.id, 'Completed')}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white py-1.5 px-3 rounded font-bold flex items-center gap-1 shadow-sm"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Mark Completed
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="py-12 bg-white rounded-2xl border border-slate-200 text-center space-y-2">
                <AlertCircle className="w-8 h-8 text-slate-350 mx-auto" />
                <p className="text-slate-505 font-bold">No clinic bookings registered for the filter.</p>
              </div>
            )}
          </div>

        </div>
      </div>

    </div>
  );
}
