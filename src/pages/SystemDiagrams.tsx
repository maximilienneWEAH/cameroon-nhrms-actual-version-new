import React, { useState } from 'react';
import { Network, Users, Activity, FileJson, Server, Database, Globe, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';

export default function SystemDiagrams() {
  const [activeTab, setActiveTab] = useState<'context' | 'dfd' | 'usecase' | 'sequence' | 'class' | 'component' | 'deployment'>('context');

  const diagrams = {
    context: {
      title: "1. System Context Diagram (Level 0)",
      description: "Illustrates the National Health Records Management System (NHRMS) boundary, highlighting the main external entities and the system core.",
      details: "Represents the absolute high-level flow of health credentials. It establishes the central digital record trust anchoring clinical users, laboratories, administrative ministry nodes, and citizen devices.",
      render: () => (
        <div className="bg-slate-900 text-slate-100 p-6 rounded-xl border border-slate-800 shadow-lg font-sans">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-8">
            {/* Left Column: Stakeholders */}
            <div className="flex flex-col gap-3 w-full md:w-1/4">
              <div className="bg-teal-950/40 border border-teal-500/30 p-3 rounded-lg text-center">
                <Users className="w-6 h-6 mx-auto text-teal-400 mb-1" />
                <span className="font-semibold text-xs block text-teal-200">Patients / Citizens</span>
                <span className="text-[10px] text-teal-400">View records, book consults</span>
              </div>
              <div className="bg-sky-950/40 border border-sky-500/30 p-3 rounded-lg text-center">
                <Users className="w-6 h-6 mx-auto text-sky-400 mb-1" />
                <span className="font-semibold text-xs block text-sky-200">Clinicians (Dr / Nurse)</span>
                <span className="text-[10px] text-sky-400">Vitals, diagnosis, triage</span>
              </div>
            </div>

            {/* Flows */}
            <div className="hidden md:flex flex-col items-center justify-center gap-1">
              <div className="text-[11px] text-teal-300">Bi-directional Health Encounters</div>
              <div className="w-24 h-0.5 bg-gradient-to-r from-teal-500 to-amber-500"></div>
            </div>

            {/* Center Node: Cameroon NHRMS Central Port */}
            <div className="bg-slate-850 border-2 border-teal-500 p-6 rounded-2xl text-center shadow-indigo shadow-md w-full md:w-1/3 flex flex-col items-center">
              <div className="bg-teal-550 p-2.5 rounded-full mb-2">
                <ShieldCheck className="w-8 h-8 text-white" />
              </div>
              <span className="font-bold text-sm block text-white tracking-widest uppercase">Cameroon NHRMS</span>
              <span className="text-[11px] text-slate-400 mt-1">Republic of Cameroon MINSANTE Portal</span>
              <div className="mt-3 flex flex-wrap gap-1 justify-center">
                <span className="text-[9px] bg-teal-950/60 text-teal-300 px-2 py-0.5 rounded-full border border-teal-800/40">Audit Vault</span>
                <span className="text-[9px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full">Gemini AI</span>
                <span className="text-[9px] bg-indigo-950/40 text-indigo-300 px-2 py-0.5 rounded-full">Epidemiology Stream</span>
              </div>
            </div>

            {/* Flows */}
            <div className="hidden md:flex flex-col items-center justify-center gap-1">
              <div className="text-[11px] text-amber-300">Epidemic telemetry</div>
              <div className="w-24 h-0.5 bg-gradient-to-r from-amber-500 to-indigo-500"></div>
            </div>

            {/* Right Column: High Authorities & Labs */}
            <div className="flex flex-col gap-3 w-full md:w-1/4">
              <div className="bg-indigo-950/40 border border-indigo-500/30 p-3 rounded-lg text-center">
                <Globe className="w-6 h-6 mx-auto text-indigo-400 mb-1" />
                <span className="font-semibold text-xs block text-indigo-200">MOH Ministry Node</span>
                <span className="text-[10px] text-indigo-400">Epidemiological Alerts</span>
              </div>
              <div className="bg-indigo-950/40 border border-indigo-500/30 p-3 rounded-lg text-center">
                <Database className="w-6 h-6 mx-auto text-pink-400 mb-1" />
                <span className="font-semibold text-xs block text-pink-200">Clinical Labs</span>
                <span className="text-[10px] text-pink-400">Giemsa smear slides, pathology</span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    dfd: {
      title: "2. Data Flow Diagram (DFD Level 1)",
      description: "Pinpoints exactly how data routes through the active processes and logical stores.",
      details: "Vitals logging feeds the triage sorter which triggers active clinic dashboards. Diagnosis logs flow into medical databases while summarizing triggers automatically feed national outbreak analytics.",
      render: () => (
        <div className="bg-slate-900 text-slate-100 p-6 rounded-xl border border-slate-800 shadow-lg space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
            <div className="border border-teal-800 bg-teal-950/20 p-3 rounded-xl">
              <span className="text-[11px] uppercase tracking-wider text-teal-400 block font-bold mb-2">1. Vitals Intake</span>
              <div className="text-xs text-slate-300">Nurses log BP / Pulse</div>
              <div className="my-2 text-indigo-400">➡</div>
              <div className="text-xs font-semibold text-teal-300">Calculates Emergency Index</div>
            </div>
            <div className="border border-sky-800 bg-sky-950/20 p-3 rounded-xl">
              <span className="text-[11px] uppercase tracking-wider text-sky-400 block font-bold mb-2">2. Clinical Review</span>
              <div className="text-xs text-slate-300">Doctors diagnose & prescribe</div>
              <div className="my-2 text-indigo-400">➡</div>
              <div className="text-xs font-semibold text-sky-300">Creates Central health entry</div>
            </div>
            <div className="border border-pink-800 bg-pink-950/20 p-3 rounded-xl">
              <span className="text-[11px] uppercase tracking-wider text-pink-400 block font-bold mb-2">3. Diagnostic Loop</span>
              <div className="text-xs text-slate-300">Lab techs upload malaria status</div>
              <div className="my-2 text-pink-400">➡</div>
              <div className="text-xs font-semibold text-pink-300">Correlates values with Profile</div>
            </div>
            <div className="border border-amber-800 bg-amber-950/20 p-3 rounded-xl">
              <span className="text-[11px] uppercase tracking-wider text-amber-400 block font-bold mb-2">4. National Aggregation</span>
              <div className="text-xs text-slate-300">Data compiled geographically</div>
              <div className="my-2 text-amber-400">➡</div>
              <div className="text-xs font-semibold text-amber-300">Minsante Outbreak Analytics</div>
            </div>
          </div>
          <div className="bg-slate-950 p-3 rounded-lg text-center text-xs text-teal-500 border border-teal-900 border-dashed">
            *All operations commit immutable events to the SECURE SYSTEM AUDIT LEDGER (Mongo / Persistent Store)
          </div>
        </div>
      )
    },
    usecase: {
      title: "3. Interactive Use Case Diagram",
      description: "Visualizes the structural interactions between key administrative roles and system operations.",
      details: "Defines specialized boundaries. Patients do not have access to clinical editing grids, but can consult the AI wellness chatbot, while the Ministry of Health maintains restricted read-only charts access over epidemiological trends.",
      render: () => (
        <div className="bg-slate-900 text-slate-100 p-6 rounded-xl border border-slate-800 shadow-lg space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-850 p-4 rounded-lg border border-slate-850">
              <span className="font-bold text-xs text-indigo-400 block mb-2">Role: Nurse / Lab Tech</span>
              <ul className="text-xs text-slate-300 space-y-2 list-disc pl-4">
                <li>Record vitals data, BP and SpO2</li>
                <li>Classify patient urgency index</li>
                <li>Submit biochemical slide reports</li>
                <li>Link critical test findings to profiles</li>
              </ul>
            </div>
            <div className="bg-slate-850 p-4 rounded-lg border border-slate-850">
              <span className="font-bold text-xs text-teal-400 block mb-2">Role: Medical Practitioner</span>
              <ul className="text-xs text-slate-300 space-y-2 list-disc pl-4">
                <li>Create diagnostic encounter records</li>
                <li>Issue specialized drug treatment plans</li>
                <li>Dispatch inter-hospital referrals</li>
                <li>Request custom rapid lab diagnostic tests</li>
              </ul>
            </div>
            <div className="bg-slate-850 p-4 rounded-lg border border-slate-850">
              <span className="font-bold text-xs text-amber-400 block mb-2">Role: Ministry Director (MOH)</span>
              <ul className="text-xs text-slate-300 space-y-2 list-disc pl-4">
                <li>Monitor regional disease distribution (malaria, cholera)</li>
                <li>Forecast outbreak patterns via Recharts alerts</li>
                <li>Compare general hospital performance indexes</li>
                <li>Track national critical resource metrics</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    sequence: {
      title: "4. Execution Sequence Diagram",
      description: "Traces the exact chronological workflow of a clinical encounter within the Cameroon NHRMS platform.",
      details: "Triage ➡ Consultation ➡ Pathology investigation ➡ National Outbreak Reporting cascade.",
      render: () => (
        <div className="bg-slate-900 text-slate-100 p-6 rounded-xl border border-slate-800 shadow-lg font-mono text-[11px] overflow-x-auto whitespace-pre leading-relaxed">
{`[Patient Steve]     [Nurse Clarisse]     [Dr. Nkolo]     [Lab Tech Fofana]    [Minsante Gov Portal]
     |                     |                  |                  |                     |
     |--- 1. Enter Vitals -|                  |                  |                     |
     |    (BP, SpO2, Temp) |                  |                  |                     |
     |                     |--- 2. Push Triage|                  |                     |
     |                     |    (ORANGE Alert)|                  |                     |
     |                     |----------------->|                  |                     |
     |                     |                  |                  |                     |
     |                                        |--- 3. Diagnosis -|                     |
     |                                        |    & Order Lab   |                     |
     |                                        |----------------->|                     |
     |                                        |                  |                     |
     |                                                           |--- 4. Upload Slide -|
     |                                                           |    (Malaria Positv) |
     |                                                           |-------------------->|
     |                                                           |                     |
     |                                                           |                     |--- 5. Trigger Outbreak Alert
     |                                                           |                     |    (Centre Region, +1 case)
     |                                                           |                     |---------------------------->`}
        </div>
      )
    },
    class: {
      title: "5. Clinical Entity Class Diagram",
      description: "Displays the database object relationships and properties (MongoDB / Document schema mappings).",
      details: "Highlights strict database normalizations and model keys designed for safe enterprise scalability.",
      render: () => (
        <div className="bg-slate-900 text-slate-100 p-6 rounded-xl border border-slate-800 shadow-lg grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
          <div className="border border-slate-800 bg-slate-950 p-3 rounded">
            <div className="font-bold text-teal-400 border-b border-slate-800 pb-1 mb-2">class Patient</div>
            <div>- id: String (cniNumber)</div>
            <div>- name: String</div>
            <div>- gender: String</div>
            <div>- bloodType: String</div>
            <div>- vitalsHistory: Array&lt;Vitals&gt;</div>
            <div>- currentTriage: String</div>
          </div>
          <div className="border border-slate-800 bg-slate-950 p-3 rounded">
            <div className="font-bold text-sky-400 border-b border-slate-800 pb-1 mb-2 font-mono">class MedicalRecord</div>
            <div>- id: String</div>
            <div>- patientId: String</div>
            <div>- doctorId: String</div>
            <div>- diagnosis: String</div>
            <div>- prescription: String</div>
            <div>- facilityId: String</div>
          </div>
          <div className="border border-slate-800 bg-slate-950 p-3 rounded">
            <div className="font-bold text-pink-400 border-b border-slate-800 pb-1 mb-2">class LabResult</div>
            <div>- id: String</div>
            <div>- patientId: String</div>
            <div>- requestedByDoctorId: String</div>
            <div>- status: 'Normal'|'Critical'</div>
            <div>- testType: String</div>
            <div>- resultDetails: String</div>
          </div>
        </div>
      )
    },
    component: {
      title: "6. Operational Component Diagram",
      description: "Visualizes the technical interactions between React presentation layers, Node Express servers, and secondary APIs.",
      details: "Bridges state routers, authentication logic, and server processing layers securely.",
      render: () => (
        <div className="bg-slate-900 text-slate-100 p-6 rounded-xl border border-slate-800 shadow-lg text-center font-sans">
          <div className="flex flex-col md:flex-row items-center justify-around gap-4 py-4">
            <div className="bg-indigo-950/55 p-4 rounded-xl border border-indigo-800 max-w-[200px]">
              <div className="font-bold text-indigo-300 text-xs mb-2">FE Presentation (React)</div>
              <p className="text-[10px] text-slate-400">Main Dashboard UI, Epidemiology charts, state routing engine</p>
            </div>
            <div className="text-xl text-teal-500">➡ REST / RPC ➡</div>
            <div className="bg-teal-950/55 p-4 rounded-xl border border-teal-800 max-w-[200px]">
              <div className="font-bold text-teal-300 text-xs mb-2">Backend Server (Node.js)</div>
              <p className="text-[10px] text-slate-400">Express REST APIs, Triage Evaluators, Secure Audit Aggregations</p>
            </div>
            <div className="text-xl text-teal-500">➡ HTTPS ➡</div>
            <div className="bg-slate-750 p-4 rounded-xl border border-slate-650 max-w-[200px]">
              <div className="font-bold text-slate-200 text-xs mb-2">External Ecosystem</div>
              <p className="text-[10px] text-slate-400">Gemini 3.5 AI Assistant, MINSANTE Outbreak stream, MongoDB ledger</p>
            </div>
          </div>
        </div>
      )
    },
    deployment: {
      title: "7. Hardware & Deployment Topology",
      description: "Shows how the NHRMS application scales across production containers and regional clouds.",
      details: "Leverages sandboxed Docker containers in Cloud Run, paired with secondary Mongo clustering to keep Cameroon's clinical registers fully available and resilient to regional offline constraints.",
      render: () => (
        <div className="bg-slate-900 text-slate-100 p-6 rounded-xl border border-slate-800 shadow-lg font-mono text-[11px] leading-relaxed">
{`+---------------------------------------------------------------------------------+
|                               CAMEROON EDGE PORTS                               |
+---------------------------------------------------------------------------------+
|  [Clinical Desktop Web Clients]  [Field Tablets (Buea/Maroua/Garoua)]  [Smartphones]
|                        |                                   |                 |
|                        +-----------------+-----------------+-----------------+
|                                          | HTTPS / SSL
                                           v
+---------------------------------------------------------------------------------+
|                      CLOUDRUN SANDBOXED CONTAINER (Port 3000)                   |
+---------------------------------------------------------------------------------+
|  +--------------------------------+       +------------------------------------+|
|  |       Nginx Secure Ingress     | ----> |       Node.js Express Engine       ||
|  +--------------------------------+       +------------------------------------+|
|                                                              |                  |
|                                                              v                  |
|                                           +------------------------------------+|
|                                           |     In-Memory / Mongo Storage      ||
|                                           +------------------------------------+|
+---------------------------------------------------------------------------------+
                                                               |
                                                               v
+---------------------------------------------------------------------------------+
|                             EXTERNAL GOOGLE CLOUD                               |
+---------------------------------------------------------------------------------+
|  [Gemini Model: gemini-3.5-flash]              [Google Maps Grounding Platform] |
+---------------------------------------------------------------------------------+`}
        </div>
      )
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen p-6 font-sans">
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">System Architecture & Diagnostic Diagrams</h1>
          <p className="text-slate-500 text-sm mt-1">Republic of Cameroon • National Health Records Management System (NHRMS)</p>
        </div>

        {/* Tabs switcher */}
        <div className="bg-white border border-slate-200 rounded-xl p-1 shadow-sm flex flex-wrap gap-1">
          {Object.entries(diagrams).map(([key, value]) => {
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key as any)}
                className={`flex-1 py-2 px-3 text-xs font-semibold rounded-lg transition-all ${
                  isActive
                    ? 'bg-[#0B1F3A] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {key.toUpperCase()}
              </button>
            );
          })}
        </div>

        {/* Selected Diagram Content */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Network className="w-5 h-5 text-[#0F766E]" />
              {diagrams[activeTab].title}
            </h2>
            <p className="text-slate-500 text-xs mt-1 font-medium">{diagrams[activeTab].description}</p>
          </div>

          <div className="py-2">
            {diagrams[activeTab].render()}
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex gap-3 items-start">
            <Cpu className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest">Architectural Insight</h4>
              <p className="text-slate-600 text-xs mt-0.5 leading-relaxed">{diagrams[activeTab].details}</p>
            </div>
          </div>
        </div>

        {/* Security & Design Standards Panel */}
        <div className="bg-[#0B1F3A] text-white p-6 rounded-2xl shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1.5">
            <div className="bg-white/10 w-fit p-1.5 rounded-lg text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm">Strict Role-Based Security</h3>
            <p className="text-[11px] text-slate-300">NHRMS enforces rigid cryptographic validation ensuring data isolation. No medical profiles can bleed between roles.</p>
          </div>
          <div className="space-y-1.5">
            <div className="bg-white/10 w-fit p-1.5 rounded-lg text-sky-400">
              <Activity className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm">Dynamic Triage Cascade</h3>
            <p className="text-[11px] text-slate-300 font-sans">Vitals inputted by field nursing staffs instantly calculate diagnostic urgency tags, updating the clinical grid queues in real-time.</p>
          </div>
          <div className="space-y-1.5">
            <div className="bg-white/10 w-fit p-1.5 rounded-lg text-pink-400">
              <Network className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm">Epidemiological Outbreak Stream</h3>
            <p className="text-[11px] text-slate-300">MINSANTE directors receive automated disease counts to forecast responses and distribute critical lifeload resources.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
