import React from 'react';
import { Eye, ShieldAlert, PhoneCall, Heart, Sparkles } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-slate-800/80 bg-slate-950/80 text-slate-400 py-8 px-4 sm:px-6 lg:px-8 mt-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Col 1: Brand */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white">
              <Eye className="w-5 h-5" />
            </div>
            <span className="font-extrabold text-lg text-white font-outfit">GuideEye</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            AI-powered university campus navigation platform featuring natural language query understanding, step-free wheelchair routing, and Web Speech voice guidance.
          </p>
          <div className="flex items-center gap-1.5 text-xs text-brand-300">
            <Sparkles className="w-3.5 h-3.5" /> Powered by Google Gemini AI
          </div>
        </div>

        {/* Col 2: Navigation Features */}
        <div>
          <h4 className="text-sm font-bold text-slate-200 mb-3 uppercase tracking-wider">Features</h4>
          <ul className="space-y-2 text-xs">
            <li><span className="hover:text-brand-300 cursor-pointer">A* & Dijkstra Pathfinder</span></li>
            <li><span className="hover:text-brand-300 cursor-pointer">Wheelchair Accessible Routes</span></li>
            <li><span className="hover:text-brand-300 cursor-pointer">Voice Navigation & Speech Input</span></li>
            <li><span className="hover:text-brand-300 cursor-pointer">High Contrast & Large Text Modes</span></li>
            <li><span className="hover:text-brand-300 cursor-pointer">Fuzzy Building Autocomplete</span></li>
          </ul>
        </div>

        {/* Col 3: Quick Facilities */}
        <div>
          <h4 className="text-sm font-bold text-slate-200 mb-3 uppercase tracking-wider">Facilities</h4>
          <ul className="space-y-2 text-xs">
            <li><span>Computer Science & EE Depts</span></li>
            <li><span>Central Knowledge Library</span></li>
            <li><span>Student Union & Food Courts</span></li>
            <li><span>24/7 Medical Health Center</span></li>
            <li><span>Campus Security & Parking Lots</span></li>
          </ul>
        </div>

        {/* Col 4: Emergency Contacts */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-rose-400 mb-3 uppercase tracking-wider flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4" /> Emergency Contacts
          </h4>
          <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-800/40 text-xs space-y-1.5">
            <div className="flex items-center justify-between text-rose-200 font-semibold">
              <span>Medical Clinic:</span>
              <a href="tel:+15559110000" className="flex items-center gap-1 text-white hover:underline">
                <PhoneCall className="w-3 h-3 text-rose-400" /> +1 (555) 911-0000
              </a>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>Security HQ:</span>
              <span className="font-mono text-slate-200">+1 (555) 019-9999</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>Police / SOS:</span>
              <span className="font-bold text-rose-400 font-mono">911</span>
            </div>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
        <p>© 2026 GuideEye Campus Systems. All rights reserved.</p>
        <p className="flex items-center gap-1 mt-2 sm:mt-0">
          Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for inclusive campus navigation
        </p>
      </div>
    </footer>
  );
};

export default Footer;
