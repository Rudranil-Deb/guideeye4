import React from 'react';
import { useNavigation } from '../../context/NavigationContext';
import { Footprints, Accessibility, Bike, Car, Navigation, Clock, MapPin, CheckCircle2, AlertTriangle, Play, X, SlidersHorizontal } from 'lucide-react';
import { TravelMode } from '../../types/navigation';

const RoutePanel: React.FC = () => {
  const {
    locations,
    startLocation,
    setStartLocation,
    destinationLocation,
    setDestinationLocation,
    travelMode,
    setTravelMode,
    routeResult,
    isLoadingRoute,
    routeError,
    algorithm,
    setAlgorithm,
    computeRoute,
    clearRoute,
    startLiveNavigation,
    isLiveNavigating,
  } = useNavigation();

  const handleModeChange = (mode: TravelMode) => {
    setTravelMode(mode);
    if (startLocation && destinationLocation) {
      computeRoute(startLocation.id, destinationLocation.id, mode);
    }
  };

  return (
    <div className="w-full glass-panel rounded-3xl p-5 border border-slate-800 shadow-2xl space-y-5">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-lg text-white font-outfit flex items-center gap-2">
          <Navigation className="w-5 h-5 text-brand-400" /> Navigation Route
        </h2>
        {routeResult && (
          <button
            onClick={clearRoute}
            className="text-xs font-semibold text-slate-400 hover:text-rose-400 flex items-center gap-1 transition-all"
          >
            <X className="w-4 h-4" /> Clear Route
          </button>
        )}
      </div>

      {/* Travel Mode Toggle Icons */}
      <div className="grid grid-cols-4 gap-2 bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800">
        <button
          onClick={() => handleModeChange('walking')}
          className={`py-2 px-3 rounded-xl text-xs font-bold flex flex-col items-center gap-1 transition-all ${
            travelMode === 'walking'
              ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Footprints className="w-4 h-4" /> Walk
        </button>

        <button
          onClick={() => handleModeChange('wheelchair')}
          className={`py-2 px-3 rounded-xl text-xs font-bold flex flex-col items-center gap-1 transition-all ${
            travelMode === 'wheelchair'
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Accessibility className="w-4 h-4" /> Wheelchair
        </button>

        <button
          onClick={() => handleModeChange('cycling')}
          className={`py-2 px-3 rounded-xl text-xs font-bold flex flex-col items-center gap-1 transition-all ${
            travelMode === 'cycling'
              ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Bike className="w-4 h-4" /> Cycle
        </button>

        <button
          onClick={() => handleModeChange('driving')}
          className={`py-2 px-3 rounded-xl text-xs font-bold flex flex-col items-center gap-1 transition-all ${
            travelMode === 'driving'
              ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Car className="w-4 h-4" /> Drive
        </button>
      </div>

      {/* Start & Destination Selectors */}
      <div className="space-y-3">
        {/* Start Point */}
        <div>
          <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Start Location (A)
          </label>
          <select
            value={startLocation?.id || ''}
            onChange={(e) => {
              const loc = locations.find((l) => l.id === e.target.value);
              setStartLocation(loc || null);
              if (loc && destinationLocation) computeRoute(loc.id, destinationLocation.id);
            }}
            className="w-full bg-slate-900/80 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-500"
          >
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name} ({loc.shortCode})
              </option>
            ))}
          </select>
        </div>

        {/* Destination Point */}
        <div>
          <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Destination Building (B)
          </label>
          <select
            value={destinationLocation?.id || ''}
            onChange={(e) => {
              const loc = locations.find((l) => l.id === e.target.value);
              setDestinationLocation(loc || null);
              if (startLocation && loc) computeRoute(startLocation.id, loc.id);
            }}
            className="w-full bg-slate-900/80 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-500"
          >
            <option value="">-- Select Destination --</option>
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name} ({loc.shortCode})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Algorithm Option Toggle */}
      <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-900/40 p-2 rounded-xl border border-slate-800">
        <span className="flex items-center gap-1 font-medium">
          <SlidersHorizontal className="w-3.5 h-3.5 text-brand-400" /> Path Algorithm:
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setAlgorithm('A*')}
            className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
              algorithm === 'A*' ? 'bg-brand-600 text-white' : 'hover:text-white'
            }`}
          >
            A* Shortest Path
          </button>
          <button
            onClick={() => setAlgorithm('Dijkstra')}
            className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
              algorithm === 'Dijkstra' ? 'bg-indigo-600 text-white' : 'hover:text-white'
            }`}
          >
            Dijkstra
          </button>
        </div>
      </div>

      {/* Error display */}
      {routeError && (
        <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-800 text-rose-300 text-xs flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{routeError}</span>
        </div>
      )}

      {/* Computed Route Summary Metrics */}
      {routeResult && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-2xl bg-brand-950/30 border border-brand-800/40 text-center">
              <div className="text-[10px] text-slate-400 uppercase font-bold">Total Distance</div>
              <div className="text-xl font-extrabold text-white font-outfit mt-0.5">
                {routeResult.totalDistanceMeters} m
              </div>
              <div className="text-[10px] text-brand-300 font-medium">({Math.round(routeResult.totalDistanceMeters * 3.28084)} ft)</div>
            </div>

            <div className="p-3 rounded-2xl bg-indigo-950/30 border border-indigo-800/40 text-center">
              <div className="text-[10px] text-slate-400 uppercase font-bold">Est. Travel Time</div>
              <div className="text-xl font-extrabold text-white font-outfit mt-0.5 flex items-center justify-center gap-1">
                <Clock className="w-4 h-4 text-brand-400" /> {routeResult.estimatedTimeMinutes} min
              </div>
              <div className="text-[10px] text-indigo-300 font-medium">{travelMode} mode</div>
            </div>
          </div>

          {/* Accessibility Status Banner */}
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
            <span className="text-slate-300 font-medium flex items-center gap-1.5">
              <Accessibility className="w-4 h-4 text-emerald-400" /> Wheelchair Route:
            </span>
            {routeResult.isWheelchairAccessible ? (
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> 100% Step-Free
              </span>
            ) : (
              <span className="text-amber-400 font-bold flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> Includes Stairs/Slope
              </span>
            )}
          </div>

          {/* Live Navigation Trigger Button */}
          {!isLiveNavigating ? (
            <button
              onClick={startLiveNavigation}
              className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all"
            >
              <Play className="w-4 h-4 fill-white" /> Start Live Navigation
            </button>
          ) : (
            <div className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-center text-xs font-bold text-emerald-300 animate-pulse">
              Live Navigation Session Active
            </div>
          )}

          {/* Turn-by-turn Step List */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Step-by-Step Directions</h4>
            <div className="max-h-56 overflow-y-auto space-y-1.5 pr-1">
              {routeResult.steps.map((step) => (
                <div
                  key={step.stepNumber}
                  className="p-2.5 rounded-xl bg-slate-900/40 border border-slate-800 text-xs flex items-start gap-2.5 text-slate-300"
                >
                  <span className="w-5 h-5 rounded-full bg-brand-600/30 border border-brand-500/40 text-brand-300 font-bold flex items-center justify-center shrink-0 text-[10px]">
                    {step.stepNumber}
                  </span>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-100">{step.instruction}</p>
                    {step.distanceMeters > 0 && (
                      <span className="text-[10px] text-slate-400">{step.distanceMeters} meters</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};

export default RoutePanel;
