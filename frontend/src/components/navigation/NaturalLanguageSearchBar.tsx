import React, { useState, useEffect, useRef } from 'react';
import { Search, Mic, MicOff, Sparkles, ArrowRight, X, Compass, CheckCircle2 } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { parseNaturalQuery } from '../../services/api';
import { SpeechService } from '../../services/speechService';
import { Location } from '../../types/location';

const AI_PROMPT_PRESETS = [
  'Take me to Computer Science Dept',
  'Fastest wheelchair route to Administration',
  'Find nearest washroom',
  'Where is the main student cafeteria?',
  'Route to Central Library from Cafeteria',
];

const NaturalLanguageSearchBar: React.FC = () => {
  const { locations, computeRoute, setTravelMode, setSelectedLocation, setStartLocation, setDestinationLocation } = useNavigation();
  const [query, setQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [suggestions, setSuggestions] = useState<Location[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  // Filter fuzzy autocomplete suggestions
  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }

    const q = query.toLowerCase();
    const matches = locations.filter(
      (loc) =>
        loc.name.toLowerCase().includes(q) ||
        loc.shortCode.toLowerCase().includes(q) ||
        loc.category.toLowerCase().includes(q) ||
        loc.buildingCode.toLowerCase().includes(q)
    );
    setSuggestions(matches.slice(0, 6));
  }, [query, locations]);

  // Click outside listener for autocomplete dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Submit AI Natural Language Query
  const handleQuerySubmit = async (textToSubmit?: string) => {
    const searchQuery = textToSubmit || query;
    if (!searchQuery.trim()) return;

    setIsLoadingAI(true);
    setShowSuggestions(false);

    try {
      // Send natural language query to Gemini AI parsing backend
      const parsed = await parseNaturalQuery(searchQuery);

      if (parsed.travelMode) {
        setTravelMode(parsed.travelMode);
      }

      if (parsed.destination) {
        const destMatch = locations.find((l) => l.id === parsed.destination || l.name.toLowerCase().includes(parsed.destination!.toLowerCase()));
        if (destMatch) {
          setDestinationLocation(destMatch);
          const srcMatch = parsed.source ? locations.find((l) => l.id === parsed.source) : undefined;
          await computeRoute(srcMatch?.id, destMatch.id, parsed.travelMode);
        }
      } else {
        // Search matches fallback
        const matches = locations.filter((l) => l.name.toLowerCase().includes(searchQuery.toLowerCase()) || l.category.toLowerCase().includes(searchQuery.toLowerCase()));
        if (matches.length > 0) {
          setSelectedLocation(matches[0]);
          setDestinationLocation(matches[0]);
          await computeRoute(undefined, matches[0].id, parsed.travelMode);
        }
      }
    } catch (err) {
      console.error('Failed to parse query:', err);
    } finally {
      setIsLoadingAI(false);
    }
  };

  // Toggle Web Speech Voice Input
  const toggleVoiceInput = () => {
    if (isListening) {
      SpeechService.stopListening();
      setIsListening(false);
    } else {
      setIsListening(true);
      SpeechService.startListening(
        (transcript) => {
          setQuery(transcript);
          setIsListening(false);
          handleQuerySubmit(transcript);
        },
        (err) => {
          console.warn('Voice input error:', err);
          setIsListening(false);
        }
      );
    }
  };

  return (
    <div ref={containerRef} className="w-full relative z-30">
      
      {/* Search Input Bar */}
      <div className="relative flex items-center glass-panel rounded-2xl p-2 border border-slate-700/80 shadow-2xl shadow-brand-500/10">
        <div className="pl-3 pr-2 text-brand-400">
          <Sparkles className={`w-5 h-5 ${isLoadingAI ? 'animate-spin text-accent-cyan' : 'animate-pulse'}`} />
        </div>

        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
          onKeyDown={(e) => e.key === 'Enter' && handleQuerySubmit()}
          placeholder="Ask Gemini AI (e.g. 'Wheelchair route to library', 'Take me to CS Dept')..."
          className="w-full bg-transparent border-none text-slate-100 placeholder-slate-400 text-sm focus:outline-none focus:ring-0 py-2"
        />

        {query && (
          <button
            onClick={() => setQuery('')}
            className="p-1 rounded-lg text-slate-400 hover:text-white mr-1"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {/* Voice Input Button */}
        <button
          onClick={toggleVoiceInput}
          className={`p-2.5 rounded-xl border transition-all mr-2 flex items-center gap-1 text-xs font-semibold ${
            isListening
              ? 'bg-rose-600 text-white border-rose-500 animate-pulse'
              : 'bg-slate-800 text-slate-300 hover:text-white border-slate-700'
          }`}
          title="Voice Search via Web Speech API"
        >
          {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          <span className="hidden sm:inline">{isListening ? 'Listening...' : 'Voice'}</span>
        </button>

        {/* Submit Search Button */}
        <button
          onClick={() => handleQuerySubmit()}
          disabled={isLoadingAI}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-brand-600/30 flex items-center gap-2 transition-all disabled:opacity-50"
        >
          <span>Find Route</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* AI Quick Prompt Chips */}
      <div className="flex items-center gap-2 overflow-x-auto py-2 scrollbar-none">
        <span className="text-[11px] font-bold text-slate-400 whitespace-nowrap flex items-center gap-1">
          <Compass className="w-3 h-3 text-brand-400" /> Prompts:
        </span>
        {AI_PROMPT_PRESETS.map((preset, idx) => (
          <button
            key={idx}
            onClick={() => {
              setQuery(preset);
              handleQuerySubmit(preset);
            }}
            className="px-3 py-1 rounded-full bg-slate-900/60 hover:bg-brand-950/40 text-slate-300 hover:text-brand-300 border border-slate-800 hover:border-brand-500/40 text-xs font-medium whitespace-nowrap transition-all"
          >
            {preset}
          </button>
        ))}
      </div>

      {/* Autocomplete Dropdown List */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 glass-panel rounded-2xl p-2 border border-slate-700/80 shadow-2xl z-50">
          <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Matching Campus Buildings
          </div>
          {suggestions.map((loc) => (
            <button
              key={loc.id}
              onClick={() => {
                setQuery(loc.name);
                setSelectedLocation(loc);
                setDestinationLocation(loc);
                computeRoute(undefined, loc.id);
                setShowSuggestions(false);
              }}
              className="w-full text-left p-2.5 rounded-xl hover:bg-slate-800/60 flex items-center justify-between text-xs text-slate-200 transition-all"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-brand-500/20 border border-brand-500/30 flex items-center justify-center font-bold text-brand-300 font-outfit">
                  {loc.shortCode}
                </span>
                <div>
                  <div className="font-semibold text-white">{loc.name}</div>
                  <div className="text-[10px] text-slate-400">{loc.category} • {loc.buildingCode}</div>
                </div>
              </div>
              {loc.isAccessible && (
                <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Accessible
                </span>
              )}
            </button>
          ))}
        </div>
      )}

    </div>
  );
};

export default NaturalLanguageSearchBar;
