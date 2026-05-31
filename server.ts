import express from "express";
import path from "path";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Preseeded data built-in to prevent bundle/path compilation errors
const mockFacilities = [
  {
    id: 'fac-1',
    name: 'Yaoundé Central Hospital',
    type: 'General Hospital',
    region: 'Centre',
    city: 'Yaoundé',
    bedsCount: 450,
    doctorsCount: 88,
    nursesCount: 220,
    ventilatorsCount: 30,
    oxygenCapacityLiters: 15000,
  },
  {
    id: 'fac-2',
    name: 'Laquintinie Hospital Douala',
    type: 'General Hospital',
    region: 'Littoral',
    city: 'Douala',
    bedsCount: 520,
    doctorsCount: 95,
    nursesCount: 260,
    ventilatorsCount: 35,
    oxygenCapacityLiters: 18000,
  },
  {
    id: 'fac-3',
    name: 'Bamenda Regional Hospital',
    type: 'Regional Hospital',
    region: 'Nord-Ouest',
    city: 'Bamenda',
    bedsCount: 280,
    doctorsCount: 40,
    nursesCount: 110,
    ventilatorsCount: 15,
    oxygenCapacityLiters: 8000,
  },
  {
    id: 'fac-4',
    name: 'Limbe Regional Hospital',
    type: 'Regional Hospital',
    region: 'Sud-Ouest',
    city: 'Limbe',
    bedsCount: 210,
    doctorsCount: 32,
    nursesCount: 90,
    ventilatorsCount: 10,
    oxygenCapacityLiters: 6000,
  },
  {
    id: 'fac-5',
    name: 'Maroua Regional Hospital',
    type: 'Regional Hospital',
    region: 'Extreme-Nord',
    city: 'Maroua',
    bedsCount: 300,
    doctorsCount: 25,
    nursesCount: 105,
    ventilatorsCount: 8,
    oxygenCapacityLiters: 5000,
  }
];

const mockUsers = [
  {
    id: 'usr-1',
    username: 'dr.nkolo',
    name: 'Dr. Jean-Pierre Nkolo',
    role: 'doctor',
    facilityId: 'fac-1',
    email: 'jp.nkolo@health.gov.cm',
    avatarUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200',
    specialty: 'Internal Medicine & Infectious Diseases',
    licenseNumber: 'ONMC-2015-88392'
  },
  {
    id: 'usr-2',
    username: 'nurse.ngoh',
    name: 'Nurse Clarisse Ngoh',
    role: 'nurse',
    facilityId: 'fac-1',
    email: 'clarisse.ngoh@health.gov.cm',
    avatarUrl: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'usr-3',
    username: 'lab.fofana',
    name: 'Tech. Amadou Fofana',
    role: 'lab_tech',
    facilityId: 'fac-1',
    email: 'amadou.fofana@health.gov.cm',
    avatarUrl: 'https://images.unsplash.com/photo-1579154204601-01588f351167?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'usr-4',
    username: 'admin.mbeh',
    name: 'Mbeh Emmanuel',
    role: 'admin',
    facilityId: 'fac-1',
    email: 'emmanuel.mbeh@health.gov.cm',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'usr-5',
    username: 'minsante.foe',
    name: 'Dr. Manaouda Foe (MOH Directorate)',
    role: 'moh',
    facilityId: 'fac-1',
    email: 'manaouda.foe@minsante.gov.cm',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'usr-6',
    username: 'patient.talla',
    name: 'Talla Steve Landry',
    role: 'patient',
    facilityId: 'fac-1',
    email: 'steve.talla@live.com',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200'
  }
];

const mockPatients = [
  {
    id: 'pat-1',
    cniNumber: '1102948271',
    name: 'Ndikum Célestine Nchang',
    gender: 'F',
    dob: '1988-11-23',
    phone: '+237 677 82 91 02',
    email: 'celestine.ndikum@gmail.com',
    address: 'Bastos, Yaoundé',
    region: 'Centre',
    bloodType: 'O+',
    allergies: ['Penicillin', 'Sulfa Drugs'],
    emergencyContact: {
      name: 'Ndikum Peter',
      relationship: 'Spouse',
      phone: '+237 699 91 22 34'
    },
    currentTriage: 'YELLOW',
    vitalsHistory: [
      {
        bpSystolic: 135,
        bpDiastolic: 85,
        temperature: 38.8,
        oxygenSaturation: 97,
        pulseRate: 98,
        recordedBy: 'Nurse Clarisse Ngoh',
        recordedAt: '2026-05-30T10:00:00Z'
      },
      {
        bpSystolic: 125,
        bpDiastolic: 80,
        temperature: 37.2,
        oxygenSaturation: 98,
        pulseRate: 84,
        recordedBy: 'Nurse Clarisse Ngoh',
        recordedAt: '2026-05-28T09:15:00Z'
      }
    ]
  },
  {
    id: 'pat-2',
    cniNumber: '1098273641',
    name: 'Talla Steve Landry',
    gender: 'M',
    dob: '1995-04-12',
    phone: '+237 691 12 43 55',
    email: 'steve.talla@live.com',
    address: 'Bonapriso, Douala',
    region: 'Littoral',
    bloodType: 'B+',
    allergies: ['Dust Mites'],
    emergencyContact: {
      name: 'Talla Marguerite',
      relationship: 'Mother',
      phone: '+237 673 88 44 11'
    },
    currentTriage: 'GREEN',
    vitalsHistory: [
      {
        bpSystolic: 120,
        bpDiastolic: 80,
        temperature: 36.8,
        oxygenSaturation: 99,
        pulseRate: 72,
        recordedBy: 'Nurse Clarisse Ngoh',
        recordedAt: '2026-05-29T14:30:00Z'
      }
    ]
  },
  {
    id: 'pat-3',
    cniNumber: '1154627192',
    name: 'Aboubakar Alim',
    gender: 'M',
    dob: '1974-07-05',
    phone: '+237 655 41 82 99',
    email: 'aboubakar.alim@gmail.com',
    address: 'Gada-Mabanga, Maroua',
    region: 'Extreme-Nord',
    bloodType: 'A+',
    allergies: ['Aspirin'],
    emergencyContact: {
      name: 'Aboubakar Mariam',
      relationship: 'Daughter',
      phone: '+237 691 22 00 11'
    },
    currentTriage: 'RED',
    vitalsHistory: [
      {
        bpSystolic: 165,
        bpDiastolic: 105,
        temperature: 39.5,
        oxygenSaturation: 91,
        pulseRate: 115,
        recordedBy: 'Nurse Clarisse Ngoh',
        recordedAt: '2026-05-30T16:45:00Z'
      }
    ]
  },
  {
    id: 'pat-4',
    cniNumber: '1047289173',
    name: 'Eposi Hannah Rose',
    gender: 'F',
    dob: '2001-09-14',
    phone: '+237 671 22 34 56',
    email: 'eposi.hannah@gmail.com',
    address: 'Molyko, Buea',
    region: 'Sud-Ouest',
    bloodType: 'O-',
    allergies: [],
    emergencyContact: {
      name: 'Eposi Peter Long',
      relationship: 'Father',
      phone: '+237 674 11 99 22'
    },
    currentTriage: 'ORANGE',
    vitalsHistory: [
      {
        bpSystolic: 110,
        bpDiastolic: 70,
        temperature: 39.1,
        oxygenSaturation: 95,
        pulseRate: 104,
        recordedBy: 'Nurse Mary Manyi',
        recordedAt: '2026-05-30T11:20:00Z'
      }
    ]
  }
];

const mockMedicalRecords = [
  {
    id: 'rec-1',
    patientId: 'pat-1',
    patientName: 'Ndikum Célestine Nchang',
    doctorId: 'usr-1',
    doctorName: 'Dr. Jean-Pierre Nkolo',
    facilityId: 'fac-1',
    facilityName: 'Yaoundé Central Hospital',
    diagnosis: 'Uncomplicated Malaria & Severe Headache',
    clinicalNotes: 'Patient presented with headache, chills, and muscle pain. Rapid diagnostics confirm Malaria falciparum count is high. High temperature logged. Lungs clear, no indicators of cerebral malaria. Discharged to self-isolation with oral prescription.',
    prescription: 'Artesunate-Amodiaquine (Coarsucam): 1 tab morning & evening for 3 days.\nParacetamol 500mg: 1 tab every 6 hours as needed for fever.',
    treatmentPlan: 'Hydrate well. Review at local clinic if fever persists beyond 3 days. Return immediately if persistent vomiting or severe lethargy occurs.',
    createdAt: '2026-05-30T10:30:00Z'
  },
  {
    id: 'rec-2',
    patientId: 'pat-2',
    patientName: 'Talla Steve Landry',
    doctorId: 'usr-1',
    doctorName: 'Dr. Jean-Pierre Nkolo',
    facilityId: 'fac-1',
    facilityName: 'Yaoundé Central Hospital',
    diagnosis: 'Hypertension Management Revision',
    clinicalNotes: 'Follow-up for chronic essential hypertension. Checked blood pressure on active treatment. Stated good compliance with lifestyle adjustments including sodium reduction. Current vitals stable.',
    prescription: 'Amlodipine 5mg: 1 tab daily at night.\nLisinopril 10mg: 1 tab daily in morning.',
    treatmentPlan: 'Continue sodium-restricted diet, routine light exercise 3 times a week. Weekly self BP diaries to be compiled.',
    createdAt: '2026-05-29T15:00:00Z'
  }
];

const mockLabResults = [
  {
    id: 'lab-res-1',
    patientId: 'pat-1',
    patientName: 'Ndikum Célestine Nchang',
    requestedByDoctorId: 'usr-1',
    requestedByDoctorName: 'Dr. Jean-Pierre Nkolo',
    testType: 'Malaria Blood Smear (Giemsa Stain)',
    laboratoryTechnicianId: 'usr-3',
    laboratoryTechnicianName: 'Tech. Amadou Fofana',
    resultDetails: 'Plasmodium falciparum trophozoites found. Density: 12,500/uL (+3 scale). Red Blood Cells outline normal. White Blood Cells normal range.',
    status: 'Abnormal',
    attachmentUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=300',
    createdAt: '2026-05-30T11:15:00Z'
  },
  {
    id: 'lab-res-2',
    patientId: 'pat-3',
    patientName: 'Aboubakar Alim',
    requestedByDoctorId: 'usr-1',
    requestedByDoctorName: 'Dr. Jean-Pierre Nkolo',
    testType: 'Cholera Rapid Diagnostics (Vibrio cholerae)',
    laboratoryTechnicianId: 'usr-3',
    laboratoryTechnicianName: 'Tech. Amadou Fofana',
    resultDetails: 'Antigen test positive for Vibrio cholerae O1, Inaba strain. Electrolytes panel shows severe hypokalemia and metabolic acidosis.',
    status: 'Critical',
    attachmentUrl: 'https://images.unsplash.com/photo-1532187863486-abf9d39d66e8?auto=format&fit=crop&q=80&w=300',
    createdAt: '2026-05-30T17:00:00Z'
  }
];

const mockAppointments = [
  {
    id: 'appt-1',
    patientId: 'pat-1',
    patientName: 'Ndikum Célestine Nchang',
    doctorId: 'usr-1',
    doctorName: 'Dr. Jean-Pierre Nkolo',
    facilityId: 'fac-1',
    facilityName: 'Yaoundé Central Hospital',
    dateTime: '2026-06-03T09:00:00Z',
    status: 'Scheduled',
    reason: 'Follow-up on malaria recovery and blood count review.'
  },
  {
    id: 'appt-2',
    patientId: 'pat-2',
    patientName: 'Talla Steve Landry',
    doctorId: 'usr-1',
    doctorName: 'Dr. Jean-Pierre Nkolo',
    facilityId: 'fac-1',
    facilityName: 'Yaoundé Central Hospital',
    dateTime: '2026-05-30T14:00:00Z',
    status: 'Completed',
    reason: 'Hypertension monthly repeat and blood biochemistry panel check.'
  },
  {
    id: 'appt-3',
    patientId: 'pat-4',
    patientName: 'Eposi Hannah Rose',
    doctorId: 'usr-1',
    doctorName: 'Dr. Jean-Pierre Nkolo',
    facilityId: 'fac-1',
    facilityName: 'Yaoundé Central Hospital',
    dateTime: '2026-05-31T11:00:00Z',
    status: 'Scheduled',
    reason: 'Evaluating typhoid immunization status and chronic gastritis.'
  }
];

const mockReferrals = [
  {
    id: 'ref-1',
    patientId: 'pat-3',
    patientName: 'Aboubakar Alim',
    referredByDoctorId: 'usr-1',
    referredByDoctorName: 'Dr. Jean-Pierre Nkolo',
    sourceFacilityId: 'fac-1',
    sourceFacilityName: 'Yaoundé Central Hospital',
    targetFacilityId: 'fac-2',
    targetFacilityName: 'Laquintinie Hospital Douala',
    clinicalReason: 'Referral to specialist gastroenterology and isolated intensive rehydration therapy unit following advanced Cholera diagnostics.',
    status: 'Pending',
    createdAt: '2026-05-30T17:15:00Z'
  }
];

const mockAuditLogs = [
  {
    id: 'aud-1',
    userId: 'usr-1',
    username: 'dr.nkolo',
    userRole: 'doctor',
    action: 'ADD_MEDICAL_RECORD',
    ipAddress: '192.168.1.144',
    timestamp: '2026-05-30T10:30:11Z',
    details: 'Added medical record of malaria diagnosis for patient Ndikum Célestine Nchang (pat-1)'
  },
  {
    id: 'aud-2',
    userId: 'usr-3',
    username: 'lab.fofana',
    userRole: 'lab_tech',
    action: 'UPLOAD_LAB_RESULTS',
    ipAddress: '192.168.1.189',
    timestamp: '2026-05-30T11:15:42Z',
    details: 'Uploaded Malaria Blood Smear stained result slide for patient pat-1 and generated abnormal status'
  }
];

// Stateful in-memory database
const db = {
  facilities: [...mockFacilities],
  users: [...mockUsers],
  patients: [...mockPatients],
  records: [...mockMedicalRecords],
  results: [...mockLabResults],
  appointments: [...mockAppointments],
  referrals: [...mockReferrals],
  auditLogs: [...mockAuditLogs]
};

// Log action helper
const logAction = (userId: string, action: string, details: string) => {
  const user = db.users.find(u => u.id === userId) || { username: 'system', role: 'admin' as any };
  const newLog = {
    id: `aud-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    userId,
    username: user.username,
    userRole: user.role,
    action,
    ipAddress: '192.168.1.200',
    timestamp: new Date().toISOString(),
    details
  };
  db.auditLogs.unshift(newLog);
  return newLog;
};

// Lazy initialization of Gemini
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("GEMINI_API_KEY is not defined in the environment. AI Chat will run with mock diagnostics fallback.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key || "MOCK_KEY_FALLBACK",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API REST Endpoints
  app.get("/api/db/export", (req, res) => {
    res.json(db);
  });

  // User Auth & Profiles
  app.get("/api/users", (req, res) => {
    res.json(db.users);
  });

  app.post("/api/users", (req, res) => {
    const newUser = {
      id: `usr-${Date.now()}`,
      ...req.body
    };
    db.users.push(newUser);
    logAction('system', 'ADD_USER', `Added new user ${newUser.name} with role ${newUser.role}`);
    res.status(201).json(newUser);
  });

  // Facilities
  app.get("/api/facilities", (req, res) => {
    res.json(db.facilities);
  });

  app.post("/api/facilities", (req, res) => {
    const newFac = {
      id: `fac-${Date.now()}`,
      ...req.body
    };
    db.facilities.push(newFac);
    logAction('system', 'ADD_FACILITY', `Registered new clinical facility ${newFac.name} (${newFac.region})`);
    res.status(201).json(newFac);
  });

  // Patients
  app.get("/api/patients", (req, res) => {
    res.json(db.patients);
  });

  app.post("/api/patients", (req, res) => {
    const newPat = {
      id: `pat-${Date.now()}`,
      vitalsHistory: [],
      ...req.body
    };
    db.patients.unshift(newPat);
    logAction('system', 'REGISTER_PATIENT', `Registered patient: ${newPat.name}`);
    res.status(201).json(newPat);
  });

  // Record vitals or update patient
  app.post("/api/patients/:id/vitals", (req, res) => {
    const patient = db.patients.find(p => p.id === req.params.id);
    if (!patient) {
      return res.status(404).json({ error: "Patient not found" });
    }
    const newVitals = {
      bpSystolic: Number(req.body.bpSystolic || 120),
      bpDiastolic: Number(req.body.bpDiastolic || 80),
      temperature: Number(req.body.temperature || 37),
      oxygenSaturation: Number(req.body.oxygenSaturation || 98),
      pulseRate: Number(req.body.pulseRate || 75),
      recordedBy: req.body.recordedBy || 'Nurse Staff',
      recordedAt: new Date().toISOString()
    };
    
    patient.vitalsHistory = patient.vitalsHistory || [];
    patient.vitalsHistory.unshift(newVitals);
    
    // Auto calculate dynamic triage alert based on simple vitals thresholds
    if (newVitals.temperature > 39.2 || newVitals.oxygenSaturation < 92 || newVitals.bpSystolic > 160) {
      patient.currentTriage = 'RED';
    } else if (newVitals.temperature > 38.5 || newVitals.oxygenSaturation < 95 || newVitals.bpSystolic > 140) {
      patient.currentTriage = 'ORANGE';
    } else if (newVitals.temperature > 37.8 || newVitals.bpSystolic > 130) {
      patient.currentTriage = 'YELLOW';
    } else {
      patient.currentTriage = 'GREEN';
    }

    logAction(req.body.userId || 'system', 'RECORD_VITALS', `Logged vitals of ${patient.name}. Triage changed to ${patient.currentTriage}`);
    res.status(200).json(patient);
  });

  // Clinical Records
  app.get("/api/records", (req, res) => {
    res.json(db.records);
  });

  app.post("/api/records", (req, res) => {
    const newRec = {
      id: `rec-${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...req.body
    };
    db.records.unshift(newRec);
    logAction(req.body.doctorId || 'system', 'ADD_MEDICAL_RECORD', `Doctor diagnosed patient ID ${newRec.patientId} with: ${newRec.diagnosis}`);
    res.status(201).json(newRec);
  });

  // Lab Results
  app.get("/api/results", (req, res) => {
    res.json(db.results);
  });

  app.post("/api/results", (req, res) => {
    const newRes = {
      id: `lab-res-${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...req.body
    };
    db.results.unshift(newRes);
    logAction(req.body.laboratoryTechnicianId || 'system', 'UPLOAD_LAB_RESULTS', `Uploaded ${newRes.testType} results for patient ID ${newRes.patientId} flagged ${newRes.status}`);
    res.status(201).json(newRes);
  });

  // Appointments
  app.get("/api/appointments", (req, res) => {
    res.json(db.appointments);
  });

  app.post("/api/appointments", (req, res) => {
    const newAppt = {
      id: `appt-${Date.now()}`,
      ...req.body
    };
    db.appointments.unshift(newAppt);
    logAction('system', 'BOOK_APPOINTMENT', `Scheduled medical visit for ${newAppt.patientName}`);
    res.status(201).json(newAppt);
  });

  app.put("/api/appointments/:id", (req, res) => {
    const appt = db.appointments.find(a => a.id === req.params.id);
    if (!appt) {
      return res.status(404).json({ error: "Appointment not found" });
    }
    appt.status = req.body.status;
    logAction('system', 'UPDATE_APPOINTMENT', `Updated appointment status of ${appt.patientName} to ${appt.status}`);
    res.json(appt);
  });

  // Referrals
  app.get("/api/referrals", (req, res) => {
    res.json(db.referrals);
  });

  app.post("/api/referrals", (req, res) => {
    const newRef = {
      id: `ref-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'Pending',
      ...req.body
    };
    db.referrals.unshift(newRef);
    logAction(req.body.referredByDoctorId || 'system', 'CREATE_REFERRAL', `Referred ${newRef.patientName} from ${newRef.sourceFacilityName} to ${newRef.targetFacilityName}`);
    res.status(201).json(newRef);
  });

  app.put("/api/referrals/:id", (req, res) => {
    const ref = db.referrals.find(r => r.id === req.params.id);
    if (!ref) {
      return res.status(404).json({ error: "Referral not found" });
    }
    ref.status = req.body.status;
    logAction('system', 'UPDATE_REFERRAL', `Changed transfer status of ${ref.patientName} to ${ref.status}`);
    res.json(ref);
  });

  // Update Patient profile or sharing permissions
  app.put("/api/patients/:id", (req, res) => {
    const patient = db.patients.find(p => p.id === req.params.id) as any;
    if (!patient) {
      return res.status(404).json({ error: "Patient not found" });
    }
    if (req.body.name) patient.name = req.body.name;
    if (req.body.email) patient.email = req.body.email;
    if (req.body.phone) patient.phone = req.body.phone;
    if (req.body.address) patient.address = req.body.address;
    if (req.body.sharedWithDoctorIds) patient.sharedWithDoctorIds = req.body.sharedWithDoctorIds;
    if (req.body.consentPin) patient.consentPin = req.body.consentPin;
    res.json(patient);
  });

  // Update Medical Record (Dispense prescription or Add amendments)
  app.put("/api/records/:id", (req, res) => {
    const record = db.records.find(r => r.id === req.params.id) as any;
    if (!record) {
      return res.status(404).json({ error: "Clinical record not found" });
    }
    if (req.body.prescriptionDispensed !== undefined) {
      record.prescriptionDispensed = req.body.prescriptionDispensed;
      logAction('system', 'DISPENSE_PRESCRIPTION', `Prescription digital token burned for record ${record.id}`);
    }
    if (req.body.amendments) {
      record.amendments = req.body.amendments;
      logAction('system', 'AMEND_CLINICAL_RECORD', `Clinical correction amendment registered to Record: ${record.id}`);
    }
    res.json(record);
  });

  // Bulk Database offline-first sync
  app.post("/api/db/sync", (req, res) => {
    const { patients, records, results, appointments, referrals, auditLogs, users } = req.body;
    
    if (users && Array.isArray(users)) {
      users.forEach((usr: any) => {
        const idx = db.users.findIndex(u => u.id === usr.id);
        if (idx !== -1) {
          db.users[idx] = { ...db.users[idx], ...usr };
        } else {
          db.users.push(usr);
        }
      });
    }

    if (patients && Array.isArray(patients)) {
      patients.forEach((pat: any) => {
        const idx = db.patients.findIndex(p => p.id === pat.id);
        if (idx !== -1) {
          db.patients[idx] = { ...db.patients[idx], ...pat };
        } else {
          db.patients.unshift(pat);
        }
      });
    }

    if (records && Array.isArray(records)) {
      records.forEach((rec: any) => {
        const idx = db.records.findIndex(r => r.id === rec.id);
        if (idx !== -1) {
          db.records[idx] = { ...db.records[idx], ...rec };
        } else {
          db.records.unshift(rec);
        }
      });
    }

    if (results && Array.isArray(results)) {
      results.forEach((resItem: any) => {
        const idx = db.results.findIndex(r => r.id === resItem.id);
        if (idx !== -1) {
          db.results[idx] = { ...db.results[idx], ...resItem };
        } else {
          db.results.unshift(resItem);
        }
      });
    }

    if (appointments && Array.isArray(appointments)) {
      appointments.forEach((appt: any) => {
        const idx = db.appointments.findIndex(a => a.id === appt.id);
        if (idx !== -1) {
          db.appointments[idx] = { ...db.appointments[idx], ...appt };
        } else {
          db.appointments.unshift(appt);
        }
      });
    }

    if (referrals && Array.isArray(referrals)) {
      referrals.forEach((ref: any) => {
        const idx = db.referrals.findIndex(r => r.id === ref.id);
        if (idx !== -1) {
          db.referrals[idx] = { ...db.referrals[idx], ...ref };
        } else {
          db.referrals.unshift(ref);
        }
      });
    }

    if (auditLogs && Array.isArray(auditLogs)) {
      auditLogs.forEach((log: any) => {
        if (!db.auditLogs.some(l => l.id === log.id)) {
          db.auditLogs.unshift(log);
        }
      });
    }

    logAction('system', 'OFFLINE_SYNC', `Completed background synchronization of remote district record files.`);
    res.json({ success: true, db });
  });

  // Update profile endpoint
  app.put("/api/users/:id", (req, res) => {
    const userIndex = db.users.findIndex(u => u.id === req.params.id);
    if (userIndex === -1) {
      return res.status(404).json({ error: "User not found" });
    }
    db.users[userIndex] = {
      ...db.users[userIndex],
      ...req.body
    };
    logAction(req.params.id, 'UPDATE_PROFILE', `Updated profile of ${db.users[userIndex].name}`);
    res.json(db.users[userIndex]);
  });

  // Audit Logs
  app.get("/api/audit-logs", (req, res) => {
    res.json(db.auditLogs);
  });

  // AI Chat proxy endpoint with Gemini
  app.post("/api/ai/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Messages array is required." });
      }

      // Check if API key exists. If not, use high-fidelity offline system instruction simulation
      const key = process.env.GEMINI_API_KEY;
      if (!key || key === "MY_GEMINI_API_KEY") {
        console.log("No valid Gemini Key. Using clinical offline heuristic engine.");
        // Simulated clinical responses that matches user request guidelines:
        // Explains lab results, suggests urgency, lifestyle instructions, Cameroon epidemiological knowledge
        const lastMsg = messages[messages.length - 1]?.text?.toLowerCase() || '';
        let reply = '';
        
        if (lastMsg.includes('fever') || lastMsg.includes('headache') || lastMsg.includes('malaria') || lastMsg.includes('palu')) {
          reply = `Hello, symptoms of a fever, chills, and headache in Cameroon are highly suggestive of **Malaria**, which is highly endemic in regions like Centre, Littoral, and Extreme-Nord.

**Urgency Level:** **Moderate to High (Amber / Orange Alert)**
**Recommended Next Steps:**
1. Do a **Malaria Rapid Diagnostic Test (RDT)** or a Giemsa Blood Smear at the nearest medical facility (such as Yaoundé Central Hospital or Laquintinie Douala).
2. If positive, complete highly effective Artemisinin-based Combination Therapy (ACT), like *Artesunate-Amodiaquine* or *Artemether-Lumefantrine*, as prescribed by your doctor.
3. Keep hydrated and use paracetamol for fever reduction until diagnostic results are ready.
4. Sleep under a Long-Lasting Insecticidal Net (LLIN) to prevent transmission.`;
        } else if (lastMsg.includes('explain') || lastMsg.includes('results') || lastMsg.includes('analyse') || lastMsg.includes('laborat')) {
          reply = `I would be happy to explain your Cameroon NHRMS Lab Results!

If your Giemsa Blood Smear contains trophozoites, this signifies an active infection of **Plasmodium falciparum** (Malaria).
- **Normal Range:** Zero plasmodium parasites found.
- **Abnormal Alert / Critical status:** Vibrio cholerae antigen positivity or severe electrolyte imbalances indicate extreme dehydration risk from **Cholera**.

Please consult your on-duty clinical technician immediately. What specific values do your records show?`;
        } else if (lastMsg.includes('tension') || lastMsg.includes('blood pressure') || lastMsg.includes('hypertension')) {
          reply = `Your health is a priority. For managing **High Blood Pressure (Hypertension)**:

**Lifestyle Guidance:**
1. **Reduce Salt Intake:** Avoid heavy sodium seasoning in traditional dishes like Ndolé, Eru, or Achu. Opt for natural herbs instead.
2. **Dynamic Exercise:** Moderate walking, running, or cycling for 30 minutes, 4 days a week.
3. **Hydration:** Drink plenty of water and restrict alcoholic beverages.
4. **Regular Monitoring:** Log your daily blood pressure checks inside the NHRMS Patient Portal so your doctor (e.g. Dr. Jean-Pierre Nkolo) can adjust medication like Amlodipine or Lisinopril correctly.
5. **Urgency Notice:** If your BP systolic exceeds 180 mmHg or you experience severe chest pain/vision issues, this is a **Hypertensive Crisis (RED Alert)**. Request emergency care right away.`;
        } else {
          reply = `Welcome to the Cameroon National Health Portal AI Assistant. I can assist you with your health records, explain laboratory parameters, suggest clinic triage levels, and provide lifestyle guidance.

How can I assist you with your medical record today? (Type a question about a fever, high blood pressure, or a malaria test to begin).`;
        }

        return res.json({ text: reply });
      }

      // We have a real Gemini API key, let's call Gemini the officially supported way!
      const ai = getGeminiClient();
      
      const promptHistory = messages.map(m => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      }));

      const sysInstruction = `You are Cameroon NHRMS AI, a Senior Medical Intelligence agent representing the Ministry of Public Health of Cameroon (MINSANTE).
Your goal is to explain medical charts, explain lab results (like Malaria count, Giemsa smir, typhoid rapid diagnostics, Vibrio Cholerae), suggest patient triage categories ('RED' - immediate critical, 'ORANGE' - urgent, 'YELLOW' - moderate, 'GREEN' - non-urgent), and provide lifestyle or nutritional guidance suited for Cameroon (e.g. bastos Yaounde, bonapriso Douala, local dishes like Ndole, cassava, plantains with reduced salt for high blood pressure).
Emphasize appropriate scientific details while keeping standard medical disclaimers visible. Be warm, accurate, professional, and explain terms in bilingual terms (English/French) where relevant. Do not prescribe custom prescription dosages directly; rather, explain current prescribed entries.`;

      // Use generateContent with standard structure
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptHistory,
        config: {
          systemInstruction: sysInstruction,
          temperature: 0.7,
        },
      });

      res.json({ text: response.text || "I was unable to consult the clinical context. Please seek professional attendance." });
    } catch (err: any) {
      console.error("Gemini Error:", err);
      res.status(500).json({ error: "Clinical conversation failed on server: " + err.message });
    }
  });

  // Vite Integration
  // Under non-production, mount Vite development middleware
  if (process.env.NODE_ENV !== "production") {
    console.log("Configuring Vite Dev Server Mode...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), 'dist');
    // If output files exist, serve them. If not, log a warning
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    } else {
      app.use((req, res, next) => {
        if (req.path.startsWith('/api')) return next();
        res.status(503).send("System is currently compiling. Please wait...");
      });
    }
  }

  const PORT = 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NHRMS NPT server running in ${process.env.NODE_ENV || 'development'} mode on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error("Fatal Error launching NHRMS service:", err);
});
