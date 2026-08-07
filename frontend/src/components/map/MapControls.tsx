import React from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Crosshair, Layers } from 'lucide-react';

interface MapControlsProps {
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  onRecenterUser: () => void;
  showGraphEdges: boolean;
  onToggleGraphEdges: () => void;
}

const MapControls: React.FC<MapControlsProps> = ({
  zoom,
  onZoomIn,
  onZoomOut,
  onReset,
  onRecenterUser,
  showGraphEdges,
  onToggleGraphEdges,
}) => {
  return (
    <div className="absolute top-4 right-4 z-20 flex flex-col gap-2 glass-panel p-1.5 rounded-xl border border-slate-700/80 shadow-xl">
      <button
        onClick={onZoomIn}
        className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-all"
        title="Zoom In"
      >
        <ZoomIn className="w-5 h-5" />
      </button>
      <button
        onClick={onZoomOut}
        className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-all"
        title="Zoom Out"
      >
        <ZoomOut className="w-5 h-5" />
      </button>
      <button
        onClick={onRecenterUser}
        className="p-2 rounded-lg text-brand-300 hover:text-white hover:bg-brand-900/40 transition-all"
        title="Center on My Location"
      >
        <Crosshair className="w-5 h-5" />
      </button>
      <button
        onClick={onToggleGraphEdges}
        className={`p-2 rounded-lg transition-all ${
          showGraphEdges ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
        }`}
        title="Toggle Pathway Graph Network Layer"
      >
        <Layers className="w-5 h-5" />
      </button>
      <button
        onClick={onReset}
        className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
        title="Reset Map View"
      >
        <RotateCcw className="w-5 h-5" />
      </button>
    </div>
  );
};

export default MapControls;
