import React from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { Accessibility, Eye, Type, Volume2, Zap, X, Check } from 'lucide-react';

interface AccessibilityToolbarProps {
  onClose?: () => void;
}

const AccessibilityToolbar: React.FC<AccessibilityToolbarProps> = ({ onClose }) => {
  const {
    settings,
    toggleHighContrast,
    toggleLargeText,
    toggleReducedMotion,
    toggleVoiceReadout,
    toggleWheelchairMode,
  } = useAccessibility();

  return (
    <div className="w-80 glass-panel rounded-2xl p-4 border border-slate-700 shadow-2xl space-y-3 text-xs animate-in fade-in duration-150">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <h3 className="font-bold text-sm text-white font-outfit flex items-center gap-1.5">
          <Accessibility className="w-4 h-4 text-brand-400" /> Accessibility Controls
        </h3>
        {onClose && (
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Control Toggles */}
      <div className="space-y-2">
        {/* High Contrast */}
        <button
          onClick={toggleHighContrast}
          className={`w-full p-2.5 rounded-xl border flex items-center justify-between transition-all ${
            settings.highContrast
              ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 font-bold'
              : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-amber-400" />
            <span>High Contrast Colors</span>
          </div>
          {settings.highContrast && <Check className="w-4 h-4 text-amber-400" />}
        </button>

        {/* Large Text */}
        <button
          onClick={toggleLargeText}
          className={`w-full p-2.5 rounded-xl border flex items-center justify-between transition-all ${
            settings.largeText
              ? 'bg-brand-500/20 border-brand-500/50 text-brand-300 font-bold'
              : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <div className="flex items-center gap-2">
            <Type className="w-4 h-4 text-brand-400" />
            <span>Large Font Size</span>
          </div>
          {settings.largeText && <Check className="w-4 h-4 text-brand-400" />}
        </button>

        {/* Reduced Motion */}
        <button
          onClick={toggleReducedMotion}
          className={`w-full p-2.5 rounded-xl border flex items-center justify-between transition-all ${
            settings.reducedMotion
              ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-300 font-bold'
              : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-indigo-400" />
            <span>Reduced Motion</span>
          </div>
          {settings.reducedMotion && <Check className="w-4 h-4 text-indigo-400" />}
        </button>

        {/* Voice Readout */}
        <button
          onClick={toggleVoiceReadout}
          className={`w-full p-2.5 rounded-xl border flex items-center justify-between transition-all ${
            settings.voiceReadout
              ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 font-bold'
              : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <div className="flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-emerald-400" />
            <span>Spoken Turn Narration</span>
          </div>
          {settings.voiceReadout && <Check className="w-4 h-4 text-emerald-400" />}
        </button>

        {/* Step-Free Wheelchair Priority */}
        <button
          onClick={toggleWheelchairMode}
          className={`w-full p-2.5 rounded-xl border flex items-center justify-between transition-all ${
            settings.wheelchairMode
              ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300 font-bold'
              : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <div className="flex items-center gap-2">
            <Accessibility className="w-4 h-4 text-cyan-400" />
            <span>Step-Free Ramp Priority</span>
          </div>
          {settings.wheelchairMode && <Check className="w-4 h-4 text-cyan-400" />}
        </button>
      </div>

    </div>
  );
};

export default AccessibilityToolbar;
