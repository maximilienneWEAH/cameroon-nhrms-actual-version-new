import React, { useState, useEffect } from 'react';
import { 
  Building2, Users, Activity, FileText, Calendar, 
  Tag, Map, ShieldCheck, Database, LogOut, Bot, 
  Sparkles, Key, Grid2X2, ArrowRightLeft, Radio, HelpCircle,
  Globe, Wifi, WifiOff, RefreshCw, UserCheck
} from 'lucide-react';

import { User, Patient, MedicalRecord, LabResult, Appointment, Referral, AuditLog } from './types';
import { mockUsers, mockPatients, mockMedicalRecords, mockLabResults, mockAppointments, mockReferrals, mockAuditLogs } from './data/mockData';

// Pages import
import Login from './pages/Login';
import MainDashboard from './pages/MainDashboard';
import PatientManagement from './pages/PatientManagement';
import RoleSpecificWorkspaces from './pages/RoleSpecificWorkspaces';
import ClinicalRecords from './pages/ClinicalRecords';
import AppointmentSystem from './pages/AppointmentSystem';
import ReferralSystem from './pages/ReferralSystem';
import MinistryDashboard from './pages/MinistryDashboard';
import AIChatAssistant from './pages/AIChatAssistant';
import UserManagement from './pages/UserManagement';
import FacilityManagement from './pages/FacilityManagement';
import AuditLogs from './pages/AuditLogs';
import SystemDiagrams from './pages/SystemDiagrams';
import UserProfileSettings from './pages/UserProfileSettings';
import { translations, LanguageCode } from './lib/translations';
import { createUser, syncOfflineDb, updateUserProfile } from './services/api';

export default function App() {
  // Session Authentication State (Starts as null to prompt Portal Login of MINSANTE staff)
  const [currentUser, setCurrentUser] = useState<User | null>(null); 
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Dynamic system and offline states
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>('en');
  const [isOfflineMode, setIsOfflineMode] = useState<boolean>(false);
  const [localUnsyncedCount, setLocalUnsyncedCount] = useState<number>(0);
  const [showHelpModal, setShowHelpModal] = useState<boolean>(false);

  // Stateful databases (Preseeded and linked with localStorage fallback for Offline-First durability)
  const [usersList, setUsersList] = useState<User[]>(mockUsers);
  const [patients, setPatients] = useState<Patient[]>(mockPatients);
  const [records, setRecords] = useState<MedicalRecord[]>(mockMedicalRecords);
  const [labResults, setLabResults] = useState<LabResult[]>(mockLabResults);
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [referrals, setReferrals] = useState<Referral[]>(mockReferrals);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(mockAuditLogs);

  // Restore State on Startup
  useEffect(() => {
    const storedPatients = localStorage.getItem('nhrms_patients');
    const storedRecords = localStorage.getItem('nhrms_records');
    const storedLabs = localStorage.getItem('nhrms_labs');
    const storedAppts = localStorage.getItem('nhrms_appts');
    const storedRefs = localStorage.getItem('nhrms_referrals');
    const storedAudits = localStorage.getItem('nhrms_audits');
    const storedUsers = localStorage.getItem('nhrms_users');
    const storedLang = localStorage.getItem('nhrms_language');
    const storedOffline = localStorage.getItem('nhrms_offline');

    if (storedPatients) setPatients(JSON.parse(storedPatients));
    if (storedRecords) setRecords(JSON.parse(storedRecords));
    if (storedLabs) setLabResults(JSON.parse(storedLabs));
    if (storedAppts) setAppointments(JSON.parse(storedAppts));
    if (storedRefs) setReferrals(JSON.parse(storedRefs));
    if (storedAudits) setAuditLogs(JSON.parse(storedAudits));
    if (storedUsers) setUsersList(JSON.parse(storedUsers));
    if (storedLang) setCurrentLanguage(storedLang as LanguageCode);
    if (storedOffline) setIsOfflineMode(JSON.parse(storedOffline));
  }, []);

  // Sync to local storage on state updates
  useEffect(() => {
    localStorage.setItem('nhrms_patients', JSON.stringify(patients));
  }, [patients]);
  useEffect(() => {
    localStorage.setItem('nhrms_records', JSON.stringify(records));
  }, [records]);
  useEffect(() => {
    localStorage.setItem('nhrms_labs', JSON.stringify(labResults));
  }, [labResults]);
  useEffect(() => {
    localStorage.setItem('nhrms_appts', JSON.stringify(appointments));
  }, [appointments]);
  useEffect(() => {
    localStorage.setItem('nhrms_referrals', JSON.stringify(referrals));
  }, [referrals]);
  useEffect(() => {
    localStorage.setItem('nhrms_audits', JSON.stringify(auditLogs));
  }, [auditLogs]);
  useEffect(() => {
    localStorage.setItem('nhrms_users', JSON.stringify(usersList));
  }, [usersList]);
  useEffect(() => {
    localStorage.setItem('nhrms_language', currentLanguage);
  }, [currentLanguage]);
  useEffect(() => {
    localStorage.setItem('nhrms_offline', JSON.stringify(isOfflineMode));
  }, [isOfflineMode]);

  // Handle active translation dictionary
  const dict = translations[currentLanguage] || translations.en;

  // Helper helper function to log secure event logs
  const logSecurityEvent = (action: string, details: string, actor: User) => {
    const freshLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      action,
      userId: actor.id,
      username: actor.username,
      userRole: actor.role,
      actorId: actor.id,
      actorName: actor.name,
      details,
      ipAddress: '192.168.100.' + Math.floor(Math.random() * 254),
      shaChecksum: 'SHA256-' + Math.random().toString(36).substring(2, 10).toUpperCase() + Math.random().toString(36).substring(2, 6).toUpperCase()
    };
    setAuditLogs(prev => [freshLog, ...prev]);
  };

  // Connection Simulator Sync Routine
  const toggleOfflineSimulator = async () => {
    const nextMode = !isOfflineMode;
    setIsOfflineMode(nextMode);
    
    if (!nextMode) {
      if (localUnsyncedCount > 0) {
        try {
          await syncOfflineDb({
            patients,
            records,
            labResults,
            appointments,
            referrals,
            auditLogs
          });
          setLocalUnsyncedCount(0);
          logSecurityEvent('BACKGROUND_SYNC', 'Bulk uploaded localized clinical additions to central MoH databases successfully.', currentUser!);
          alert("Dynamic sync complete! All unsynced records have been committed to the master server database.");
        } catch (error) {
          console.error("Central Sync failure:", error);
        }
      }
    } else {
      logSecurityEvent('SIMULATE_OUTAGE', 'Simulated connectivity outage activated. Operating on local offline parameters.', currentUser!);
    }
  };

  // 1. Authenticate Logins
  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    logSecurityEvent('LOGIN', `Certified user successfully authenticated clinical session under role ${user.role}.`, user);
  };

  // 2. Clear Session Outcomes
  const handleLogout = () => {
    if (currentUser) {
      logSecurityEvent('LOGOUT', 'User terminated localized clinical session.', currentUser);
    }
    setCurrentUser(null);
    setActiveTab('dashboard');
  };

  // 3. Register fresh Patient demographics card
  const handleAddPatient = (freshPatInput: Omit<Patient, 'id' | 'vitalsHistory'>) => {
    if (!currentUser) return;
    const cleanId = `pat-${Date.now()}`;
    const freshPat: Patient = {
      ...freshPatInput,
      id: cleanId,
      vitalsHistory: []
    };
    setPatients(prev => [freshPat, ...prev]);

    // Securely register corresponding login user context so patient can authenticate in NHRMS
    if (freshPatInput.username) {
      const companionUser: User = {
        id: `usr-${Date.now()}`,
        username: freshPatInput.username,
        password: freshPatInput.password,
        name: freshPatInput.name,
        role: 'patient',
        facilityId: currentUser.facilityId || 'fac-1',
        email: freshPatInput.email || `${freshPatInput.username}@example.com`,
        avatarUrl: `https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=200`
      };
      setUsersList(prev => [...prev, companionUser]);
      
      if (!isOfflineMode) {
        createUser(companionUser).catch(err => console.error(err));
      }
    }
    
    if (isOfflineMode) {
      setLocalUnsyncedCount(prev => prev + 1);
    }
    logSecurityEvent('ADD_PATIENT', `Enrolled patient demographic profile card for "${freshPat.name}" [National ID: ${freshPat.cniNumber || cleanId}]. Registered corresponding login username: "@${freshPat.username}".`, currentUser);
  };

  // 4. Log Bedside Nurse Vitals Intake
  const handleAddVitals = (patientId: string, vitalsInput: any) => {
    if (!currentUser) return;
    
    // Auto-calculate dynamic currentTriage urgency index based on temperature & oxygen
    let triageOutcome: 'GREEN' | 'YELLOW' | 'ORANGE' | 'RED' = 'GREEN';
    const temp = Number(vitalsInput.temperature);
    const oxygen = Number(vitalsInput.oxygenSaturation);

    if (temp >= 40 || oxygen < 90) {
      triageOutcome = 'RED';
    } else if (temp >= 39 || oxygen < 94) {
      triageOutcome = 'ORANGE';
    } else if (temp >= 38) {
      triageOutcome = 'YELLOW';
    }

    setPatients(prev => prev.map(p => {
      if (p.id === patientId) {
        return {
          ...p,
          currentTriage: triageOutcome,
          vitalsHistory: [{
            ...vitalsInput,
            recordedAt: new Date().toISOString()
          }, ...(p.vitalsHistory || [])]
        };
      }
      return p;
    }));

    if (isOfflineMode) {
      setLocalUnsyncedCount(prev => prev + 1);
    }

    const subjectPatient = patients.find(p => p.id === patientId);
    logSecurityEvent('RECORD_VITALS', `Intake vitals for: ${subjectPatient?.name || patientId}. Parameters: Temp: ${vitalsInput.temperature}°C, SpO2: ${vitalsInput.oxygenSaturation}%, BP: ${vitalsInput.bpSystolic}/${vitalsInput.bpDiastolic}. Recalculated triage urgency: ${triageOutcome}.`, currentUser);
  };

  // 5. Append Doctor Consultation Diagnosis Record
  const handleAddDiagnosis = (recordInput: any) => {
    if (!currentUser) return;
    const cleanId = `rec-${Date.now()}`;
    const freshRecord: MedicalRecord = {
      ...recordInput,
      id: cleanId,
      createdAt: new Date().toISOString(),
    };
    setRecords(prev => [freshRecord, ...prev]);

    if (isOfflineMode) {
      setLocalUnsyncedCount(prev => prev + 1);
    }
    logSecurityEvent('ADD_DIAGNOSIS', `Committed primary clinical diagnosis encounter: "${freshRecord.diagnosis}" for patient "${freshRecord.patientName}".`, currentUser);
  };

  // 6. Issue Unsynced Inter-facility Outpatient referral dispatch
  const handleAddReferral = (refInput: any) => {
    if (!currentUser) return;
    const cleanId = `ref-${Date.now()}`;
    const freshRef: Referral = {
      ...refInput,
      id: cleanId,
      createdAt: new Date().toISOString(),
      status: 'Pending'
    };
    setReferrals(prev => [freshRef, ...prev]);

    if (isOfflineMode) {
      setLocalUnsyncedCount(prev => prev + 1);
    }
    logSecurityEvent('DISPATCH_REFERRAL', `Dispatched Outpatient Transfer from ${freshRef.sourceFacilityName} to ${freshRef.targetFacilityName} for Subject patient: "${freshRef.patientName}".`, currentUser);
  };

  // 7. Update Outpatient state transitions
  const handleUpdateReferralStatus = (id: string, nextStatus: 'Pending' | 'Accepted' | 'Rejected' | 'Completed') => {
    if (!currentUser) return;
    setReferrals(prev => prev.map(r => {
      if (r.id === id) {
        return { ...r, status: nextStatus };
      }
      return r;
    }));

    if (isOfflineMode) {
      setLocalUnsyncedCount(prev => prev + 1);
    }

    const subjectRef = referrals.find(r => r.id === id);
    logSecurityEvent('UPDATE_REFERRAL_STATUS', `Transitioned referral ID: ${id} status state to ${nextStatus.toUpperCase()} for "${subjectRef?.patientName}".`, currentUser);
  };

  // Update a specific Patient's confidential biometric consent code
  const handleUpdatePatientPin = (patientId: string, PIN: string) => {
    if (!currentUser) return;
    setPatients(prev => prev.map(p => {
      if (p.id === patientId) {
        return { ...p, consentPin: PIN };
      }
      return p;
    }));

    if (isOfflineMode) {
      setLocalUnsyncedCount(prev => prev + 1);
    }
    logSecurityEvent('UPDATE_CONSENT_PIN', `Patient consent passcode key modified to regulate clinical record locks.`, currentUser);
  };

  // Admin registers a new doctor or nurse credentials statefully
  const handleAddNewUser = async (freshUserOpts: Omit<User, 'id'>) => {
    if (!currentUser) return;
    const cleanId = `usr-${Date.now()}`;
    const completeUser: User = {
      ...freshUserOpts,
      id: cleanId,
    };
    setUsersList(prev => [...prev, completeUser]);

    if (!isOfflineMode) {
      try {
        await createUser(completeUser);
      } catch (err) {
        console.error("Error creating user remotely:", err);
      }
    } else {
      setLocalUnsyncedCount(prev => prev + 1);
    }

    logSecurityEvent('ADD_PRACTITIONER', `Admin registered clinical worker: "${completeUser.name}" with legal login handle "@${completeUser.username}" [Facility: ${completeUser.facilityId}].`, currentUser);
  };

  const handleDeleteUser = async (userId: string) => {
    if (!currentUser) return;
    setUsersList(prev => prev.filter(u => u.id !== userId));
    logSecurityEvent('DELETE_USER', `Admin deleted user ID: "${userId}".`, currentUser);
  };


  // 8. Book Patient Consultation Appointment
  const handleBookAppointment = (apptInput: any) => {
    if (!currentUser) return;
    const cleanId = `apt-${Date.now()}`;
    const freshAppt: Appointment = {
      ...apptInput,
      id: cleanId,
      createdAt: new Date().toISOString()
    };
    setAppointments(prev => [freshAppt, ...prev]);
    logSecurityEvent('BOOK_APPOINTMENT', `Scheduled consultation calendar slot for patient: ${freshAppt.patientName} with ${freshAppt.doctorName} on ${new Date(freshAppt.dateTime).toLocaleDateString()}`, currentUser);
  };

  // 9. Update Appointment results
  const handleUpdateApptStatus = (id: string, status: 'Scheduled' | 'Completed' | 'Cancelled' | 'Confirmed' | 'Rejected') => {
    if (!currentUser) return;
    setAppointments(prev => prev.map(a => {
      if (a.id === id) {
        return { ...a, status };
      }
      return a;
    }));

    const targetAppt = appointments.find(a => a.id === id);
    logSecurityEvent('UPDATE_APPOINTMENT', `Updated visit ID: ${id} to state: ${status}`, currentUser);
  };

  // 10. Doctor pathologists request
  const handleAddTestRequest = (testInput: any) => {
    if (!currentUser) return;
    const cleanId = `lab-${Date.now()}`;
    const freshRequest: LabResult = {
      ...testInput,
      id: cleanId,
      createdAt: new Date().toISOString(),
      status: 'Normal'
    };
    setLabResults(prev => [freshRequest, ...prev]);
    logSecurityEvent('REQUEST_LAB_TEST', `Dispatched pathology laboratory analysis requisition: ${freshRequest.testType} for Subject: ${freshRequest.patientName}`, currentUser);
  };

  // 11. Lab Result Upload results
  const handleUploadLabResult = (resultInput: any) => {
    if (!currentUser) return;
    
    // Check if we are updating an existing test order or adding a new completed report
    const cleanId = `lab-${Date.now()}`;
    const freshResult: LabResult = {
      ...resultInput,
      id: cleanId,
      createdAt: new Date().toISOString()
    };

    setLabResults(prev => [freshResult, ...prev]);

    // If laboratory status is marked as Critical, auto elevate patient triage levels to RED dynamically to prompt nurse queue!
    if (resultInput.status === 'Critical') {
      setPatients(pList => pList.map(pat => {
        if (pat.id === resultInput.patientId) {
          return { ...pat, currentTriage: 'RED' };
        }
        return pat;
      }));
    }

    logSecurityEvent('UPLOAD_LAB_RESULT', `Completed biochemical stain assay for: ${resultInput.patientName}. Test type: ${resultInput.testType}. Pathological outcome indicator: ${resultInput.status}.`, currentUser);
  };

  // Render Login flow if unauthenticated - using usersList state statefully to let added practitioners login!
  if (!currentUser) {
    return <Login onLoginSuccess={handleLoginSuccess} availableUsers={usersList} />;
  }

  // Sidebar Menu Items
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard Home', icon: Grid2X2 },
    { id: 'patients', name: 'Patient Directory', icon: Users },
    { id: 'workspaces', name: 'Bedside Workspaces', icon: Activity },
    { id: 'records', name: 'Medical Records', icon: FileText },
    { id: 'appointments', name: 'Appointments Planner', icon: Calendar },
    { id: 'referrals', name: 'Referral Transfers', icon: Tag },
    { id: 'moh_stats', name: 'Epidemiology monitor', icon: Map },
    { id: 'ai_chat', name: 'Gemini Health AI', icon: Bot },
    { id: 'practitioners', name: 'Personnel Directory', icon: ShieldCheck },
    { id: 'facilities', name: 'Facilities Sorter', icon: Building2 },
    { id: 'security_audit', name: 'Security Audit logs', icon: Database },
    { id: 'diagrams', name: 'Architecture diagrams', icon: HelpCircle },
    { id: 'profile', name: 'My Certified Profile', icon: UserCheck }
  ];

  // Dynamic localization for Sidebar Menu Items
  const getMenuTranslatedName = (id: string, normalName: string) => {
    switch (id) {
      case 'dashboard': return dict.dashboard;
      case 'patients': return dict.patientDirectory;
      case 'workspaces': return "Bedside Workspaces";
      case 'records': return dict.medicalRecords;
      case 'appointments': return "Appointments Planner";
      case 'referrals': return dict.referrals;
      case 'moh_stats': return "Epidemiology monitor";
      case 'ai_chat': return dict.geminiAssistant;
      case 'practitioners': return dict.adminUsers;
      case 'facilities': return dict.facilities;
      case 'security_audit': return dict.auditLogs;
      case 'diagrams': return dict.systemDiagrams;
      case 'profile': return dict.profileSettings;
      default: return normalName;
    }
  };

  // Filter accessible tabs by actual role for strict authorization compliance
  const allowedMenuItems = menuItems.filter((item) => {
    const role = currentUser.role;
    if (role === 'admin') {
      return ['dashboard', 'practitioners', 'facilities', 'security_audit', 'diagrams', 'profile'].includes(item.id);
    }
    if (role === 'moh') {
      return ['dashboard', 'moh_stats', 'facilities', 'security_audit', 'profile'].includes(item.id);
    }
    if (role === 'doctor') {
      return ['dashboard', 'patients', 'workspaces', 'records', 'appointments', 'referrals', 'ai_chat', 'profile'].includes(item.id);
    }
    if (role === 'nurse') {
      return ['dashboard', 'patients', 'workspaces', 'appointments', 'profile'].includes(item.id);
    }
    if (role === 'lab_tech') {
      return ['dashboard', 'workspaces', 'profile'].includes(item.id);
    }
    if (role === 'patient') {
      return ['dashboard', 'ai_chat', 'profile'].includes(item.id);
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#F4F7FA] flex text-slate-800">
      
      {/* 1. LEFT SIDEBAR NAVIGATION PANEL */}
      <aside className="w-64 bg-[#0B1F3A] text-slate-300 flex flex-col justify-between shrink-0 border-r border-[#0F766E]/20 relative z-25">
        
        {/* Ministry Top Header Branding */}
        <div>
          <div className="bg-[#08172c] px-6 py-6 border-b border-[#0F766E]/30 text-center relative">
            <div className="absolute top-2 right-2 flex gap-1">
              <span className={`w-2 h-2 rounded-full ${isOfflineMode ? 'bg-amber-500' : 'bg-emerald-500 animate-ping'}`}></span>
              <span className={`w-2 h-2 rounded-full ${isOfflineMode ? 'bg-amber-500' : 'bg-emerald-500'}`}></span>
            </div>
            
            <h1 className="text-sm font-black tracking-widest text-white font-sans uppercase">NHRMS CAMEROON</h1>
            <p className="text-[9px] text-[#0F766E] font-mono tracking-widest font-black uppercase mt-1">MINISTRY OF PUBLIC HEALTH</p>
          </div>
          
          {/* Connected User Profile Widget banner */}
          <div className="px-4 py-4 border-b border-white/5 bg-white/5 text-xs text-slate-350 space-y-2 font-semibold">
            <div className="flex items-center gap-2.5">
              <img 
                src={currentUser.avatarUrl} 
                alt={currentUser.name} 
                className="w-10 h-10 rounded-full border border-teal-500/30 object-cover"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="text-white font-bold leading-normal text-xs">{currentUser.name}</p>
                <span className="text-[10px] text-emerald-400 uppercase font-bold tracking-wider">{currentUser.role.replace('_', ' ')}</span>
              </div>
            </div>
            <div className="text-[9px] bg-[#0F766E]/20 text-teal-200 py-1 px-2 rounded-md font-medium">
              Facility: {currentUser.facilityId === 'fac-1' ? 'Yaoundé Central Hospital' : 'Partner Clinic'}
            </div>
          </div>

          {/* Nav links */}
          <nav className="p-3 space-y-1 font-semibold text-xs font-sans">
            {allowedMenuItems.map((item) => {
              const IconComp = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 py-2.5 px-3 rounded-lg transition-all ${
                    isActive 
                      ? 'bg-[#0F766E] text-white shadow font-bold' 
                      : 'hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <IconComp className={`w-4.5 h-4.5 ${isActive ? 'text-emerald-300' : 'text-slate-400'}`} />
                  <span>{getMenuTranslatedName(item.id, item.name)}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sign-out button */}
        <div className="p-3 border-t border-white/10 space-y-2.5 font-semibold text-[11px]">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 py-2 px-3 text-slate-400 hover:text-red-400 rounded-lg transition-colors hover:bg-red-500/5 text-xs inline-block"
          >
            <LogOut className="w-4 h-4 text-red-400" />
            <span>{dict.logout}</span>
          </button>
        </div>
      </aside>

      {/* 2. MAIN APPLICATION CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 max-w-7xl mx-auto block overflow-hidden">
        
        {/* Global Action Header Banner bar */}
        <header className="h-16 bg-white border-b border-slate-205 px-6 flex items-center justify-between shrink-0 relative z-20">
          <div className="flex items-center gap-2.5 font-sans">
            <span className={`text-[9px] font-bold py-1 px-2 rounded font-mono ${isOfflineMode ? 'bg-amber-500 text-white' : 'bg-red-650 text-white animate-pulse'}`}>
              {isOfflineMode ? 'OFFLINE DISASTER SYSTEM' : 'LIVE SECURE CLOUD GATEWAY'}
            </span>
            <span className="text-[#0B1F3A] font-bold text-xs hidden sm:inline">National Health records router</span>
          </div>

          <div className="flex items-center gap-3 font-sans text-xs font-semibold">
            {/* Help & Docs Trigger */}
            <button
              onClick={() => setShowHelpModal(true)}
              className="bg-[#0B1F3A] hover:bg-slate-900 border border-slate-200 text-white font-bold py-1.5 px-3 rounded-full flex flex-row items-center gap-1.5 transition-all text-[11px] h-8 shadow-sm cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Help & Docs</span>
            </button>

            {/* Unsynced alerts badge */}
            {localUnsyncedCount > 0 && (
              <span className="bg-amber-500 text-white font-extrabold px-3 py-1 rounded-full animate-bounce text-[10px] flex items-center gap-1">
                <RefreshCw className="w-3 h-3 animate-spin" />
                {localUnsyncedCount} changes queued
              </span>
            )}

            {/* Offline simulator switch */}
            <button
              onClick={toggleOfflineSimulator}
              className={`py-1.5 px-3 rounded-full font-bold flex items-center gap-1.5 border transition-all text-[11px] ${
                isOfflineMode 
                  ? 'bg-amber-50 border-amber-300 text-amber-700 hover:bg-amber-100' 
                  : 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
              }`}
            >
              {isOfflineMode ? (
                <>
                  <WifiOff className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
                  <span>{dict.offlineMode}</span>
                </>
              ) : (
                <>
                  <Wifi className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Gateway Online</span>
                </>
              )}
            </button>

            <div className="hidden sm:flex items-center gap-1 bg-slate-105 border border-slate-200 py-1.5 px-3 rounded-full text-slate-500">
              <Radio className={`w-3.5 h-3.5 ${isOfflineMode ? 'text-amber-500 animate-pulse' : 'text-emerald-500 animate-pulse'}`} />
              <span>Gateway: Yaoundé Core Node v4.1</span>
            </div>
            <span className="font-mono text-slate-450 font-bold hidden md:inline">{new Date().toDateString()}</span>
          </div>
        </header>

        {/* Dynamic Inner views container loader */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-6xl mx-auto space-y-6">
            
            {activeTab === 'dashboard' && (
              <MainDashboard 
                currentUser={currentUser} 
                patients={patients} 
                labResults={labResults} 
                appointments={appointments}
                records={records}
                onPageChange={(p) => setActiveTab(p)}
                currentLanguage={currentLanguage}
                onUpdatePatientPin={handleUpdatePatientPin}
                onBookAppointment={handleBookAppointment}
                onUpdateStatus={handleUpdateApptStatus}
                availableUsers={usersList}
              />
            )}

            {activeTab === 'patients' && (
              <PatientManagement 
                patients={patients}
                onAddPatient={handleAddPatient}
                onAddVitals={handleAddVitals}
                onAddDiagnosis={handleAddDiagnosis}
                onAddReferral={handleAddReferral}
                onAddTestRequest={handleAddTestRequest}
                currentUser={currentUser}
                records={records}
                results={labResults}
                referrals={referrals}
              />
            )}

            {activeTab === 'workspaces' && (
              <RoleSpecificWorkspaces
                currentUser={currentUser}
                patients={patients}
                labResults={labResults}
                records={records}
                referrals={referrals}
                onAddVitals={handleAddVitals}
                onAddDiagnosis={handleAddDiagnosis}
                onAddReferral={handleAddReferral}
                onAddTestRequest={handleAddTestRequest}
                onUploadLabResult={handleUploadLabResult}
              />
            )}

            {activeTab === 'records' && (
              <ClinicalRecords records={records} />
            )}

            {activeTab === 'appointments' && (
              <AppointmentSystem
                appointments={appointments}
                patients={patients}
                onBookAppointment={handleBookAppointment}
                onUpdateStatus={handleUpdateApptStatus}
                currentUser={currentUser}
              />
            )}

            {activeTab === 'referrals' && (
              <ReferralSystem
                referrals={referrals}
                patients={patients}
                onAddReferral={handleAddReferral}
                onUpdateReferralStatus={handleUpdateReferralStatus}
                currentUser={currentUser}
              />
            )}

            {activeTab === 'moh_stats' && (
              <MinistryDashboard 
                patients={patients} 
                results={labResults} 
                records={records} 
              />
            )}

            {activeTab === 'ai_chat' && (
              <AIChatAssistant />
            )}

            {activeTab === 'practitioners' && (
              <UserManagement 
                users={usersList} 
                onAddUser={handleAddNewUser} 
                onDeleteUser={handleDeleteUser}
                currentUser={currentUser} 
              />
            )}

            {activeTab === 'facilities' && (
              <FacilityManagement currentUser={currentUser} />
            )}

            {activeTab === 'security_audit' && (
              <AuditLogs logs={auditLogs} />
            )}

            {activeTab === 'diagrams' && (
              <SystemDiagrams />
            )}

            {activeTab === 'profile' && (
              <UserProfileSettings
                currentUser={currentUser}
                onUpdateCurrentUser={(updatedUser) => {
                  setCurrentUser(updatedUser);
                  setUsersList(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
                  if (updatedUser.role === 'patient') {
                    setPatients(prev => prev.map(p => {
                      if (p.name === currentUser?.name || p.email === currentUser?.email) {
                        return {
                          ...p,
                          name: updatedUser.name,
                          email: updatedUser.email,
                          avatarUrl: updatedUser.avatarUrl,
                        };
                      }
                      return p;
                    }));
                  }
                }}
                currentLanguage={currentLanguage}
                onChangeLanguage={(lang) => setCurrentLanguage(lang)}
                onSaveProfileApi={async (updatedData) => {
                  await updateUserProfile(currentUser.id, updatedData);
                }}
              />
            )}

          </div>
        </main>
      </div>

      {showHelpModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white border border-slate-350 w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden font-sans">
            
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0B1F3A] to-[#0F766E] text-white p-5 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-emerald-400" />
                <div>
                  <h3 className="font-extrabold text-sm uppercase tracking-wide">NHRMS Help Center & Quick Guides</h3>
                  <p className="text-[10px] text-teal-200">Official Cameroon Ministry of Public Health Technical Documentation</p>
                </div>
              </div>
              <button
                onClick={() => setShowHelpModal(false)}
                className="bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs py-1.5 px-3 rounded-lg animate-none"
              >
                ✕ Close
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 space-y-6 max-h-[500px] overflow-y-auto text-xs leading-normal">
              
              {/* Intro Section */}
              <div className="bg-teal-50 border border-teal-100 p-4 rounded-xl space-y-2">
                <h4 className="font-bold text-teal-900 border-b border-teal-200/50 pb-1 uppercase tracking-tight text-xs flex items-center gap-1">
                  🇨🇲 Cameroon NHRMS core mandate
                </h4>
                <p className="text-teal-850">
                  The National Health Records Management System (NHRMS) is designed under official Ministry guidelines to modernize patient information delivery across clinics, regional hospitals, and observation centers. The system guarantees secure records access, offline fault tolerance, and streamlined referral paths.
                </p>
              </div>

              {/* Role Specific Instructions Grid */}
              <div className="space-y-3">
                <h4 className="font-black text-slate-855 uppercase tracking-widest text-[10px]">Role-Specific Operational Guidelines</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  <div className="border border-slate-200 p-3.5 rounded-xl space-y-1.5 bg-slate-50/50">
                    <p className="font-extrabold text-[#0F766E] uppercase text-[10px] flex items-center gap-1">
                      👤 Direct Patient Card
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-slate-600 pl-1">
                      <li><strong>Access Medical summary:</strong> Click 'Download Medical PDF summary' to save a certified clinical ledger record of your treatments.</li>
                      <li><strong>Verify Security Access PIN:</strong> Update your 4-digit consensus PIN underneath your demographic panel to secure records from unconsented access.</li>
                      <li><strong>Track vitals:</strong> Review real-time temperature, pulse, and oxygen saturation vectors updated by nurses.</li>
                    </ul>
                  </div>

                  <div className="border border-slate-200 p-3.5 rounded-xl space-y-1.5 bg-slate-50/50">
                    <p className="font-extrabold text-[#0f766e] uppercase text-[10px] flex items-center gap-1">
                      🩺 Registered Nurse (RN)
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-slate-600 pl-1">
                      <li><strong>Patient card Intake (Triage):</strong> Input demographic info, blood profiles, and determine triaging colors (Red, Orange, Yellow, Green).</li>
                      <li><strong>Consultation Scheduler:</strong> Nurses are authorized to schedule appointments on behalf of any patient, but are strictly blocked from changing scheduled visit outcomes.</li>
                    </ul>
                  </div>

                  <div className="border border-slate-200 p-3.5 rounded-xl space-y-1.5 bg-slate-50/50">
                    <p className="font-extrabold text-[#0f766e] uppercase text-[10px] flex items-center gap-1">
                      🥼 Medical Doctor (Dr.)
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-slate-600 pl-1">
                      <li><strong>Clinical Recording:</strong> Enact certified diagnosis statements, record patient vital trends, and prescribe medications like Artermether-Lumefantrine for uncomplicated malaria.</li>
                      <li><strong>Appointment Decisions:</strong> View Patient scheduler list, select <strong>Confirm</strong>, <strong>Reject</strong>, or observe records of Scheduled visits.</li>
                    </ul>
                  </div>

                  <div className="border border-slate-200 p-3.5 rounded-xl space-y-1.5 bg-slate-50/50">
                    <p className="font-extrabold text-[#0f766e] uppercase text-[10px] flex items-center gap-1">
                      🔬 Lab Technologist
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-slate-600 pl-1">
                      <li><strong>EHR Upload panel:</strong> Upload lab assessments, blood biochemistry results, and coordinate diagnostic file links.</li>
                      <li><strong>File Support Extensions:</strong> Fully compatible with digital X-Rays, high frequency ultrasound file indexes, and patient profile vectors.</li>
                    </ul>
                  </div>

                  <div className="border border-slate-200 p-3.5 rounded-xl space-y-1.5 bg-slate-50/50">
                    <p className="font-extrabold text-[#0f766e] uppercase text-[10px] flex items-center gap-1">
                      🏦 Ministry of Health (MOH)
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-slate-600 pl-1">
                      <li><strong>National stats overview:</strong> Access real-time clinical registries, geographical maps, and key national indicators of malaria/cholera.</li>
                      <li><strong>Epidemic analytics:</strong> Inspect predictive timelines and evaluate regional hotspot indexes dynamically.</li>
                    </ul>
                  </div>

                  <div className="border border-slate-200 p-3.5 rounded-xl space-y-1.5 bg-slate-50/50">
                    <p className="font-extrabold text-[#0f766e] uppercase text-[10px] flex items-center gap-1">
                      🔑 System Administrator
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-slate-600 pl-1">
                      <li><strong>Global User Management:</strong> Create, confirm, and securely delete certified users of any system role.</li>
                      <li><strong>Audit trail logging:</strong> Monitor secure system access and cryptographic blockchain logs for unauthorized operations.</li>
                    </ul>
                  </div>

                </div>
              </div>

              {/* Common FAQs */}
              <div className="space-y-3 font-sans">
                <h4 className="font-black text-slate-800 uppercase tracking-widest text-[10px]">Frequently Asked Questions (Faqs)</h4>
                
                <div className="space-y-2.5">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <p className="font-bold text-slate-800">Q: How do I recover my security access PIN?</p>
                    <p className="text-slate-505 mt-0.5">A: On the landing login screen, click "Forgot Key PIN?", enter your certified corporate email, and the secure simulated email router will retrieve your system access key instantly.</p>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <p className="font-bold text-slate-800">Q: How does offline mode sync medical records?</p>
                    <p className="text-slate-505 mt-0.5">A: All diagnostic cards, appointments, or edits are queued locally inside standard browser localStorage. Once gateway connectivity is restored, click the sync button to publish pending batches to the national cloud ledger.</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Close Footer Button Bar */}
            <div className="bg-slate-50 border-t p-4 flex justify-end font-sans">
              <button
                onClick={() => setShowHelpModal(false)}
                className="bg-[#0B1F3A] hover:bg-slate-900 text-white font-bold py-2 px-6 rounded-xl text-xs"
              >
                Acknowledge Guides
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
