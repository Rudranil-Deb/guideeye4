import React from 'react';
import NaturalLanguageSearchBar from '../components/navigation/NaturalLanguageSearchBar';
import CampusMap from '../components/map/CampusMap';
import RoutePanel from '../components/navigation/RoutePanel';
import StepByStepCard from '../components/navigation/StepByStepCard';
import FloatingAIAssistant from '../components/ai/FloatingAIAssistant';
import { Compass, Sparkles, Accessibility, ShieldCheck, Footprints } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div className="space-y-6">
      
      {/* Top Natural Language AI Search Bar */}
      <NaturalLanguageSearchBar />

      {/* Main Grid: Campus Map (Left 7 cols) & Route Controls (Right 5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: SVG Interactive Campus Map */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 className="font-bold text-sm text-slate-300 font-outfit uppercase tracking-wider flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-brand-400" /> Interactive Campus Map
            </h2>
            <span className="text-[11px] text-slate-400">Click any building pin to inspect details</span>
          </div>
          <CampusMap />
        </div>

        {/* Right Column: Route Pathfinder Panel */}
        <div className="lg:col-span-5 space-y-4">
          <RoutePanel />
        </div>

      </div>

      {/* Floating Live Navigation Step Guidance Card */}
      <StepByStepCard />

      {/* Floating AI Assistant Chatbot */}
      <FloatingAIAssistant />

    </div>
  );
};

export default HomePage;
