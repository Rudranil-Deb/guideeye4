import React from 'react';
import { Footprints, Accessibility, Bike, Car } from 'lucide-react';

const MapLegend: React.FC = () => {
  return (
    <div className="absolute top-4 left-4 z-20 hidden md:block glass-panel px-3 py-2.5 rounded-xl border border-slate-800 text-xs shadow-lg">
      <div className="font-bold text-slate-300 mb-2 font-outfit uppercase tracking-wider text-[10px]">
        Route Legend
      </div>
      <div className="flex items-center gap-4 text-slate-300">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-brand-500 inline-block"></span>
          <Footprints className="w-3.5 h-3.5 text-brand-400" />
          <span>Walk</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block"></span>
          <Accessibility className="w-3.5 h-3.5 text-emerald-400" />
          <span>Wheelchair</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-amber-400 inline-block"></span>
          <Bike className="w-3.5 h-3.5 text-amber-400" />
          <span>Cycle</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-cyan-400 inline-block"></span>
          <Car className="w-3.5 h-3.5 text-cyan-400" />
          <span>Drive</span>
        </div>
      </div>
    </div>
  );
};

export default MapLegend;
