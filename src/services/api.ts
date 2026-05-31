/**
 * Cameroon National Health Records Management System (NHRMS)
 * Frontend REST API calling module
 */

import { Patient, MedicalRecord, LabResult, Appointment, Referral, AuditLog, User, Facility } from '../types';

const BASE_URL = '';

export async function fetchAllDb(): Promise<any> {
  const res = await fetch(`${BASE_URL}/api/db/export`);
  if (!res.ok) throw new Error('API failed');
  return res.json();
}

export async function fetchUsers(): Promise<User[]> {
  const res = await fetch(`${BASE_URL}/api/users`);
  if (!res.ok) throw new Error('Failed to fetch user profiles');
  return res.json();
}

export async function createUser(user: Partial<User>): Promise<User> {
  const res = await fetch(`${BASE_URL}/api/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user)
  });
  if (!res.ok) throw new Error('Failed to create user');
  return res.json();
}

export async function fetchFacilities(): Promise<Facility[]> {
  const res = await fetch(`${BASE_URL}/api/facilities`);
  if (!res.ok) throw new Error('Failed to fetch facilities');
  return res.json();
}

export async function createFacility(facility: Partial<Facility>): Promise<Facility> {
  const res = await fetch(`${BASE_URL}/api/facilities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(facility)
  });
  if (!res.ok) throw new Error('Failed to add facility');
  return res.json();
}

export async function fetchPatients(): Promise<Patient[]> {
  const res = await fetch(`${BASE_URL}/api/patients`);
  if (!res.ok) throw new Error('Failed to fetch patients database');
  return res.json();
}

export async function createPatient(patient: Partial<Patient>): Promise<Patient> {
  const res = await fetch(`${BASE_URL}/api/patients`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patient)
  });
  if (!res.ok) throw new Error('Failed to enroll new patient');
  return res.json();
}

export async function addPatientVitals(patientId: string, vitals: any, userId: string): Promise<Patient> {
  const res = await fetch(`${BASE_URL}/api/patients/${patientId}/vitals`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...vitals, userId })
  });
  if (!res.ok) throw new Error('Failed to register patient vitals');
  return res.json();
}

export async function fetchRecords(): Promise<MedicalRecord[]> {
  const res = await fetch(`${BASE_URL}/api/records`);
  if (!res.ok) throw new Error('Failed to fetch medical records logs');
  return res.json();
}

export async function createRecord(record: Partial<MedicalRecord>): Promise<MedicalRecord> {
  const res = await fetch(`${BASE_URL}/api/records`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(record)
  });
  if (!res.ok) throw new Error('Failed to archive medical diagnostic record');
  return res.json();
}

export async function fetchLabResults(): Promise<LabResult[]> {
  const res = await fetch(`${BASE_URL}/api/results`);
  if (!res.ok) throw new Error('Failed to fetch lab results');
  return res.json();
}

export async function createLabResult(result: Partial<LabResult>): Promise<LabResult> {
  const res = await fetch(`${BASE_URL}/api/results`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(result)
  });
  if (!res.ok) throw new Error('Failed to upload laboratory result');
  return res.json();
}

export async function fetchAppointments(): Promise<Appointment[]> {
  const res = await fetch(`${BASE_URL}/api/appointments`);
  if (!res.ok) throw new Error('Failed to fetch appointments registry');
  return res.json();
}

export async function createAppointment(appt: Partial<Appointment>): Promise<Appointment> {
  const res = await fetch(`${BASE_URL}/api/appointments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(appt)
  });
  if (!res.ok) throw new Error('Failed to book appointment');
  return res.json();
}

export async function updateAppointmentStatus(id: string, status: 'Scheduled' | 'Completed' | 'Cancelled'): Promise<Appointment> {
  const res = await fetch(`${BASE_URL}/api/appointments/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });
  if (!res.ok) throw new Error('Failed to update scheduled appointment status');
  return res.json();
}

export async function fetchReferrals(): Promise<Referral[]> {
  const res = await fetch(`${BASE_URL}/api/referrals`);
  if (!res.ok) throw new Error('Failed to fetch referrals database');
  return res.json();
}

export async function createReferral(referral: Partial<Referral>): Promise<Referral> {
  const res = await fetch(`${BASE_URL}/api/referrals`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(referral)
  });
  if (!res.ok) throw new Error('Failed to dispatch inter-hospital transfer referral');
  return res.json();
}

export async function updateReferralStatus(id: string, status: 'Accepted' | 'Completed' | 'Rejected'): Promise<Referral> {
  const res = await fetch(`${BASE_URL}/api/referrals/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });
  if (!res.ok) throw new Error('Failed to update transfer status');
  return res.json();
}

export async function fetchAuditLogs(): Promise<AuditLog[]> {
  const res = await fetch(`${BASE_URL}/api/audit-logs`);
  if (!res.ok) throw new Error('Failed to retrieve system operations audit ledger');
  return res.json();
}

export async function updateUserProfile(id: string, userData: Partial<User>): Promise<User> {
  const res = await fetch(`${BASE_URL}/api/users/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData)
  });
  if (!res.ok) throw new Error('Failed to update certified profile coordinates');
  return res.json();
}

export async function updatePatient(id: string, patientData: Partial<Patient>): Promise<Patient> {
  const res = await fetch(`${BASE_URL}/api/patients/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patientData)
  });
  if (!res.ok) throw new Error('Failed to update patient demographic parameters');
  return res.json();
}

export async function updateMedicalRecord(id: string, recordData: any): Promise<MedicalRecord> {
  const res = await fetch(`${BASE_URL}/api/records/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(recordData)
  });
  if (!res.ok) throw new Error('Failed to update medical record parameters');
  return res.json();
}

export async function syncOfflineDb(syncPayload: any): Promise<any> {
  const res = await fetch(`${BASE_URL}/api/db/sync`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(syncPayload)
  });
  if (!res.ok) throw new Error('Database central synchronization failure');
  return res.json();
}

export async function sendAIChatMessage(messages: { sender: 'user' | 'assistant', text: string }[]): Promise<string> {
  const res = await fetch(`${BASE_URL}/api/ai/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages })
  });
  if (!res.ok) throw new Error('Failed to compute clinical consultation reply from Gemini');
  const data = await res.json();
  return data.text;
}
