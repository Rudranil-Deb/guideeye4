import React from 'react';
import { Location } from '../../types/location';
import { Navigation, Clock, Phone, Accessibility, ArrowUpRight, X, Building, CheckCircle2, AlertCircle } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';

interface BuildingPopupCardProps {
  location: Location;
  onClose: () => void;
}

const BuildingPopupCard: React.FC<BuildingPopupCardProps> = ({ location, onClose }) => {
  const { setDestinationLocation, computeRoute, startLocation } = useNavigation();

  const handleNavigateHere = () => {
    setDestinationLocation(location);
    computeRoute(startLocation?.id, location.id);
    onClose();
  };

  return (
    <div className="absolute bottom-6 left-6 z-30 w-80 sm:w-96 glass-panel rounded-2xl p-5 border border-slate-700/80 shadow-2xl shadow-black/60 animate-in fade-in slide-in-from-bottom-4 duration-200">
      
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-brand-500/20 text-brand-300 border border-brand-500/30 uppercase tracking-wider">
            {location.category} • {location.buildingCode}
          </span>
          <h3 className="font-bold text-lg text-white font-outfit mt-1 leading-snug">{location.name}</h3>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-lg bg-slate-800/60 text-slate-400 hover:text-white border border-slate-700/50"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Image if available */}
      {location.imageUrl && (
        <div className="w-full h-32 rounded-xl overflow-hidden mb-3 border border-slate-800">
          <img src={location.imageUrl} alt={location.name} className="w-full h-full object-cover" />
        </div>
      )}

      {/* Description */}
      <p className="text-xs text-slate-300 leading-relaxed mb-4">{location.description}</p>

      {/* Details Grid */}
      <div className="grid grid-cols-2 gap-2 text-xs mb-4">
        <div className="flex items-center gap-1.5 text-slate-300 bg-slate-900/60 p-2 rounded-lg border border-slate-800">
          <Clock className="w-3.5 h-3.5 text-brand-400" />
          <span className="truncate">{location.operatingHours}</span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-300 bg-slate-900/60 p-2 rounded-lg border border-slate-800">
          <Building className="w-3.5 h-3.5 text-indigo-400" />
          <span>Floor Level: {location.floorLevel}</span>
        </div>
      </div>

      {/* Accessibility Badges */}
      <div className="flex flex-wrap items-center gap-1.5 mb-5">
        {location.isAccessible ? (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Wheelchair Accessible
          </span>
        ) : (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1">
            <AlertCircle className="w-3 h-3 text-rose-400" /> Stairs Only
          </span>
        )}
        {location.hasElevator && (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            Elevator Available
          </span>
        )}
        {location.hasRamp && (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
            Ramp Entrance
          </span>
        )}
      </div>

      {/* Action Button */}
      <button
        onClick={handleNavigateHere}
        className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-brand-600 via-indigo-600 to-accent-cyan hover:from-brand-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-brand-600/30 flex items-center justify-center gap-2 transition-all"
      >
        <Navigation className="w-4 h-4 fill-white" /> Navigate To This Building
      </button>

    </div>
  );
};

export default BuildingPopupCard;
