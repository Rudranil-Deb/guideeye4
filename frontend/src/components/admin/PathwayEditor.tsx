import React, { useState } from 'react';
import { Layers, Plus, CheckCircle2, AlertTriangle, Route } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const PathwayEditor: React.FC = () => {
  const { token } = useAuth();
  const [sourceNodeId, setSourceNodeId] = useState('');
  const [targetNodeId, setTargetNodeId] = useState('');
  const [distance, setDistance] = useState(100);
  const [surfaceType, setSurfaceType] = useState('paved');
  const [isWheelchairAccessible, setIsWheelchairAccessible] = useState(true);
  const [statusMessage, setStatusMessage] = useState('');

  const handleAddEdge = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourceNodeId || !targetNodeId) return;

    try {
      const res = await fetch('/api/admin/edges', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          sourceNodeId,
          targetNodeId,
          distance,
          surfaceType,
          isWheelchairAccessible,
        }),
      });

      if (res.ok) {
        setStatusMessage('Pathway edge successfully connected!');
        setTimeout(() => setStatusMessage(''), 3000);
      }
    } catch (err) {
      console.error('Error adding edge:', err);
    }
  };

  return (
    <div className="space-y-6">
      
      <div>
        <h3 className="font-bold text-lg text-white font-outfit flex items-center gap-2">
          <Layers className="w-5 h-5 text-indigo-400" /> Pathway & Graph Network Editor
        </h3>
        <p className="text-xs text-slate-400">Connect campus graph nodes to enable A* shortest path navigation</p>
      </div>

      <form onSubmit={handleAddEdge} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4 max-w-2xl">
        <h4 className="font-bold text-sm text-white border-b border-slate-800 pb-2">Connect New Pathway Edge</h4>

        {statusMessage && (
          <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{statusMessage}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block text-slate-400 mb-1 font-semibold">Source Node ID</label>
            <input
              type="text"
              required
              value={sourceNodeId}
              onChange={(e) => setSourceNodeId(e.target.value)}
              placeholder="e.g. node_cs_entrance"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
            />
          </div>

          <div>
            <label className="block text-slate-400 mb-1 font-semibold">Target Node ID</label>
            <input
              type="text"
              required
              value={targetNodeId}
              onChange={(e) => setTargetNodeId(e.target.value)}
              placeholder="e.g. node_lib_entrance"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
            />
          </div>

          <div>
            <label className="block text-slate-400 mb-1 font-semibold">Distance (Meters)</label>
            <input
              type="number"
              value={distance}
              onChange={(e) => setDistance(Number(e.target.value))}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
            />
          </div>

          <div>
            <label className="block text-slate-400 mb-1 font-semibold">Surface Type</label>
            <select
              value={surfaceType}
              onChange={(e) => setSurfaceType(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
            >
              <option value="paved">Paved Walkway</option>
              <option value="asphalt">Asphalt Road</option>
              <option value="ramp">Step-Free Ramp</option>
              <option value="stairs">Staircase</option>
              <option value="indoor_hall">Indoor Hallway</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-300">
          <input
            type="checkbox"
            id="wheelchairEdge"
            checked={isWheelchairAccessible}
            onChange={(e) => setIsWheelchairAccessible(e.target.checked)}
          />
          <label htmlFor="wheelchairEdge">Wheelchair Step-Free Accessible</label>
        </div>

        <button
          type="submit"
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-2"
        >
          <Route className="w-4 h-4" /> Add Pathway Connection
        </button>
      </form>

    </div>
  );
};

export default PathwayEditor;
