export type LanguageCode = 'en' | 'fr' | 'pcm' | 'ewo';

export interface TranslationDictionary {
  dashboard: string;
  patientDirectory: string;
  medicalRecords: string;
  vitals: string;
  diagnoses: string;
  labs: string;
  transfers: string;
  referrals: string;
  adminUsers: string;
  facilities: string;
  auditLogs: string;
  systemDiagrams: string;
  geminiAssistant: string;
  profileSettings: string;
  language: string;
  logout: string;
  consentPinText: string;
  unlockedTitle: string;
  lockedTitle: string;
  enterPin: string;
  biometricButton: string;
  unlockButton: string;
  referralExemption: string;
  prescriptionFilled: string;
  prescriptionBurned: string;
  markDispensed: string;
  addAmendment: string;
  amendmentTrail: string;
  shardedRegionNode: string;
  syncStatus: string;
  aiDiagnosticSupport: string;
  aiPredictiveRisk: string;
  offlineMode: string;
  unsyncedRecords: string;
  syncNow: string;
  welcomeBack: string;
}

export const translations: Record<LanguageCode, TranslationDictionary> = {
  en: {
    dashboard: "Dashboard Overview",
    patientDirectory: "Patient Directory",
    medicalRecords: "Clinical Records",
    vitals: "Vitals Intake",
    diagnoses: "Diagnoses Log",
    labs: "Laboratory Slides",
    transfers: "Outpatient Transfers",
    referrals: "Referral Manager",
    adminUsers: "Personnel Directory",
    facilities: "Facility Monitor",
    auditLogs: "Security Audit Ledger",
    systemDiagrams: "System Architecture",
    geminiAssistant: "Gemini Health AI",
    profileSettings: "My Certified Profile",
    language: "System Language",
    logout: "Secure Sign Out",
    consentPinText: "Consent PIN Code Required",
    unlockedTitle: "Consent Access Granted",
    lockedTitle: "Clinical Record is Locked",
    enterPin: "Enter Patient's 4-Digit Confidential Consent PIN",
    biometricButton: "Scan Biometric ID (Fingerprint)",
    unlockButton: "Authorize Access",
    referralExemption: "Access granted legally via active Referral Token (30-day window)",
    prescriptionFilled: "Claim State: Filled",
    prescriptionBurned: "Prescription claimed. Digital token burned permanently.",
    markDispensed: "Dispense & Burn Prescription Token",
    addAmendment: "Append Corrective Amendment (No deletion rule)",
    amendmentTrail: "Committed Clinical Amendments Checklist",
    shardedRegionNode: "Local Shard Storage Node",
    syncStatus: "Data Sync Engine",
    aiDiagnosticSupport: "AI Decision Support Flags",
    aiPredictiveRisk: "AI Outbreak Risk Profile",
    offlineMode: "System is operating Offline (Local Storage Mode)",
    unsyncedRecords: "unsynced files queued in district memory",
    syncNow: "Sync to MoH Server Now",
    welcomeBack: "Authorized Portal Active"
  },
  fr: {
    dashboard: "Tableau de Bord National",
    patientDirectory: "Répertoire des Patients",
    medicalRecords: "Dossiers Cliniques",
    vitals: "Saisie des Signes Vitaux",
    diagnoses: "Registre Diagnostic",
    labs: "Lames de Laboratoire",
    transfers: "Transferts Externes",
    referrals: "Gestionnaire de Référencement",
    adminUsers: "Annuaire du Personnel",
    facilities: "Ressources Sanitaires",
    auditLogs: "Registre d'Identité & Audit",
    systemDiagrams: "Architecture Système",
    geminiAssistant: "Assistant de Santé Gemini",
    profileSettings: "Mon Profil Certifié",
    language: "Langue du Système",
    logout: "Déconnexion Sécurisée",
    consentPinText: "Code PIN de Consentement Requis",
    unlockedTitle: "Accès Autorisé par le Patient",
    lockedTitle: "Dossier Médical Verrouillé",
    enterPin: "Entrez le PIN confidentiel à 4 chiffres du patient",
    biometricButton: "Scanner l'Empreinte Biométrique",
    unlockButton: "Autoriser l'Accès",
    referralExemption: "Accès légal accordé via le jeton de référencement actif (fenêtre de 30 jours)",
    prescriptionFilled: "État de l'Ordonnance : Servie",
    prescriptionBurned: "Ordonnance récupérée. Jeton numérique brûlé de façon permanente.",
    markDispensed: "Délivrer & Brûler l'Ordonnance",
    addAmendment: "Ajouter un Amendement Correctif (Règle anti-suppression)",
    amendmentTrail: "Liste des Amendements de Correction Commis",
    shardedRegionNode: "Noeud de Stockage Local Shardé",
    syncStatus: "Moteur de Synchronisation",
    aiDiagnosticSupport: "Indication d'Aide à la Décision IA",
    aiPredictiveRisk: "Historique IA Risque Epidémique",
    offlineMode: "Système fonctionne Hors-Ligne (Stockage District)",
    unsyncedRecords: "fichiers en attente dans la mémoire locale",
    syncNow: "Synchroniser avec le Minsante",
    welcomeBack: "Portail Autorisé Actif"
  },
  pcm: {
    dashboard: "How Far Dashboard",
    patientDirectory: "Patient Dem Book",
    medicalRecords: "Doctor Book",
    vitals: "Check Fever/Heart",
    diagnoses: "Sickness Book",
    labs: "Lab Test Micro",
    transfers: "Refer Patient Go Far",
    referrals: "Transfer Sorter",
    adminUsers: "Worker List",
    facilities: "Hospital Houses",
    auditLogs: "Audit Look-Look",
    systemDiagrams: "System Blueprint",
    geminiAssistant: "Gemini AI Helper",
    profileSettings: "My Certified Profile",
    language: "System Language",
    logout: "Comout Safe",
    consentPinText: "We Need Patient Pin",
    unlockedTitle: "Patient Don Agree",
    lockedTitle: "This Patient Book Lock",
    enterPin: "Enter Patient 4-Digit Secret PIN",
    biometricButton: "Press Finger print Biometric",
    unlockButton: "Open Patient Book",
    referralExemption: "Referral Token don open book for receiving doctor for 30 days automatically",
    prescriptionFilled: "Medicine state: Finished",
    prescriptionBurned: "Medicine don serve. Token burn kpatakpata.",
    markDispensed: "Give Medicine & Burn Token",
    addAmendment: "Join Corek Note (No delete rule)",
    amendmentTrail: "Correction Amendments Trail",
    shardedRegionNode: "Regional Shard Node",
    syncStatus: "Data Sync Engine",
    aiDiagnosticSupport: "AI Decision Support Flags",
    aiPredictiveRisk: "AI Outbreak Risk Profile",
    offlineMode: "Offline Mode (System de hold updates)",
    unsyncedRecords: "unregistered changes dey wait",
    syncNow: "Push to Big Minsante Server",
    welcomeBack: "Authorized Portal Active"
  },
  ewo: {
    dashboard: "Mfufub Esila Dashboard",
    patientDirectory: "Zamba Bok Bongo",
    medicalRecords: "Avos Mintangana",
    vitals: "Bong Esosolo",
    diagnoses: "Mfufub Melen",
    labs: "Lab Esila",
    transfers: "Nsang Patient",
    referrals: "Referral Manager",
    adminUsers: "Bod Esila Bok",
    facilities: "Nkug Ndog Melen",
    auditLogs: "Melen Audit Track",
    systemDiagrams: "System Blueprint",
    geminiAssistant: "Gemini AI Mbia",
    profileSettings: "Mfufub My Profile",
    language: "Nkobo Dzom",
    logout: "Vuan Dzom Safe",
    consentPinText: "Bia yi PIN ya Mfufub",
    unlockedTitle: "Patient Anyi Abea",
    lockedTitle: "Mfufub Book Is Locked",
    enterPin: "Nyung Patient confidential 4-Digit PIN",
    biometricButton: "Scan Biometric Empreinte",
    unlockButton: "Nkug Nyia Nsang",
    referralExemption: "Access granted via Referral Token for 30 days automatically",
    prescriptionFilled: "Ndzo Melen: Served",
    prescriptionBurned: "Prescription served. Token burned permanently.",
    markDispensed: "Dispense and Burn Token",
    addAmendment: "Join correction note (No delete rule)",
    amendmentTrail: "Integreg correction list",
    shardedRegionNode: "Regional Shard Node",
    syncStatus: "Database Sync Engine",
    aiDiagnosticSupport: "AI Decision Support Flags",
    aiPredictiveRisk: "AI Outbreak Risk Profile",
    offlineMode: "Operating Offline Mode (Locally stored)",
    unsyncedRecords: "unsynced files queued locally",
    syncNow: "Sync to Minsante Now",
    welcomeBack: "Authorized Portal Active"
  }
};
