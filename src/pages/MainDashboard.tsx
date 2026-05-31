import React, { useState } from 'react';
import { 
  Activity, Users, HeartPulse, ShieldAlert, 
  Calendar, FileText, ClipboardList, TrendingUp, 
  UserCheck, AlertCircle, Sparkles, Building2,
  Syringe, ArrowRight, FlaskConical, Map, ShieldCheck,
  Download, Printer, Key, Sparkle, Heart, Eye, CheckCircle
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { User, Patient, LabResult, Appointment, MedicalRecord } from '../types';
import { translations, LanguageCode } from '../lib/translations';
import { jsPDF } from 'jspdf';

interface MainDashboardProps {
  currentUser: User;
  patients: Patient[];
  labResults: LabResult[];
  appointments: Appointment[];
  records: MedicalRecord[];
  onPageChange: (page: string) => void;
  currentLanguage?: string;
  onUpdatePatientPin?: (patientId: string, PIN: string) => void;
  onBookAppointment?: (apptInput: any) => void;
  onUpdateStatus?: (id: string, status: any) => void;
  availableUsers?: User[];
}

export default function MainDashboard({ 
  currentUser, 
  patients, 
  labResults, 
  appointments, 
  records, 
  onPageChange,
  currentLanguage = 'en',
  onUpdatePatientPin
}: MainDashboardProps) {
  const [pinChangeVal, setPinChangeVal] = useState('');
  const [pinChangeSuccess, setPinChangeSuccess] = useState(false);
  const [showCertificateModal, setShowCertificateModal] = useState(false);

  const dict = translations[currentLanguage as LanguageCode] || translations.en;

  // Render Patient Dashboard View state
  if (currentUser.role === 'patient') {
    const patientObj = patients.find(p => p.name === currentUser.name || p.email === currentUser.email) || patients[1];
    const patientRecords = records.filter(r => r.patientId === patientObj.id);
    const patientLabs = labResults.filter(r => r.patientId === patientObj.id);

    // Chart telemetry details
    const graphData = [...(patientObj.vitalsHistory || [])].reverse().map(v => ({
      time: new Date(v.recordedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      temp: Number(v.temperature),
      pulse: Number(v.pulseRate),
      spo2: Number(v.oxygenSaturation)
    }));

    const handlePinCodeUpdate = (e: React.FormEvent) => {
      e.preventDefault();
      if (pinChangeVal.length !== 4 || isNaN(Number(pinChangeVal))) {
        alert("PIN must be exactly 4 numeric digits (e.g. 1234)");
        return;
      }
      if (onUpdatePatientPin) {
        onUpdatePatientPin(patientObj.id, pinChangeVal);
      }
      setPinChangeSuccess(true);
      setTimeout(() => setPinChangeSuccess(false), 3000);
      setPinChangeVal('');
    };

    const handlePrintCertificate = () => {
      window.print();
    };

    const handleDownloadReportFile = () => {
      try {
        const doc = new jsPDF({
          orientation: 'p',
          unit: 'mm',
          format: 'a4'
        });

        // Set margin helper
        let y = 15;

        // Top Header French / English
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7);
        doc.setTextColor(11, 31, 58); // #0B1F3A
        doc.text("RÉPUBLIQUE DU CAMEROUN", 15, y);
        doc.text("REPUBLIC OF CAMEROON", 195, y, { align: 'right' });

        y += 4;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(6);
        doc.setTextColor(100, 116, 139);
        doc.text("PAIX - TRAVAIL - PATRIE", 15, y);
        doc.text("PEACE - WORK - FATHERLAND", 195, y, { align: 'right' });

        y += 4;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7);
        doc.setTextColor(15, 118, 110); // #0F766E
        doc.text("MINISTÈRE DE LA SANTÉ PUBLIQUE", 15, y);
        doc.text("MINISTRY OF PUBLIC HEALTH", 195, y, { align: 'right' });

        y += 5;
        // Draw double line or colored line divider
        doc.setDrawColor(15, 118, 110);
        doc.setLineWidth(1);
        doc.line(15, y, 195, y);

        y += 10;
        // Certificate Title
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.setTextColor(11, 31, 58);
        doc.text("CERTIFICATE OF COMPREHENSIVE CLINICAL IMMUNIZATION", 105, y, { align: 'center' });

        y += 4;
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(7);
        doc.setTextColor(100, 116, 139);
        doc.text("Issued under the Secure Sharding Node Database of the Republic of Cameroon", 105, y, { align: 'center' });

        y += 8;
        // Draw Patient Info Box Outer Rect
        doc.setFillColor(248, 250, 252); // slate-50
        doc.setDrawColor(226, 232, 240); // slate-200
        doc.rect(15, y, 180, 42, 'FD');

        // Let's print demographic info inside box
        let boxY = y + 5;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7);
        doc.setTextColor(100, 116, 139);
        doc.text("SUBJECT DEMOGRAPHICS", 20, boxY);
        doc.text("TECHNICAL STORAGE NODE", 110, boxY);

        boxY += 5;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(11, 31, 58);
        doc.text(patientObj.name, 20, boxY);
        doc.setFontSize(8);
        doc.setTextColor(15, 118, 110);
        doc.text(patientObj.nodeRegion || 'CENTRE REGIONAL NODE', 110, boxY);

        boxY += 5;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(51, 65, 85);
        doc.text(`DoB / Age: ${patientObj.dob}`, 20, boxY);
        doc.text(`Blood Class: ${patientObj.bloodType || 'N/A'}`, 110, boxY);

        boxY += 5;
        doc.text(`National CNI Card: ${patientObj.cniNumber || 'N/A'}`, 20, boxY);
        doc.text(`Registered Mobile: ${patientObj.phone}`, 110, boxY);

        boxY += 5;
        doc.text(`Physical Location: ${patientObj.address}`, 20, boxY);
        doc.text(`Allergies: ${patientObj.allergies ? patientObj.allergies.join(', ') : 'None'}`, 110, boxY);

        boxY += 5;
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(15, 118, 110);
        doc.text(`Verification Hash: NHRMS-${patientObj.id.toUpperCase()}-VERIFIED`, 20, boxY);

        y += 48;

        // Diagnostic Archive header
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(11, 31, 58);
        doc.text("CERTIFIED DIAGNOSIS & TREATMENT DIARY ARCHIVE", 15, y);

        y += 3;
        // Drar line under header
        doc.setLineWidth(0.5);
        doc.setDrawColor(226, 232, 240);
        doc.line(15, y, 195, y);

        y += 4;
        
        // Table Header
        doc.setFillColor(241, 245, 249); // slate-100
        doc.rect(15, y, 180, 8, 'F');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.5);
        doc.setTextColor(71, 85, 105); // slate-600
        doc.text("Date", 18, y + 5.5);
        doc.text("Primary Diagnosis", 40, y + 5.5);
        doc.text("Attending Practitioner & Facility", 100, y + 5.5);
        doc.text("Prescription Filled State", 160, y + 5.5);

        y += 8;
        
        // Output rows
        if (patientRecords.length === 0) {
          doc.setFont('helvetica', 'italic');
          doc.setFontSize(8);
          doc.setTextColor(148, 163, 184);
          doc.text("No certified diagnosis statements logged.", 105, y + 10, { align: 'center' });
          y += 20;
        } else {
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(7.5);
          doc.setTextColor(51, 65, 85);
          
          patientRecords.forEach((r) => {
            // Horizontal border line
            doc.setDrawColor(241, 245, 249);
            doc.line(15, y + 7, 195, y + 7);

            const recordDate = new Date(r.createdAt).toLocaleDateString();
            const recordDiag = r.diagnosis || 'N/A';
            const recordDoc = `${r.doctorName} (${r.facilityName})`;
            const recordDispensed = r.prescriptionDispensed ? 'DISPENSED' : 'ACTIVE (UNCLAIMED)';

            doc.text(recordDate, 18, y + 4.5);
            
            // Handle long text with splitting or truncate
            let truncatedDiag = recordDiag;
            if (truncatedDiag.length > 32) {
              truncatedDiag = truncatedDiag.substring(0, 30) + '...';
            }
            doc.text(truncatedDiag, 40, y + 4.5);

            let truncatedDoc = recordDoc;
            if (truncatedDoc.length > 32) {
              truncatedDoc = truncatedDoc.substring(0, 30) + '...';
            }
            doc.text(truncatedDoc, 100, y + 4.5);
            
            if (recordDispensed.startsWith('DISPENSED')) {
              doc.setTextColor(16, 185, 129); // emerald-500
              doc.setFont('helvetica', 'bold');
            } else {
              doc.setTextColor(15, 118, 110); // teal-700
              doc.setFont('helvetica', 'bold');
            }
            doc.text(recordDispensed, 160, y + 4.5);
            
            // restore font/color
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(51, 65, 85);

            y += 7.5;
          });
        }

        y += 10;
        
        // Lab Results section if any
        if (patientLabs.length > 0) {
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(8.5);
          doc.setTextColor(11, 31, 58);
          doc.text("CERTIFIED LABORATORY CLINICAL INVESTIGATIONS", 15, y);

          y += 3;
          doc.setLineWidth(0.5);
          doc.setDrawColor(226, 232, 240);
          doc.line(15, y, 195, y);

          y += 4;

          doc.setFillColor(241, 245, 249);
          doc.rect(15, y, 180, 8, 'F');

          doc.setFont('helvetica', 'bold');
          doc.setFontSize(7.5);
          doc.setTextColor(71, 85, 105);
          doc.text("Date / Lab Tech", 18, y + 5.5);
          doc.text("Investigation / Test Type", 60, y + 5.5);
          doc.text("Diagnostic Details findings", 110, y + 5.5);
          doc.text("Result Status", 165, y + 5.5);

          y += 8;

          doc.setFont('helvetica', 'normal');
          doc.setFontSize(7.5);
          doc.setTextColor(51, 65, 85);

          patientLabs.forEach((l) => {
            doc.setDrawColor(241, 245, 249);
            doc.line(15, y + 7, 195, y + 7);

            const labDate = `${new Date(l.createdAt).toLocaleDateString()} (${l.laboratoryTechnicianName})`;
            const labType = l.testType || 'Lab Test';
            const labDetails = l.resultDetails || 'No details entered.';
            const labStatus = l.status || 'Normal';

            doc.text(labDate, 18, y + 4.5);

            let truncatedLabType = labType;
            if (truncatedLabType.length > 30) {
              truncatedLabType = truncatedLabType.substring(0, 28) + '...';
            }
            doc.text(truncatedLabType, 60, y + 4.5);

            let truncatedLabDetails = labDetails;
            if (truncatedLabDetails.length > 32) {
              truncatedLabDetails = truncatedLabDetails.substring(0, 30) + '...';
            }
            doc.text(truncatedLabDetails, 110, y + 4.5);

            if (labStatus === 'Critical') {
              doc.setTextColor(239, 68, 68); // red-500
              doc.setFont('helvetica', 'bold');
            } else if (labStatus === 'Abnormal') {
              doc.setTextColor(245, 158, 11); // amber-500
              doc.setFont('helvetica', 'bold');
            } else {
              doc.setTextColor(16, 185, 129); // emerald-500
              doc.setFont('helvetica', 'bold');
            }
            doc.text(labStatus, 165, y + 4.5);

            doc.setFont('helvetica', 'normal');
            doc.setTextColor(51, 65, 85);

            y += 7.5;
          });
          
          y += 10;
        }

        // Check if we exceed page height, else place footer at exact coordinate or dynamic y
        const footerY = Math.max(y, 245);
        
        // draw line
        doc.setLineWidth(0.5);
        doc.setDrawColor(203, 213, 225); // slate-300
        doc.line(15, footerY, 195, footerY);

        doc.setFont('helvetica', 'italic');
        doc.setFontSize(6.5);
        doc.setTextColor(148, 163, 184);
        doc.text(`Printed / Saved dynamically on: ${new Date().toLocaleString()}`, 15, footerY + 5);
        doc.text("Cameroon National Health Records Management System (NHRMS). Security Ledger Authenticated.", 15, footerY + 8);

        // Stamp and Signature
        doc.setFillColor(240, 253, 250); // teal-50
        doc.setDrawColor(204, 251, 241); // teal-100
        doc.rect(130, footerY + 2, 65, 14, 'FD');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(6);
        doc.setTextColor(15, 118, 110);
        doc.text("OFFICIAL MINSANTE GENUINE LEDGER", 132.5, footerY + 6);
        doc.setFontSize(6.5);
        doc.setTextColor(11, 31, 58);
        doc.text("Dr. Jean-Pierre Nkolo, MINSANTE Deputy", 132.5, footerY + 10);
        doc.setFontSize(5);
        doc.setTextColor(100, 116, 139);
        doc.text("Yaoundé Central Hospital Authorized Stamp", 132.5, footerY + 13);

        doc.save(`NHRMS-Medical-Passport-${patientObj.name.replace(/\s+/g, '-')}.pdf`);
      } catch (err) {
        console.error(err);
        alert("Failed to build PDF using custom canvas engine: " + err);
      }
    };

    return (
      <div className="space-y-6">
        {/* Style block to handle high definition formatting for printers only */}
        <span className="hidden">
          <style dangerouslySetInnerHTML={{__html: `
            @media print {
              body * {
                visibility: hidden !important;
              }
              #official-printable-passport, #official-printable-passport * {
                visibility: visible !important;
              }
              #official-printable-passport {
                position: absolute !important;
                left: 0 !important;
                top: 0 !important;
                width: 100% !important;
                border: none !important;
                box-shadow: none !important;
                background: white !important;
                color: black !important;
              }
            }
          `}} />
        </span>

        {/* GOVERNMENT WELCOME BANNER */}
        <div className="bg-gradient-to-r from-[#0B1F3A] via-[#0F766E] to-teal-800 rounded-2xl p-6 text-white shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden">
          <div className="space-y-1.5 relative z-10 max-w-xl">
            <span className="text-[10px] bg-emerald-500/30 text-emerald-300 font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-widest block w-fit">
              {dict.welcomeBack}
            </span>
            <h2 className="text-xl md:text-2xl font-black tracking-tight font-sans">
              Mbolo / Hello, {patientObj.name}!
            </h2>
            <p className="text-xs text-slate-200 leading-normal font-medium">
              This is your central Cameroon National Health record passport space. You can view all certified clinical encounter results, track your heart metrics history, check laboratory results, and customize medical access settings.
            </p>
          </div>

          <button
            onClick={() => setShowCertificateModal(true)}
            className="bg-white text-[#0B1F3A] font-extrabold text-xs py-3 px-5 rounded-xl flex items-center gap-2 hover:bg-slate-100 transition-all shadow-md shrink-0 block"
          >
            <Printer className="w-4 h-4 text-[#0F766E]" />
            Download Medical PDF summary
          </button>
        </div>

        {/* PATIENT INFO BANNER & CONSENT PIN PANEL */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
              <img 
                src={currentUser.avatarUrl} 
                alt={currentUser.name} 
                className="w-14 h-14 rounded-full object-cover border border-slate-100 shadow-sm"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="text-sm font-bold text-slate-800">{patientObj.name}</h4>
                <p className="text-[10px] text-slate-400 font-mono font-bold">National CNI: {patientObj.cniNumber || 'N/A'}</p>
              </div>
            </div>

            <table className="text-xs w-full text-left font-sans">
              <tbody>
                <tr className="border-b border-slate-50">
                  <td className="text-slate-450 py-1.5 font-semibold">Blood Group</td>
                  <td className="text-red-700 py-1.5 font-black text-right">{patientObj.bloodType || 'Unknown'}</td>
                </tr>
                <tr className="border-b border-slate-50">
                  <td className="text-slate-450 py-1.5 font-semibold">Registered District Region</td>
                  <td className="text-slate-705 py-1.5 font-bold text-right">{patientObj.region || 'Centre'}</td>
                </tr>
                <tr className="border-b border-slate-50">
                  <td className="text-slate-450 py-1.5 font-semibold">Physical Location</td>
                  <td className="text-slate-705 py-1.5 font-bold text-right text-ellipsis max-w-[120px] overflow-hidden whitespace-nowrap">{patientObj.address}</td>
                </tr>
                <tr>
                  <td className="text-slate-455 py-1.5 font-semibold">Primary Allergies</td>
                  <td className="py-1.5 text-right font-bold text-amber-700">
                    {patientObj.allergies && patientObj.allergies.length > 0 ? patientObj.allergies.join(', ') : 'None'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* CONSENT CONTROL */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4 col-span-1 md:col-span-2 flex flex-col justify-between">
            <div className="space-y-1.5">
              <span className="text-[9px] bg-red-50 text-red-700 font-black px-2 py-0.5 rounded uppercase border border-red-100 flex items-center gap-1 w-fit">
                <Key className="w-3 h-3" /> SECURITY GATEWAY CONTROL
              </span>
              <h4 className="text-sm font-extrabold text-slate-800">{dict.consentPinText}</h4>
              <p className="text-xs text-slate-500 leading-normal">
                To security-lock clinical profile summaries against unauthorized view, primary doctors MUST enter your confidential 4-digit PIN code. Keep your PIN updated regularly. Your active PIN is: <strong className="font-mono text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded text-sm">{patientObj.consentPin || '1234'}</strong>
              </p>
            </div>

            <form onSubmit={handlePinCodeUpdate} className="flex flex-col sm:flex-row gap-3 items-end pt-2">
              <div className="flex-1 w-full">
                <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Set New 4-Digit Security PIN</label>
                <input 
                  type="text" 
                  maxLength={4}
                  required
                  placeholder="e.g. 5678"
                  value={pinChangeVal}
                  onChange={(e) => setPinChangeVal(e.target.value.replace(/\D/g,''))}
                  className="w-full border border-slate-205 p-2 rounded-xl focus:outline-[#0F766E] font-mono font-bold text-center tracking-widest text-sm"
                />
              </div>
              <button 
                type="submit"
                className="w-full sm:w-auto bg-[#0B1F3A] hover:bg-slate-900 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-all flex items-center justify-center gap-2 select-none"
              >
                Change PIN Key
              </button>
            </form>
            {pinChangeSuccess && (
              <p className="text-[10px] text-emerald-600 font-bold text-left animate-slideDown">✓ PIN updated successfully! Stored in master Node storage.</p>
            )}
          </div>

        </div>

        {/* PATIENT HISTORIC CLINICAL PAPERS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Records & Prescriptions life */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4 lg:col-span-2">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
                <FileText className="w-5 h-5 text-[#0F766E]" /> Certified Clinical Diagnoses Passport Log
              </h3>
              <p className="text-[11px] text-slate-400">Append-only chronological medical encounters</p>
            </div>

            <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
              {patientRecords.length > 0 ? (
                patientRecords.map((r) => (
                  <div key={r.id} className="border border-slate-200 rounded-xl p-4 bg-slate-50/20 text-xs space-y-3 shadow-sm font-sans">
                    <div className="flex justify-between items-start border-b border-slate-100 pb-2">
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm leading-snug">{r.diagnosis}</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">By {r.doctorName} • {r.facilityName}</p>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">{new Date(r.createdAt).toLocaleDateString()}</span>
                    </div>

                    <div className="space-y-2">
                      <p className="text-slate-650 leading-relaxed"><strong className="text-slate-800 block text-[9px] uppercase font-extrabold">Clinical Findings:</strong> {r.clinicalNotes}</p>
                      
                      {/* Prescription burn block */}
                      <div className="bg-white p-3 rounded-lg border border-slate-150 space-y-2">
                        <div className="flex justify-between items-center">
                          <strong className="text-slate-800 text-[9px] uppercase font-extrabold block">Prescribed Pharmacy Order:</strong>
                          {r.prescriptionDispensed ? (
                            <span className="bg-red-50 text-red-700 border border-red-100 text-[8px] font-black uppercase px-2 py-0.5 rounded tracking-wider animate-fadeIn">
                              {dict.prescriptionBurned}
                            </span>
                          ) : (
                            <span className="bg-teal-50 text-[#0F766E] border border-teal-100 text-[8px] font-black uppercase px-2 py-0.5 rounded tracking-wider bg-emerald-50 text-emerald-800 border-emerald-100">
                              Active Claim Token
                            </span>
                          )}
                        </div>
                        <p className="font-mono text-[11px] text-slate-700 bg-slate-50/50 p-2 rounded leading-normal whitespace-pre-wrap">{r.prescription}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-slate-400 italic">No formal medical records on file under your name.</div>
              )}
            </div>
          </div>

          {/* Laboratory slides summary */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <div className="border-b border-slate-100 pb-2">
              <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5 animate-fadeIn">
                <FlaskConical className="w-4.5 h-4.5 text-[#0F766E]" /> Laboratory Slidework Pathology
              </h3>
              <p className="text-[11px] text-slate-400">Microbiology microscopy details</p>
            </div>

            <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
              {patientLabs.length > 0 ? (
                patientLabs.map((l) => (
                  <div key={l.id} className="border border-slate-150 rounded-lg p-3 bg-slate-50/30 text-xs">
                    <div className="flex justify-between font-bold border-b border-slate-100 pb-1.5 mb-1.5 text-slate-850">
                      <span>{l.testType}</span>
                      <span className={`text-[8px] px-2 py-0.5 rounded font-black border ${
                        l.status === 'Critical' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      }`}>{l.status}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-normal italic">"{l.resultDetails}"</p>
                    {l.attachmentUrl && (
                      <img 
                        src={l.attachmentUrl} 
                        alt="My Lab slide" 
                        className="rounded-lg border border-slate-200 object-cover h-20 w-full mt-2" 
                        referrerPolicy="no-referrer"
                      />
                    )}
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-slate-450 italic">No diagnostic pathology slides logged.</div>
              )}
            </div>
          </div>

        </div>

        {/* HISTORIC TELEMETRY GRAPH */}
        {graphData.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Vitals Monitoring Analytics Trajectory</h4>
              <p className="text-[11px] text-slate-400">Chronological temperature, pulse, and oxygen graphs logged by hospital clinical nurses</p>
            </div>
            
            <div className="h-64 font-sans text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={graphData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorTempPat" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorSpo2Pat" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="time" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', color: '#fff', border: 'none', borderRadius: '8px' }} />
                  <Area type="monotone" dataKey="temp" name="Body Temp (°C)" stroke="#ef4444" fillOpacity={1} fill="url(#colorTempPat)" />
                  <Area type="monotone" dataKey="spo2" name="Oxygen SpO2 (%)" stroke="#10b981" fillOpacity={1} fill="url(#colorSpo2Pat)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* OFFICIAL HIDDEN CERTIFICATE PRINT OUT - MODAL SHOWN FOR VISUAL CHECK OR PRINTING */}
        {showCertificateModal && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-white border border-slate-300 w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden font-sans">
              <div id="official-printable-passport" className="p-8 space-y-6">
                
                {/* Rep of Cameroon Header */}
                <div className="flex justify-between items-center border-b-4 border-[#0F766E] pb-4">
                  <div className="text-left space-y-0.5 text-slate-800">
                    <p className="text-[10px] uppercase font-black tracking-wider text-[#064e3b]">RÉPUBLIQUE DU CAMEROUN</p>
                    <p className="text-[8px] font-bold text-slate-500">PAIX - TRAVAIL - PATRIE</p>
                    <p className="text-[9px] font-black text-[#0F766E] tracking-widest leading-none">MINISTÈRE DE LA SANTÉ PUBLIQUE</p>
                  </div>
                  <div className="text-center font-bold px-3 py-1 bg-teal-50 border border-teal-100 rounded-md text-[#0F766E] text-[10px] select-none">
                    NHRMS CERTIFIED
                  </div>
                  <div className="text-right space-y-0.5 text-slate-800">
                    <p className="text-[10px] uppercase font-black tracking-wider text-[#064e3b]">REPUBLIC OF CAMEROON</p>
                    <p className="text-[8px] font-bold text-slate-500">PEACE - WORK - FATHERLAND</p>
                    <p className="text-[9px] font-black text-[#0F766E] tracking-widest leading-none">MINISTRY OF PUBLIC HEALTH</p>
                  </div>
                </div>

                <div className="text-center space-y-1">
                  <h3 className="text-lg font-black tracking-tight uppercase text-slate-900 border-b border-slate-100 pb-1.5 font-sans">
                    CERTIFICATE OF COMPREHENSIVES CLINICAL IMMUNIZATION
                  </h3>
                  <p className="text-[10px] text-slate-450 italic mt-1 font-sans">Issued under the Secure Sharding Node Database of the Republic of Cameroon</p>
                </div>

                {/* Patient summary details */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 grid grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1">
                    <p className="text-slate-400 font-semibold text-[9px] uppercase">Subject Demographics</p>
                    <p className="font-extrabold text-[#0B1F3A] text-sm">{patientObj.name}</p>
                    <p className="text-[10px]"><strong className="text-slate-500">DoB / Age:</strong> {patientObj.dob}</p>
                    <p className="text-[10px]"><strong className="text-slate-500">National CNI Card:</strong> {patientObj.cniNumber || 'N/A'}</p>
                    <p className="text-[10px]"><strong className="text-slate-500">Registered Mobile:</strong> {patientObj.phone}</p>
                  </div>
                  <div className="space-y-1 border-l border-slate-201 pl-4">
                    <p className="text-slate-400 font-semibold text-[9px] uppercase">Technical Storage Node</p>
                    <p className="font-bold text-emerald-700 flex items-center gap-1 uppercase"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> {patientObj.nodeRegion || 'Centre Node'}</p>
                    <p className="text-[10px]"><strong className="text-slate-500">Blood Class:</strong> <span className="text-red-700 font-black">{patientObj.bloodType}</span></p>
                    <p className="text-[10px]"><strong className="text-slate-500">Allergies:</strong> {patientObj.allergies ? patientObj.allergies.join(', ') : 'None'}</p>
                    <p className="text-[10px]"><strong className="text-slate-500">Verification Hash:</strong> NHRMS-{patientObj.id.toUpperCase()}-VERIFIED</p>
                  </div>
                </div>

                {/* History lists */}
                <div className="space-y-3 font-sans">
                  <p className="font-black text-slate-800 text-[10px] uppercase tracking-wider">Certified Diagnosis & Treatment Diary Archive</p>
                  <table className="w-full text-[11px] text-slate-705 border border-slate-150">
                    <thead>
                      <tr className="bg-slate-100/80 text-left border-b font-extrabold border-slate-202 text-[9px] text-slate-500 uppercase">
                        <th className="p-2">Date</th>
                        <th className="p-2">Primary Diagnosis</th>
                        <th className="p-2">Attending Practitioner / Hospital</th>
                        <th className="p-2">Prescription Filled State</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-150 font-medium">
                      {patientRecords.map((r) => (
                        <tr key={r.id}>
                          <td className="p-2 font-mono whitespace-nowrap">{new Date(r.createdAt).toLocaleDateString()}</td>
                          <td className="p-2 font-bold">{r.diagnosis}</td>
                          <td className="p-2">{r.doctorName} ({r.facilityName})</td>
                          <td className="p-2 font-bold uppercase">{r.prescriptionDispensed ? 'Dispensed' : 'Active (Unclaimed)'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Sign-offs and stamps */}
                <div className="flex justify-between items-end pt-8 text-[11px]">
                  <div className="space-y-0.5 italic text-slate-400">
                    <p>Printed on: {new Date().toLocaleString()}</p>
                    <p>© Republic of Cameroon Ministry of Public Health</p>
                  </div>
                  <div className="text-center space-y-2.5">
                    <div className="bg-[#0F766E]/5 rounded border border-[#0F766E]/20 p-2 border-dashed text-[#0F766E] text-[10px] uppercase font-black font-mono">
                      OFFICIAL MINSANTE GENUINE LEDGER
                    </div>
                    <div className="border-t border-slate-350 min-w-[180px] pt-1">
                      <p className="font-black text-slate-800">Dr. Jean-Pierre Nkolo</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase">Yaoundé Central Hospital Authorized Stamp</p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Modal footer controls */}
              <div className="bg-slate-50 border-t p-4 flex justify-end gap-3 font-sans">
                <button
                  onClick={() => setShowCertificateModal(false)}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold py-2 px-4 rounded-xl"
                >
                  Close Preview
                </button>
                <button
                  onClick={handlePrintCertificate}
                  className="bg-slate-200 hover:bg-slate-350 text-slate-800 text-xs font-bold py-2 px-4 rounded-xl flex items-center gap-1.5 border border-slate-300"
                >
                  <Printer className="w-4 h-4" /> System Print Box
                </button>
                <button
                  onClick={handleDownloadReportFile}
                  className="bg-[#0F766E] hover:bg-teal-800 text-white text-xs font-bold py-2 px-5 rounded-xl flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4" /> Download Medical PDF (.pdf)
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    );
  }

  // Calculate live stats for Clinical personnel and administrators
  const totalPatientsCount = patients.length;
  const criticalResultsCount = labResults.filter(r => r.status === 'Critical').length;
  const pendingAppointments = appointments.filter(a => a.status === 'Scheduled').length;
  
  // Triage count
  const triageRed = patients.filter(p => p.currentTriage === 'RED').length;
  const triageOrange = patients.filter(p => p.currentTriage === 'ORANGE').length;
  const triageYellow = patients.filter(p => p.currentTriage === 'YELLOW').length;
  const triageGreen = patients.filter(p => p.currentTriage === 'GREEN').length;

  return (
    <div className="space-y-6">
      {/* Top Welcome Alert Banner */}
      <div className="bg-gradient-to-r from-[#0B1F3A] via-[#0F766E] to-teal-850 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-10 flex items-center justify-center">
          <HeartPulse className="w-48 h-48 text-white" />
        </div>
        <div className="relative z-10 space-y-2">
          <div className="flex items-center gap-1.5 text-xs text-emerald-300 font-mono tracking-widest uppercase font-bold">
            <Sparkles className="w-4.5 h-4.5" />
            Secure Portal Session Active
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">Bonjour & Welcome back, {currentUser.name}!</h2>
          <p className="text-slate-200 text-xs max-w-xl leading-relaxed">
            You are currently authorized under the role of <span className="text-emerald-300 font-bold uppercase">{currentUser.role.replace('_', ' ')}</span> at {currentUser.facilityId === 'fac-1' ? 'Yaoundé Central Hospital' : 'Partner Health Facility'}. 
            All clinical logs, laboratory slide metrics, and patient consult diaries are monitored for compliance.
          </p>
          
          <div className="pt-2 flex flex-wrap gap-2">
            {currentUser.role === 'doctor' && (
              <button 
                onClick={() => onPageChange('patients')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-all flex items-center gap-1 shadow-sm"
              >
                Add Diagnosis Record <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            {currentUser.role === 'nurse' && (
              <button 
                onClick={() => onPageChange('nurse')}
                className="bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-all flex items-center gap-1 shadow-sm"
              >
                Intake Vitals / Triage <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            {currentUser.role === 'lab_tech' && (
              <button 
                onClick={() => onPageChange('lab')}
                className="bg-indigo-650 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-all flex items-center gap-1 shadow-sm"
              >
                Process Giemsa Results <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            {currentUser.role === 'moh' && (
              <button 
                onClick={() => onPageChange('moh')}
                className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-all flex items-center gap-1 shadow-sm"
              >
                Epidemic Analytics Dashboard <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            {(currentUser.role as any) === 'patient' && (
              <button 
                onClick={() => onPageChange('ai_chat')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-all flex items-center gap-1 shadow-sm"
              >
                Consult Gemini Wellness AI <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            <button 
              onClick={() => onPageChange('diagrams')}
              className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-4 py-2 rounded-lg transition-all flex items-center gap-1"
            >
              Review Architecture Diagrams
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-250 p-4 rounded-xl shadow-sm flex items-center gap-3">
          <div className="bg-teal-50 text-[#0F766E] p-2.5 rounded-lg shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Registered Patients</span>
            <span className="text-xl font-extrabold text-slate-800">{totalPatientsCount}</span>
          </div>
        </div>

        <div className="bg-white border border-slate-250 p-4 rounded-xl shadow-sm flex items-center gap-3">
          <div className="bg-amber-50 text-amber-700 p-2.5 rounded-lg shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Active Appointments</span>
            <span className="text-xl font-extrabold text-slate-800">{pendingAppointments}</span>
          </div>
        </div>

        <div className="bg-white border border-slate-250 p-4 rounded-xl shadow-sm flex items-center gap-3">
          <div className="bg-red-50 text-red-700 p-2.5 rounded-lg shrink-0">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Critical Lab Tests</span>
            <span className="text-xl font-extrabold text-[#991B1B]">{criticalResultsCount}</span>
          </div>
        </div>

        <div className="bg-white border border-slate-250 p-4 rounded-xl shadow-sm flex items-center gap-3">
          <div className="bg-blue-50 text-blue-700 p-2.5 rounded-lg shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">System Clinical Notes</span>
            <span className="text-xl font-extrabold text-slate-800">{records.length}</span>
          </div>
        </div>
      </div>

      {/* Mid Section grids */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left col: Triage Queue Status & Clinical Priority */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
          <div className="border-b border-slate-100 pb-2">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
              <Activity className="w-4.5 h-4.5 text-[#0F766E]" />
              National Emergency Triage Status
            </h3>
            <p className="text-[11px] text-slate-400 font-medium">Active patients urgency categories list</p>
          </div>

          <div className="space-y-3">
            {/* Red */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-650 inline-block"></span>
                  RED Alert (Immediate Resuscitation)
                </span>
                <span className="text-red-700 font-bold">{triageRed} Patients</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-red-650 h-full rounded-full" 
                  style={{ width: `${totalPatientsCount ? (triageRed / totalPatientsCount) * 100 : 0}%` }}
                ></div>
              </div>
            </div>

            {/* Orange */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-500 inline-block"></span>
                  ORANGE (Urgent Clinical Intake)
                </span>
                <span className="text-orange-700 font-bold">{triageOrange} Patients</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-orange-500 h-full rounded-full" 
                  style={{ width: `${totalPatientsCount ? (triageOrange / totalPatientsCount) * 100 : 0}%` }}
                ></div>
              </div>
            </div>

            {/* Yellow */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 inline-block"></span>
                  YELLOW (Moderate Priority)
                </span>
                <span className="text-yellow-700 font-bold">{triageYellow} Patients</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-yellow-400 h-full rounded-full" 
                  style={{ width: `${totalPatientsCount ? (triageYellow / totalPatientsCount) * 100 : 0}%` }}
                ></div>
              </div>
            </div>

            {/* Green */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-505 inline-block"></span>
                  GREEN (Standard / Non-Urget Care)
                </span>
                <span className="text-emerald-700 font-bold">{triageGreen} Patients</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-500 h-full rounded-full" 
                  style={{ width: `${totalPatientsCount ? (triageGreen / totalPatientsCount) * 100 : 0}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="bg-teal-50 border border-teal-100 p-3 rounded-lg text-[11px] text-teal-800 flex gap-1.5 items-start">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              If high-fever, dehydration or malaria symptoms occur, Nurses are instructed to immediately flag profiles as <strong>RED</strong> or <strong>ORANGE</strong>.
            </span>
          </div>
        </div>

        {/* Center col: Recent Critical Lab Findings */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4 lg:col-span-2">
          <div className="border-b border-slate-100 pb-2 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                <FlaskConical className="w-4.5 h-4.5 text-[#0F766E]" />
                Recent Laboratory Pathology Feed
              </h3>
              <p className="text-[11px] text-slate-400 font-medium">Giemsa smear staining & Rapid diagnostic outputs</p>
            </div>
            <button 
              onClick={() => onPageChange('lab_results')}
              className="text-[#0F766E] text-xs font-bold hover:underline"
            >
              Browse Registry
            </button>
          </div>

          <div className="divide-y divide-slate-100 max-h-[220px] overflow-y-auto pr-1">
            {labResults.map((res) => {
              const isCriticalFromStatus = res.status === 'Critical';
              return (
                <div key={res.id} className="py-2.5 flex items-start justify-between gap-2 text-xs first:pt-0 last:pb-0">
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-800">{res.testType}</p>
                    <p className="text-[10px] text-slate-500">
                      Patient: <span className="text-[#0F766E] font-semibold">{res.patientName}</span> • Requested by: {res.requestedByDoctorName}
                    </p>
                    <p className="text-[10px] text-slate-400 italic">Analysis: {res.resultDetails}</p>
                  </div>
                  <div>
                    <span className={`px-2 py-0.5 text-[9px] font-bold rounded-full uppercase border ${
                      res.status === 'Critical' 
                        ? 'bg-red-50 border-red-200 text-red-700' 
                        : res.status === 'Abnormal'
                        ? 'bg-amber-50 border-amber-200 text-amber-700'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    }`}>
                      {res.status}
                    </span>
                    <span className="block text-[9px] text-slate-400 text-right mt-1">
                      {new Date(res.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom section: Cameroon Epidemiology Bulletin Block */}
      <div className="bg-slate-900 border border-slate-850 rounded-2xl p-5 text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1 md:max-w-2/3">
          <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
            <Map className="w-4 h-4 text-emerald-400" />
            Epidemiology Bulletin • Republic of Cameroon MINSANTE
          </h4>
          <p className="text-xs text-slate-350 leading-relaxed font-sans mt-1">
            Severe Cholera risk variables are being tracked dynamically across Extreme-Nord, Littoral, and Centre districts. 
            All facilities are directed to execute standard diagnostic compliance pathways.
          </p>
        </div>
        <button 
          onClick={() => onPageChange('moh')}
          className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-md shrink-0 w-full md:w-auto"
        >
          Review National Stats
        </button>
      </div>

    </div>
  );
}
