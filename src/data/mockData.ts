/**
 * Cameroon National Health Records Management System (NHRMS)
 * Preseeded Mock Data for Cameroon Clinical Operations
 */

import { User, Facility, Patient, MedicalRecord, LabResult, Appointment, Referral, AuditLog, DiseaseStat } from '../types';

export const mockFacilities: Facility[] = [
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

export const mockUsers: User[] = [
  {
    id: 'usr-1',
    username: 'dr.nkolo',
    password: 'minsante123',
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
    password: 'minsante123',
    name: 'Nurse Clarisse Ngoh',
    role: 'nurse',
    facilityId: 'fac-1',
    email: 'clarisse.ngoh@health.gov.cm',
    avatarUrl: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'usr-3',
    username: 'lab.fofana',
    password: 'minsante123',
    name: 'Tech. Amadou Fofana',
    role: 'lab_tech',
    facilityId: 'fac-1',
    email: 'amadou.fofana@health.gov.cm',
    avatarUrl: 'https://images.unsplash.com/photo-1579154204601-01588f351167?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'usr-4',
    username: 'admin.mbeh',
    password: 'minsante123',
    name: 'Mbeh Emmanuel',
    role: 'admin',
    facilityId: 'fac-1',
    email: 'emmanuel.mbeh@health.gov.cm',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'usr-5',
    username: 'minsante.foe',
    password: 'minsante123',
    name: 'Dr. Manaouda Foe (MOH Directorate)',
    role: 'moh',
    facilityId: 'fac-1',
    email: 'manaouda.foe@minsante.gov.cm',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'usr-6',
    username: 'patient.talla',
    password: 'minsante123',
    name: 'Talla Steve Landry',
    role: 'patient',
    facilityId: 'fac-1',
    email: 'steve.talla@live.com',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200'
  }
];

export const mockPatients: Patient[] = [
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
    ],
    consentPin: '1234',
    nodeRegion: 'Centre Node',
    sharedWithDoctorIds: []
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
    ],
    consentPin: '4321',
    nodeRegion: 'Littoral Node',
    sharedWithDoctorIds: [],
    username: 'patient.talla',
    password: 'minsante123'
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
    ],
    consentPin: '5678',
    nodeRegion: 'Extreme-Nord Node',
    sharedWithDoctorIds: []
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
    ],
    consentPin: '9876',
    nodeRegion: 'Sud-Ouest Node',
    sharedWithDoctorIds: []
  }
];

export const mockMedicalRecords: MedicalRecord[] = [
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

export const mockLabResults: LabResult[] = [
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

export const mockAppointments: Appointment[] = [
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

export const mockReferrals: Referral[] = [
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

export const mockDiseaseStats: DiseaseStat[] = [
  { name: 'Malaria', Centre: 4500, Littoral: 3800, ExtremeNord: 6200, SudOuest: 3100, NordOuest: 2900, Adamaoua: 2100, total: 22600 },
  { name: 'Cholera Outbreaks', Centre: 120, Littoral: 280, ExtremeNord: 450, SudOuest: 90, NordOuest: 60, Adamaoua: 40, total: 1040 },
  { name: 'Typhoid Fever', Centre: 1800, Littoral: 1600, ExtremeNord: 2100, SudOuest: 1300, NordOuest: 1200, Adamaoua: 900, total: 8900 },
  { name: 'Tuberculosis (TB)', Centre: 650, Littoral: 710, ExtremeNord: 380, SudOuest: 420, NordOuest: 490, Adamaoua: 220, total: 2870 },
  { name: 'HIV (Viral Load High)', Centre: 980, Littoral: 1100, ExtremeNord: 450, SudOuest: 620, NordOuest: 710, Adamaoua: 310, total: 4170 }
];

export const mockAuditLogs: AuditLog[] = [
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
  },
  {
    id: 'aud-3',
    userId: 'usr-2',
    username: 'nurse.ngoh',
    userRole: 'nurse',
    action: 'RECORD_VITALS',
    ipAddress: '192.168.1.112',
    timestamp: '2026-05-30T16:45:02Z',
    details: 'Logged high-crisis vitals and flagged RED triage for patient Aboubakar Alim (pat-3)'
  },
  {
    id: 'aud-4',
    userId: 'usr-5',
    username: 'minsante.foe',
    userRole: 'moh',
    action: 'GENERATE_EPIDEMIOLOGY_REPORT',
    ipAddress: '10.35.44.12',
    timestamp: '2026-05-30T17:28:00Z',
    details: 'Reviewed national disease outbreak portal and generated resource balance summary of extreme-nord region'
  }
];
