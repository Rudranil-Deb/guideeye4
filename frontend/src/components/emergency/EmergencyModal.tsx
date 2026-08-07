import React from 'react';
import { ShieldAlert, HeartPulse, PhoneCall, MapPin, X, Navigation, CheckCircle2, AlertOctagon } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EmergencyModal: React.FC<EmergencyModalProps> = ({ isOpen, onClose }) => {
  const { locations, setDestinationLocation, computeRoute, startLocation } = useNavigation();

  if (!isOpen) return null;

  const medicalLoc = locations.find((l) => l.category === 'medical');
  const securityLoc = locations.find((l) => l.category === 'security');

  const handleRouteToMedical = () => {
    if (medicalLoc) {
      setDestinationLocation(medicalLoc);
      computeRoute(startLocation?.id, medicalLoc.id);
      onClose();
    }
  };

  const handleRouteToSecurity = () => {
    if (securityLoc) {
      setDestinationLocation(securityLoc);
      computeRoute(startLocation?.id, securityLoc.id);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      
      <div className="w-full max-w-lg glass-panel rounded-3xl p-6 border border-rose-500/40 shadow-2xl shadow-rose-600/30 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-rose-900/50 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-600 flex items-center justify-center text-white shadow-lg shadow-rose-600/50 animate-pulse">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-extrabold text-xl text-white font-outfit">Campus Emergency SOS</h2>
              <p className="text-xs text-rose-300">24/7 Paramedics, Police & Security Dispatch</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white border border-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Emergency Hotline Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href="tel:911"
            className="p-4 rounded-2xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold text-sm shadow-xl flex items-center justify-center gap-3 transition-all"
          >
            <PhoneCall className="w-5 h-5" />
            <span>Call 911 (City Emergency)</span>
          </a>

          <a
            href="tel:+15559110000"
            className="p-4 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-rose-500/50 text-rose-200 font-bold text-sm flex items-center justify-center gap-3 transition-all"
          >
            <PhoneCall className="w-5 h-5 text-rose-400" />
            <span>Campus Health Hotline</span>
          </a>
        </div>

        {/* Nearest Facilities Actions */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Quick Emergency Navigation</h3>
          
          {/* Medical Center Card */}
          <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center border border-rose-500/30">
                <HeartPulse className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-white">{medicalLoc?.name || 'University Health Center'}</h4>
                <p className="text-[10px] text-slate-400">{medicalLoc?.buildingCode} • Open 24/7</p>
              </div>
            </div>
            <button
              onClick={handleRouteToMedical}
              className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-1 shadow-md transition-all"
            >
              <Navigation className="w-3.5 h-3.5 fill-white" /> Route Here
            </button>
          </div>

          {/* Security HQ Card */}
          <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center border border-orange-500/30">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-white">{securityLoc?.name || 'Campus Security HQ'}</h4>
                <p className="text-[10px] text-slate-400">{securityLoc?.buildingCode} • Open 24/7</p>
              </div>
            </div>
            <button
              onClick={handleRouteToSecurity}
              className="px-3 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold flex items-center gap-1 shadow-md transition-all"
            >
              <Navigation className="w-3.5 h-3.5 fill-white" /> Route Here
            </button>
          </div>
        </div>

        {/* Notice */}
        <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
          <AlertOctagon className="w-4 h-4 text-amber-400 shrink-0" />
          <span>If you are in immediate personal danger, remain in a well-lit public area near North or South Gate checkpoints.</span>
        </div>

      </div>
    </div>
  );
};

export default EmergencyModal;
