import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { Search, MapPin, CheckCircle2, AlertCircle, Clock, Navigation, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CATEGORY_FILTERS = [
  { id: 'all', label: 'All Places' },
  { id: 'department', label: 'Departments' },
  { id: 'library', label: 'Library' },
  { id: 'canteen', label: 'Cafeterias' },
  { id: 'washroom', label: 'Restrooms' },
  { id: 'atm', label: 'ATMs' },
  { id: 'parking', label: 'Parking' },
  { id: 'medical', label: 'Medical' },
  { id: 'security', label: 'Security' },
  { id: 'hostel', label: 'Hostels' },
];

const ExplorePage: React.FC = () => {
  const { locations, setDestinationLocation, computeRoute, startLocation } = useNavigation();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const filtered = locations.filter((loc) => {
    const matchesCat = selectedCategory === 'all' || loc.category === selectedCategory;
    const matchesQuery =
      !searchQuery.trim() ||
      loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.shortCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const handleNavigate = (loc: any) => {
    setDestinationLocation(loc);
    computeRoute(startLocation?.id, loc.id);
    navigate('/');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <div>
          <h1 className="font-extrabold text-2xl text-white font-outfit">Campus Facilities & Directory</h1>
          <p className="text-xs text-slate-300">Browse 35+ departments, libraries, study halls, ATMs, cafeterias, and restrooms</p>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by building name, code, or facility type..."
            className="w-full bg-slate-900/80 border border-slate-700/80 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-brand-500"
          />
        </div>

        {/* Category Badges */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORY_FILTERS.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Facility Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((loc) => (
          <div
            key={loc.id}
            className="glass-card rounded-2xl p-5 border border-slate-800 flex flex-col justify-between space-y-4 hover:border-brand-500/40"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-lg bg-brand-500/20 text-brand-300 border border-brand-500/30 text-[10px] font-bold uppercase tracking-wider font-outfit">
                  {loc.shortCode} • {loc.category}
                </span>
                {loc.isAccessible ? (
                  <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Wheelchair
                  </span>
                ) : (
                  <span className="text-[10px] text-rose-400 font-semibold flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> Stairs
                  </span>
                )}
              </div>

              <h3 className="font-bold text-base text-white font-outfit">{loc.name}</h3>
              <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">{loc.description}</p>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
              <span className="text-[11px] text-slate-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-brand-400" /> {loc.operatingHours}
              </span>

              <button
                onClick={() => handleNavigate(loc)}
                className="px-3 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold flex items-center gap-1 shadow-md transition-all"
              >
                <Navigation className="w-3.5 h-3.5 fill-white" /> Route Here
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default ExplorePage;
