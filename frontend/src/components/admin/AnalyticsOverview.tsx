import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Compass, Footprints, Accessibility, Bike, Car, Search } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { fetchAdminAnalytics } from '../../services/api';

const AnalyticsOverview: React.FC = () => {
  const { token } = useAuth();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      fetchAdminAnalytics(token)
        .then((res) => {
          setData(res);
          setLoading(false);
        })
        .catch((err) => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [token]);

  if (loading) {
    return <div className="p-8 text-center text-xs text-slate-400">Loading navigation analytics...</div>;
  }

  if (!data) {
    return <div className="p-8 text-center text-xs text-rose-400">Failed to load analytics metrics.</div>;
  }

  return (
    <div className="space-y-6">
      
      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="glass-panel p-4 rounded-2xl border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-400">Total Locations</div>
          <div className="text-2xl font-extrabold text-white font-outfit mt-1">{data.totalLocations}</div>
          <div className="text-[10px] text-brand-300 font-medium">35+ campus facilities</div>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-400">Graph Nodes</div>
          <div className="text-2xl font-extrabold text-white font-outfit mt-1">{data.totalNodes}</div>
          <div className="text-[10px] text-indigo-300 font-medium">{data.totalEdges} connected edges</div>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-400">Routes Calculated</div>
          <div className="text-2xl font-extrabold text-emerald-400 font-outfit mt-1">{data.totalSearches}</div>
          <div className="text-[10px] text-emerald-300 font-medium">AI & A* Queries</div>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-400">Wheelchair Usage</div>
          <div className="text-2xl font-extrabold text-cyan-400 font-outfit mt-1">
            {data.modeBreakdown?.wheelchair || 0}
          </div>
          <div className="text-[10px] text-cyan-300 font-medium">Step-free routes</div>
        </div>
      </div>

      {/* Popular Destinations List */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
        <h4 className="font-bold text-sm text-white font-outfit flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-brand-400" /> Popular Campus Destinations
        </h4>

        <div className="space-y-2">
          {data.popularDestinations?.length > 0 ? (
            data.popularDestinations.map((item: any, idx: number) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
                <span className="font-semibold text-slate-200">{item.name}</span>
                <span className="px-2.5 py-1 rounded-full bg-brand-500/20 text-brand-300 font-bold border border-brand-500/30">
                  {item.count} routes requested
                </span>
              </div>
            ))
          ) : (
            <p className="text-xs text-slate-400">No destination route metrics logged yet.</p>
          )}
        </div>
      </div>

    </div>
  );
};

export default AnalyticsOverview;
