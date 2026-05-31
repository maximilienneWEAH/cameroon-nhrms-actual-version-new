import React, { useState } from 'react';
import { ShieldCheck, UserCheck, Search, Filter, AlertCircle, Sparkles, Award, Plus, Mail, UserPlus, HeartPulse } from 'lucide-react';
import { User } from '../types';

interface UserManagementProps {
  users: User[];
  onAddUser?: (newUser: Omit<User, 'id'>) => Promise<void>;
  onDeleteUser?: (userId: string) => Promise<void>;
  currentUser?: User;
}

export default function UserManagement({ users, onAddUser, onDeleteUser, currentUser }: UserManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('');

  // Add user form states
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [role, setRole] = useState<string>('doctor');
  const [email, setEmail] = useState('');
  const [facilityId, setFacilityId] = useState('fac-1');
  const [specialty, setSpecialty] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [isSubmitSuccesful, setIsSubmitSuccesful] = useState(false);
  const [createdUserCredentials, setCreatedUserCredentials] = useState<{
    name: string;
    username: string;
    password?: string;
    role: string;
  } | null>(null);

  const generateRandomPassword = () => {
    const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
    let result = 'NHRMS-';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const filteredUsers = users.filter(usr => {
    const matchesSearch = usr.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          usr.username.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter ? usr.role === roleFilter : true;
    return matchesSearch && matchesRole;
  });

  const handleCreatePractitioner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !username || !email) {
      alert("Name, username and certified email are required.");
      return;
    }

    if (onAddUser) {
      const cleanUsername = username.toLowerCase().replace(/\s+/g, '.');
      const generatedPassword = generateRandomPassword();
      
      // Select appropriate placeholder avatar
      let randAvatar = 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200';
      if (role === 'nurse') {
        randAvatar = 'https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&q=80&w=200';
      } else if (role === 'lab_tech') {
        randAvatar = 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=200';
      } else if (role === 'patient') {
        randAvatar = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200';
      } else if (role === 'admin' || role === 'moh') {
        randAvatar = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200';
      }

      await onAddUser({
        username: cleanUsername,
        password: generatedPassword,
        name,
        role: role as any,
        facilityId,
        email,
        avatarUrl: randAvatar,
        specialty: role === 'doctor' ? specialty : undefined,
        licenseNumber: role === 'doctor' ? licenseNumber : undefined
      });

      setCreatedUserCredentials({
        name,
        username: cleanUsername,
        password: generatedPassword,
        role: role.replace('_', ' ').toUpperCase()
      });
      setIsSubmitSuccesful(true);

      // Clean inputs
      setName('');
      setUsername('');
      setEmail('');
      setSpecialty('');
      setLicenseNumber('');
    }
  };

  const isAdmin = currentUser?.role === 'admin';

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-[#0F766E]" />
            Credentialed Clinical Workers Registry
          </h1>
          <p className="text-slate-400 text-xs mt-0.5 font-sans">Official license ledger for medical personnel in Saint Cameroon (ONMC authorized)</p>
        </div>

        {isAdmin && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-[#0F766E] hover:bg-teal-800 text-white font-extrabold text-xs py-3 px-5 rounded-xl flex items-center gap-2 transition-all shadow-sm shadow-teal-700/10"
          >
            <UserPlus className="w-4 h-4" />
            {showForm ? 'View Registry Roster' : 'Register New Practitioner'}
          </button>
        )}
      </div>

      {/* ADMIN ADD USER FORM PANEL */}
      {showForm && isAdmin && (
        <form onSubmit={handleCreatePractitioner} className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm space-y-4 font-sans text-xs animate-fadeIn">
          <h3 className="text-sm font-extrabold text-[#0B1F3A] flex items-center gap-1">
            <HeartPulse className="w-4 h-4 text-[#0F766E]" /> Register Government Certified Practitioner coordinates
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[10px] font-extrabold text-slate-500 uppercase mb-1">Full Legal Name</label>
              <input 
                type="text" required placeholder="e.g. Dr. Amadou Bello"
                value={name} onChange={(e) => setName(e.target.value)}
                className="w-full border border-slate-200 p-2.5 rounded-lg focus:outline-[#0F766E] font-medium"
              />
            </div>
            <div>
              <label className="block text-[10px] font-extrabold text-slate-500 uppercase mb-1">Login Username (No spaces)</label>
              <input 
                type="text" required placeholder="e.g. dr.bello"
                value={username} onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/\s+/g, ''))}
                className="w-full border border-slate-205 p-2.5 rounded-lg focus:outline-[#0F766E] font-mono font-medium"
              />
            </div>
            <div>
              <label className="block text-[10px] font-extrabold text-slate-500 uppercase mb-1">Government Email ID</label>
              <input 
                type="email" required placeholder="e.g. bello@health.gov.cm"
                value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-slate-200 p-2.5 rounded-lg focus:outline-[#0F766E] font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[10px] font-extrabold text-slate-500 uppercase mb-1">Practitioner Role</label>
              <select
                value={role} onChange={(e) => setRole(e.target.value)}
                className="w-full border border-slate-200 p-2.5 rounded-lg font-bold focus:outline-[#0F766E]"
              >
                <option value="doctor">Medical Doctor (Dr.)</option>
                <option value="nurse">Registered Nurse (RN)</option>
                <option value="lab_tech">Laboratory Technologist</option>
                <option value="admin">System Administrator</option>
                <option value="moh">Ministry / MoH Representative</option>
                <option value="patient">Registered Patient</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-extrabold text-slate-500 uppercase mb-1">Primary Clinical Facility</label>
              <select
                value={facilityId} onChange={(e) => setFacilityId(e.target.value)}
                className="w-full border border-slate-200 p-2.5 rounded-lg font-bold focus:outline-[#0F766E]"
              >
                <option value="fac-1">Yaoundé Central Hospital</option>
                <option value="fac-2">Laquintinie Hospital Douala</option>
                <option value="fac-3">Bamenda Regional Hospital</option>
                <option value="fac-4">Limbe Regional Hospital</option>
                <option value="fac-5">Maroua Regional Hospital</option>
              </select>
            </div>
          </div>

          {role === 'doctor' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-slideDown">
              <div>
                <label className="block text-[10px] font-extrabold text-slate-500 uppercase mb-1">Clinical Specialty</label>
                <input 
                  type="text" required placeholder="e.g. Pediatrics / Infectious diseases"
                  value={specialty} onChange={(e) => setSpecialty(e.target.value)}
                  className="w-full border border-slate-200 p-2.5 rounded-lg focus:outline-[#0F766E] font-medium"
                />
              </div>
              <div>
                <label className="block text-[10px] font-extrabold text-slate-500 uppercase mb-1">ONMC National License Code</label>
                <input 
                  type="text" required placeholder="e.g. ONMC-2026-88301"
                  value={licenseNumber} onChange={(e) => setLicenseNumber(e.target.value)}
                  className="w-full border border-slate-200 p-2.5 rounded-lg focus:outline-[#0F766E] font-mono font-bold text-amber-700"
                />
              </div>
            </div>
          )}

          <div className="flex justify-between items-center border-t border-slate-100 pt-4">
            <span className="text-[10px] text-slate-400">
              *Added workers are statefully persisted inside secure MongoDB container nodes and can log in immediately.
            </span>
            <button 
              type="submit"
              className="bg-[#0B1F3A] hover:bg-slate-900 text-white font-black py-2.5 px-6 rounded-xl text-xs transition-all flex items-center gap-1"
            >
              <UserPlus className="w-4.5 h-4.5" /> Commmit practitioner credential state
            </button>
          </div>

          {isSubmitSuccesful && createdUserCredentials && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-950 p-5 rounded-2xl space-y-3.5 animate-fadeIn font-sans mt-4">
              <div className="flex items-start gap-2.5">
                <Sparkles className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 animate-pulse" />
                <div>
                  <h4 className="font-extrabold text-sm text-emerald-800">✓ Practitioner Registered & Credentials Generated!</h4>
                  <p className="text-[11px] text-emerald-700 font-medium">This clinical worker can now log into NHRMS immediately using the credentials below.</p>
                </div>
              </div>
              
              <div className="bg-white border border-emerald-150 rounded-xl p-4 space-y-2 max-w-md shadow-sm">
                <div className="flex justify-between text-[11px] border-b border-slate-100 pb-1.5 font-bold">
                  <span className="text-slate-450 font-medium font-mono">PRACTITIONER:</span>
                  <span className="text-slate-800">{createdUserCredentials.name}</span>
                </div>
                <div className="flex justify-between text-[11px] border-b border-slate-100 pb-1.5 font-bold">
                  <span className="text-slate-450 font-medium font-mono">ROLE:</span>
                  <span className="text-slate-800 uppercase text-[10px] tracking-wider">{createdUserCredentials.role}</span>
                </div>
                <div className="flex justify-between text-[11px] border-b border-slate-100 pb-1.5 font-bold">
                  <span className="text-slate-450 font-medium font-mono">LOGIN USERNAME:</span>
                  <span className="text-[#0F766E] font-mono">{createdUserCredentials.username}</span>
                </div>
                <div className="flex justify-between text-[11px] font-bold">
                  <span className="text-slate-450 font-medium font-mono">ACCESS PIN / PASSWORD:</span>
                  <span className="text-rose-600 font-mono bg-rose-50 px-2.5 py-0.5 rounded border border-rose-100 font-black tracking-widest text-xs">{createdUserCredentials.password}</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitSuccesful(false);
                    setCreatedUserCredentials(null);
                    setShowForm(false);
                  }}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-[11px] py-2 px-5 rounded-lg shadow-sm transition-all"
                >
                  Acknowledge & Clear
                </button>
              </div>
            </div>
          )}
        </form>
      )}

      {/* Filter Roster */}
      <div className="bg-white border border-slate-205 p-4 rounded-xl shadow-sm text-xs flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search certified doctor, nurse, or technologist..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border border-slate-200 pl-9 pr-3 py-2.5 rounded-lg bg-slate-50 focus:bg-white focus:outline-[#0F766E]"
          />
        </div>

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="border border-slate-200 p-2.5 rounded-lg bg-slate-50 font-bold"
        >
          <option value="">All Certified Roles</option>
          <option value="doctor">Medical Doctor (Dr.)</option>
          <option value="nurse">Registered Nurse (RN)</option>
          <option value="lab_tech">Laboratory Technologist</option>
          <option value="moh">Ministry Observer Node</option>
          <option value="admin">System Architect Administrator</option>
          <option value="patient">Registered Patient</option>
        </select>
      </div>

      {/* Personnel Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((usr) => {
            return (
              <div key={usr.id} className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-4 font-sans text-xs hover:border-[#0F766E]/40 transition-all flex flex-col justify-between">
                <div className="flex items-start gap-4">
                  <img 
                    src={usr.avatarUrl} 
                    alt={usr.name} 
                    className="w-14 h-14 rounded-full border border-slate-200 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="space-y-0.5">
                    <h3 className="font-extrabold text-slate-900 text-sm">{usr.name}</h3>
                    <p className="text-[10px] uppercase font-bold text-[#0F766E] font-mono tracking-widest">{usr.role.replace('_', ' ')}</p>
                    <p className="text-[10px] text-slate-400 font-mono">@{usr.username}</p>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-3.5 space-y-2">
                  <table className="w-full text-slate-500 font-semibold space-y-1">
                    <tbody>
                      <tr>
                        <td className="py-0.5 text-slate-400 font-medium">Facility ID:</td>
                        <td className="py-0.5 text-slate-800 font-bold">{usr.facilityId === 'fac-1' ? 'Yaoundé Central Hospital' : 'Partner Clinic Node'}</td>
                      </tr>
                      {usr.licenseNumber && (
                        <tr>
                          <td className="py-0.5 text-slate-400 font-medium">ONMC License:</td>
                          <td className="py-0.5 text-slate-800 font-mono font-bold text-amber-700 flex items-center gap-1">
                            <Award className="w-3.5 h-3.5 text-amber-500" /> {usr.licenseNumber}
                          </td>
                        </tr>
                      )}
                      <tr>
                        <td className="py-0.5 text-slate-400 font-medium">Email Profile:</td>
                        <td className="py-0.5 text-slate-700 font-mono leading-normal break-all">{usr.email}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="flex justify-between items-center bg-slate-50 border border-slate-100 p-2.5 rounded-lg text-slate-455 text-[10px]">
                  <span>Credentials Status: Active</span>
                  {isAdmin && usr.id !== currentUser?.id && (
                    <button 
                      onClick={() => {
                        if (confirm(`Are you absolutely sure you want to delete user "${usr.name}"? This action cannot be undone.`)) {
                          onDeleteUser?.(usr.id);
                        }
                      }}
                      className="text-red-600 hover:text-red-800 font-extrabold hover:underline"
                    >
                      Delete User
                    </button>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-1 md:col-span-3 py-12 bg-white rounded-2xl border border-slate-200 text-center text-slate-400 italic">
            No registered certified practitioners match the criteria.
          </div>
        )}
      </div>

    </div>
  );
}
