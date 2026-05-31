/**
 * Cameroon National Health Records Management System (NHRMS)
 * Core TypeScript Type Definitions
 */

export type UserRole = 'doctor' | 'nurse' | 'lab_tech' | 'admin' | 'moh' | 'patient';

export interface User {
  id: string;
  username: string;
  password?: string;
  name: string;
  role: UserRole;
  facilityId: string;
  email: string;
  avatarUrl?: string;
  specialty?: string;
  licenseNumber?: string;
}

export interface Facility {
  id: string;
  name: string;
  type: 'General Hospital' | 'Regional Hospital' | 'District Hospital' | 'Integrated Health Center';
  region: 'Centre' | 'Littoral' | 'Sud-Ouest' | 'Nord-Ouest' | 'Extreme-Nord' | 'Nord' | 'Adamaoua' | 'Est' | 'Sud' | 'Adamaoua';
  city: string;
  bedsCount: number;
  doctorsCount: number;
  nursesCount: number;
  ventilatorsCount: number;
  oxygenCapacityLiters: number;
}

export type TriageCategory = 'RED' | 'ORANGE' | 'YELLOW' | 'GREEN' | 'BLUE';

export interface Vitals {
  bpSystolic: number;
  bpDiastolic: number;
  temperature: number; // in Celsius
  oxygenSaturation: number; // SpO2 percentage
  pulseRate: number; // bpm
  recordedBy: string; // Nurse user ID or Name
  recordedAt: string;
}

export interface Patient {
  id: string; // Unique National ID Card (CNI) or System ID
  cniNumber?: string;
  name: string;
  gender: 'M' | 'F';
  dob: string;
  phone: string;
  email: string;
  address: string;
  region: string;
  bloodType: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
  allergies: string[];
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  currentTriage?: TriageCategory;
  vitalsHistory: Vitals[];
  consentPin?: string; // 4-digit security PIN for patient unlock
  nodeRegion?: string; // Regional sharded node (e.g. West Node, South Node, Centre Node)
  sharedWithDoctorIds?: string[]; // Doctors authorized via cross-node secure sharing
  username?: string;
  password?: string;
}

export interface RecordAmendment {
  amendedBy: string;
  amendedAt: string;
  note: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  facilityId: string;
  facilityName: string;
  diagnosis: string;
  clinicalNotes: string;
  prescription: string;
  treatmentPlan: string;
  createdAt: string;
  prescriptionDispensed?: boolean; // filled once logic
  amendments?: RecordAmendment[]; // corrections audit trail
}

export type LabResultStatus = 'Normal' | 'Abnormal' | 'Critical';

export interface LabResult {
  id: string;
  patientId: string;
  patientName: string;
  requestedByDoctorId: string;
  requestedByDoctorName: string;
  testType: string; // e.g. "Malaria Blood Smear", "Cholera Rapid Test", "HIV Viral Load"
  laboratoryTechnicianId: string;
  laboratoryTechnicianName: string;
  resultDetails: string;
  status: LabResultStatus;
  attachmentUrl?: string;
  createdAt: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  facilityId: string;
  facilityName: string;
  dateTime: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled' | 'Confirmed' | 'Rejected';
  reason: string;
}

export interface Referral {
  id: string;
  patientId: string;
  patientName: string;
  referredByDoctorId: string;
  referredByDoctorName: string;
  sourceFacilityId: string;
  sourceFacilityName: string;
  targetFacilityId: string;
  targetFacilityName: string;
  clinicalReason: string;
  status: 'Pending' | 'Accepted' | 'Completed' | 'Rejected';
  createdAt: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  username: string;
  userRole: UserRole;
  actorId?: string;
  actorName?: string;
  shaChecksum?: string;
  action: string; // e.g. "VIEW_PATIENT_RECORDS", "ADD_DIAGNOSIS", "UPLOAD_LAB_RESULTS"
  ipAddress: string;
  timestamp: string;
  details: string;
}

export interface AIChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface DiseaseStat {
  name: string; // e.g. Malaria, Cholera, Typhoid, Tuberculosis, HIV, COVID-19
  Centre: number;
  Littoral: number;
  ExtremeNord: number;
  SudOuest: number;
  NordOuest: number;
  Adamaoua: number;
  total: number;
}
