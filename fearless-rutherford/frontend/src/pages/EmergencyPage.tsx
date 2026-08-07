import React from 'react';
import { ShieldAlert, HeartPulse, PhoneCall, MapPin, Navigation, ShieldCheck, AlertTriangle } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';
import { useNavigate } from 'react-router-dom';

const EmergencyPage: React.FC = () => {
  const { locations, setDestinationLocation, computeRoute, startLocation } = useNavigation();
  const navigate = useNavigate();

  const medicalLoc = locations.find((l) => l.category === 'medical');
  const securityLoc = locations.find((l) => l.category === 'security');
  const exits = locations.filter((l) => l.category === 'exit');

  const handleRouteTo = (loc: any) => {
    if (loc) {
      setDestinationLocation(loc);
      computeRoute(startLocation?.id, loc.id);
      navigate('/');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-rose-500/40 shadow-2xl space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-rose-600 flex items-center justify-center text-white shadow-lg shadow-rose-600/40 animate-pulse">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <div>
            <h1 className="font-extrabold text-2xl text-white font-outfit">Campus Safety & Emergency Response</h1>
            <p className="text-xs text-rose-300">24/7 First Aid, Paramedic Response, Fire Patrol & Security HQ</p>
          </div>
        </div>

        {/* Big Hotlines */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href="tel:911"
            className="p-5 rounded-2xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold text-base shadow-xl flex items-center justify-center gap-3 transition-all"
          >
            <PhoneCall className="w-6 h-6" /> Call 911 (City SOS)
          </a>

          <a
            href="tel:+15559110000"
            className="p-5 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-rose-500/50 text-rose-200 font-bold text-base flex items-center justify-center gap-3 transition-all"
          >
            <PhoneCall className="w-6 h-6 text-rose-400" /> +1 (555) 911-0000 (Medical)
          </a>
        </div>
      </div>

      {/* Facilities Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Health Center */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center border border-rose-500/30">
              <HeartPulse className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white font-outfit">{medicalLoc?.name || 'University Health Center'}</h3>
              <p className="text-xs text-slate-400">Building Code: {medicalLoc?.buildingCode || 'Bldg-105'}</p>
            </div>
          </div>
          <p className="text-xs text-slate-300">24/7 medical clinic, doctor consultations, first aid, and ambulance dispatch desk.</p>
          <button
            onClick={() => handleRouteTo(medicalLoc)}
            className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md"
          >
            <Navigation className="w-4 h-4 fill-white" /> Show Fastest Route to Medical Clinic
          </button>
        </div>

        {/* Security HQ */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center border border-orange-500/30">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white font-outfit">{securityLoc?.name || 'Campus Security HQ'}</h3>
              <p className="text-xs text-slate-400">Building Code: {securityLoc?.buildingCode || 'Bldg-106'}</p>
            </div>
          </div>
          <p className="text-xs text-slate-300">Campus security command desk, lost & found office, emergency escort patrol.</p>
          <button
            onClick={() => handleRouteTo(securityLoc)}
            className="w-full py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md"
          >
            <Navigation className="w-4 h-4 fill-white" /> Show Route to Security HQ
          </button>
        </div>
      </div>

      {/* Emergency Exits List */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="font-bold text-sm text-white font-outfit uppercase tracking-wider flex items-center gap-2">
          <MapPin className="w-4 h-4 text-emerald-400" /> Designated Campus Emergency Exit Gates
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {exits.map((exit) => (
            <div key={exit.id} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs">
              <div>
                <div className="font-semibold text-white">{exit.name}</div>
                <div className="text-[10px] text-slate-400">{exit.description}</div>
              </div>
              <button
                onClick={() => handleRouteTo(exit)}
                className="px-3 py-1 rounded-lg bg-emerald-600/30 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/40 text-[11px] font-bold"
              >
                Route
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default EmergencyPage;
