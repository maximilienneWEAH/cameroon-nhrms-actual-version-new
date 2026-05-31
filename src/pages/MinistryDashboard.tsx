import React from 'react';
import { 
  TrendingUp, Users, ShieldAlert, BarChart3, Activity, 
  Map, Building2, Droplets, AlertTriangle, Syringe,
  FileSpreadsheet, ArrowUpRight
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Patient, LabResult, MedicalRecord } from '../types';

interface MinistryDashboardProps {
  patients: Patient[];
  results: LabResult[];
  records: MedicalRecord[];
}

export default function MinistryDashboard({ patients, results, records }: MinistryDashboardProps) {

  // 1. Regional Distribution chart data
  const regionalData = [
    { name: 'Centre', Malaria: 450, Cholera: 15, TB: 45, Patients: patients.filter(p => p.region === 'Centre').length * 20 },
    { name: 'Littoral', Malaria: 390, Cholera: 65, TB: 32, Patients: patients.filter(p => p.region === 'Littoral').length * 20 },
    { name: 'Extreme-Nord', Malaria: 780, Cholera: 140, TB: 80, Patients: patients.filter(p => p.region === 'Extreme-Nord').length * 20 },
    { name: 'Nord-Ouest', Malaria: 290, Cholera: 12, TB: 18, Patients: patients.filter(p => p.region === 'Nord-Ouest').length * 20 },
    { name: 'Sud-Ouest', Malaria: 320, Cholera: 40, TB: 24, Patients: patients.filter(p => p.region === 'Sud-Ouest').length * 20 },
  ];

  // 2. Disease breakdown metrics counts (Malaria / Cholera etc)
  const diseaseDistribution = [
    { name: 'Malaria falciparum', value: 3200, color: '#0F766E' },
    { name: 'Cholera (bacterial)', value: 450, color: '#ef4444' },
    { name: 'Tuberculosis (TB)', value: 240, color: '#f59e0b' },
    { name: 'HIV/AIDS', value: 180, color: '#3b82f6' },
    { name: 'Typhoid (Salmonella)', value: 540, color: '#8b5cf6' },
  ];

  // 3. System totals counters
  const criticalPathologyCount = results.filter(r => r.status === 'Critical').length;
  const activeTriageRed = patients.filter(p => p.currentTriage === 'RED').length;

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl font-black text-[#0B1F3A] flex items-center gap-2">
          <Map className="w-6 h-6 text-[#0F766E]" />
          MINSANTE National Epidemiological Console
        </h1>
        <p className="text-slate-400 text-xs mt-0.5">Republic of Cameroon Centralized Disease Vectors & Healthcare Resources Ledger</p>
      </div>

      {/* Big metric dashboard panels */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div className="bg-white border border-slate-205 p-4 rounded-xl shadow-sm flex items-center gap-3">
          <div className="bg-red-50 text-red-700 p-2.5 rounded-lg shrink-0">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider block">Critical Lab Flags</span>
            <span className="text-xl font-extrabold text-[#991B1B]">{criticalPathologyCount} Active Alert</span>
            <span className="text-[10px] text-red-655 font-semibold block mt-0.5 mt-0.5">Immediate intervention</span>
          </div>
        </div>

        <div className="bg-white border border-slate-205 p-4 rounded-xl shadow-sm flex items-center gap-3">
          <div className="bg-orange-50 text-orange-700 p-2.5 rounded-lg shrink-0">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider block">Red Triage Emergencies</span>
            <span className="text-xl font-extrabold text-slate-800">{activeTriageRed} Patients</span>
            <span className="text-[10px] text-slate-450 block mt-0.5">Currently in ER holding beds</span>
          </div>
        </div>

        <div className="bg-white border border-slate-205 p-4 rounded-xl shadow-sm flex items-center gap-3">
          <div className="bg-teal-50 text-[#0F766E] p-2.5 rounded-lg shrink-0">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider block">Malaria Index Index</span>
            <span className="text-xl font-extrabold text-slate-800">42% Positivity</span>
            <span className="text-[10px] text-emerald-650 font-semibold block mt-0.5 uppercase">Stabilized trend</span>
          </div>
        </div>

        <div className="bg-white border border-slate-205 p-4 rounded-xl shadow-sm flex items-center gap-3">
          <div className="bg-blue-50 text-blue-700 p-2.5 rounded-lg shrink-0">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider block">Hospital Census Bed Ratio</span>
            <span className="text-xl font-extrabold text-slate-800">68% Capacity</span>
            <span className="text-[10px] text-slate-450 block mt-0.5">Available nationwide: 4,500</span>
          </div>
        </div>

      </div>

      {/* Epidemiology alerts banner */}
      <div className="bg-yellow-50 border border-yellow-200 text-yellow-850 p-4 rounded-2xl flex gap-3 text-xs">
        <AlertTriangle className="w-5 h-5 shrink-0 text-amber-500 mt-0.5" />
        <div className="space-y-1">
          <strong className="block uppercase text-amber-900 font-extrabold font-sans">Active Epidemic Vigilance • Extreme-Nord Division</strong>
          <p className="leading-relaxed leading-normal font-sans">
            Increased water-borne fecal vectors identified in Mogode health zones (Extreme-Nord). 
            All clinical nodes are directed to log dynamic Vibrio cholerae antigen rapid results with highest priority. Ensure hydration packages and vaccine files are stocked.
          </p>
        </div>
      </div>

      {/* Main epidemiology charts group */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 font-sans text-xs">
        
        {/* CHART 1: Regional disease cases comparison */}
        <div className="bg-white border border-slate-202 p-5 rounded-2xl shadow-sm space-y-4">
          <div>
            <h3 className="font-bold text-slate-850 text-sm flex items-center justify-between">
              <span>National Regional Outbreak Sorter</span>
              <span className="text-[10px] font-bold text-slate-400 font-mono">Count: Cases Vector (Monthly)</span>
            </h3>
            <p className="text-[11px] text-slate-400">Total counted diagnostics cases breakdown for premium Cameroon divisions</p>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={regionalData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Legend />
                <Bar dataKey="Malaria" fill="#0F766E" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Cholera" fill="#ef4444" radius={[4, 4, 0, 0]} />
                <Bar dataKey="TB" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CHART 2: Pathology ratio distribution */}
        <div className="bg-white border border-slate-202 p-5 rounded-2xl shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-850 text-sm">Overall Communicable Pathologies Ratio</h3>
            <p className="text-[11px] text-slate-400">Breakdown of reported medical registry cards categorizations</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
            <div className="h-48 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={diseaseDistribution}
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {diseaseDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legends list */}
            <div className="space-y-2">
              {diseaseDistribution.map((dis, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs">
                  <span className="flex items-center gap-1.5 font-sans font-semibold">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: dis.color }}></span>
                    {dis.name}
                  </span>
                  <span className="font-bold text-slate-700 font-mono">{dis.value} Cases</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
