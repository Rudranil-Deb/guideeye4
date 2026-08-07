import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigation } from '../../context/NavigationContext';
import { Building, Layers, BarChart3, ShieldCheck, LogOut } from 'lucide-react';
import LocationManager from './LocationManager';
import PathwayEditor from './PathwayEditor';
import AnalyticsOverview from './AnalyticsOverview';

const AdminDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const { locations } = useNavigation();
  const [activeTab, setActiveTab] = useState<'locations' | 'pathways' | 'analytics'>('locations');

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-violet-500/40 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-violet-600 to-brand-600 flex items-center justify-center text-white shadow-lg shadow-violet-600/30">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-extrabold text-2xl text-white font-outfit">GuideEye Admin Command Center</h1>
            <p className="text-xs text-slate-300">Logged in as <span className="font-semibold text-violet-300">{user?.email}</span> ({user?.role})</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-rose-950/40 text-slate-300 hover:text-rose-400 border border-slate-700 text-xs font-bold flex items-center gap-1.5 transition-all"
        >
          <LogOut className="w-4 h-4" /> Log Out
        </button>
      </div>

      {/* Tabs Bar */}
      <div className="flex items-center gap-2 bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800">
        <button
          onClick={() => setActiveTab('locations')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
            activeTab === 'locations'
              ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Building className="w-4 h-4" /> Building Locations
        </button>

        <button
          onClick={() => setActiveTab('pathways')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
            activeTab === 'pathways'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Layers className="w-4 h-4" /> Pathway Networks
        </button>

        <button
          onClick={() => setActiveTab('analytics')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
            activeTab === 'analytics'
              ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <BarChart3 className="w-4 h-4" /> Analytics Overview
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'locations' && <LocationManager locations={locations} onRefresh={() => {}} />}
      {activeTab === 'pathways' && <PathwayEditor />}
      {activeTab === 'analytics' && <AnalyticsOverview />}

    </div>
  );
};

export default AdminDashboard;
