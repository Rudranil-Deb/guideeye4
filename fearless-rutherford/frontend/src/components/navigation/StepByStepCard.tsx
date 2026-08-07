import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { ArrowUp, ArrowLeft, ArrowRight, CheckCircle, Volume2, ChevronRight, ChevronLeft, StopCircle } from 'lucide-react';
import { SpeechService } from '../../services/speechService';

const StepByStepCard: React.FC = () => {
  const {
    isLiveNavigating,
    routeResult,
    currentStepIndex,
    nextNavigationStep,
    prevNavigationStep,
    stopLiveNavigation,
    destinationLocation,
  } = useNavigation();

  if (!isLiveNavigating || !routeResult || routeResult.steps.length === 0) {
    return null;
  }

  const currentStep = routeResult.steps[currentStepIndex] || routeResult.steps[0];
  const totalSteps = routeResult.steps.length;

  const getDirectionIcon = (dir: string) => {
    switch (dir) {
      case 'turn_left':
      case 'slight_left':
        return <ArrowLeft className="w-8 h-8 text-brand-400" />;
      case 'turn_right':
      case 'slight_right':
        return <ArrowRight className="w-8 h-8 text-brand-400" />;
      case 'arrive':
        return <CheckCircle className="w-8 h-8 text-emerald-400" />;
      default:
        return <ArrowUp className="w-8 h-8 text-brand-400" />;
    }
  };

  const handleReplayVoice = () => {
    SpeechService.speak(currentStep.instruction);
  };

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40 w-11/12 max-w-lg glass-panel rounded-3xl p-5 border border-brand-500/40 shadow-2xl shadow-brand-500/20 animate-in fade-in slide-in-from-bottom-6 duration-200">
      
      {/* Header Bar */}
      <div className="flex items-center justify-between text-xs mb-3 border-b border-slate-800 pb-2">
        <span className="font-bold text-brand-300 flex items-center gap-1.5 font-outfit uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          Live Navigation • Step {currentStepIndex + 1} of {totalSteps}
        </span>
        <button
          onClick={stopLiveNavigation}
          className="text-rose-400 hover:text-rose-300 font-bold flex items-center gap-1 bg-rose-950/40 px-2.5 py-1 rounded-lg border border-rose-800/40"
        >
          <StopCircle className="w-3.5 h-3.5" /> Stop
        </button>
      </div>

      {/* Main Instruction Display */}
      <div className="flex items-center gap-4 py-2">
        <div className="w-14 h-14 rounded-2xl bg-brand-500/20 border border-brand-500/30 flex items-center justify-center shrink-0">
          {getDirectionIcon(currentStep.direction)}
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-base text-white font-outfit leading-snug">
            {currentStep.instruction}
          </h3>
          {currentStep.distanceMeters > 0 && (
            <p className="text-xs text-brand-300 font-medium mt-1">
              In {currentStep.distanceMeters} meters
            </p>
          )}
        </div>
        <button
          onClick={handleReplayVoice}
          className="p-3 rounded-xl bg-slate-800/80 hover:bg-brand-600 text-slate-300 hover:text-white border border-slate-700 transition-all shrink-0"
          title="Replay Voice Instruction"
        >
          <Volume2 className="w-5 h-5" />
        </button>
      </div>

      {/* Step Navigation Controls */}
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-800">
        <button
          onClick={prevNavigationStep}
          disabled={currentStepIndex === 0}
          className="px-4 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 disabled:opacity-30 text-xs font-semibold text-slate-200 flex items-center gap-1 transition-all"
        >
          <ChevronLeft className="w-4 h-4" /> Previous Step
        </button>

        <span className="text-xs text-slate-400">Target: {destinationLocation?.name}</span>

        <button
          onClick={nextNavigationStep}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-xs font-bold text-white flex items-center gap-1 shadow-lg shadow-brand-600/30 transition-all"
        >
          <span>Next Step</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};

export default StepByStepCard;
