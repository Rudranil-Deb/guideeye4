import React, { useState } from 'react';
import { Location } from '../../types/location';
import { Plus, Edit2, Trash2, CheckCircle2, AlertCircle, Building, MapPin, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface LocationManagerProps {
  locations: Location[];
  onRefresh: () => void;
}

const LocationManager: React.FC<LocationManagerProps> = ({ locations, onRefresh }) => {
  const { token } = useAuth();
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState<Partial<Location>>({
    name: '',
    shortCode: '',
    category: 'department',
    buildingCode: '',
    x: 500,
    y: 400,
    floorLevel: 1,
    isAccessible: true,
    hasElevator: false,
    hasRamp: true,
    description: '',
    operatingHours: '08:00 AM - 08:00 PM',
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/locations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setShowAddForm(false);
        setFormData({
          name: '',
          shortCode: '',
          category: 'department',
          buildingCode: '',
          x: 500,
          y: 400,
          floorLevel: 1,
          isAccessible: true,
          hasElevator: false,
          hasRamp: true,
          description: '',
          operatingHours: '08:00 AM - 08:00 PM',
        });
        onRefresh();
      }
    } catch (err) {
      console.error('Failed to create location:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this campus location?')) return;
    try {
      await fetch(`/api/admin/locations/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      onRefresh();
    } catch (err) {
      console.error('Failed to delete location:', err);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Action Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-lg text-white font-outfit">Campus Locations & Buildings</h3>
          <p className="text-xs text-slate-400">Manage 35+ university buildings, departments, and public amenities</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-lg shadow-brand-600/30 flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" /> Add Building
        </button>
      </div>

      {/* Add Building Form Modal */}
      {showAddForm && (
        <form onSubmit={handleCreate} className="glass-panel p-5 rounded-2xl border border-brand-500/40 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h4 className="font-bold text-sm text-white">Add New Campus Location</h4>
            <button type="button" onClick={() => setShowAddForm(false)} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-400 mb-1 font-semibold">Building Name</label>
              <input
                type="text"
                required
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Nanotechnology Wing"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1 font-semibold">Short Code</label>
              <input
                type="text"
                required
                value={formData.shortCode || ''}
                onChange={(e) => setFormData({ ...formData, shortCode: e.target.value })}
                placeholder="e.g. NANO"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1 font-semibold">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
              >
                <option value="department">Department</option>
                <option value="library">Library</option>
                <option value="canteen">Cafeteria</option>
                <option value="washroom">Restroom</option>
                <option value="atm">ATM</option>
                <option value="parking">Parking</option>
                <option value="medical">Medical</option>
                <option value="security">Security</option>
                <option value="hostel">Hostel</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-400 mb-1 font-semibold">Building Code</label>
              <input
                type="text"
                value={formData.buildingCode || ''}
                onChange={(e) => setFormData({ ...formData, buildingCode: e.target.value })}
                placeholder="e.g. Bldg-200"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1 font-semibold">Map X Coordinate (0 - 1000)</label>
              <input
                type="number"
                value={formData.x || 500}
                onChange={(e) => setFormData({ ...formData, x: Number(e.target.value) })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1 font-semibold">Map Y Coordinate (0 - 800)</label>
              <input
                type="number"
                value={formData.y || 400}
                onChange={(e) => setFormData({ ...formData, y: Number(e.target.value) })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-400 mb-1 font-semibold text-xs">Description</label>
            <textarea
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white h-20"
            />
          </div>

          <div className="flex items-center gap-4 text-xs">
            <label className="flex items-center gap-2 text-slate-300">
              <input
                type="checkbox"
                checked={formData.isAccessible}
                onChange={(e) => setFormData({ ...formData, isAccessible: e.target.checked })}
              />
              <span>Wheelchair Accessible</span>
            </label>

            <label className="flex items-center gap-2 text-slate-300">
              <input
                type="checkbox"
                checked={formData.hasElevator}
                onChange={(e) => setFormData({ ...formData, hasElevator: e.target.checked })}
              />
              <span>Has Elevator</span>
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold"
            >
              Save Building
            </button>
          </div>
        </form>
      )}

      {/* Buildings Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-800 glass-panel">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-900/80 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-800">
            <tr>
              <th className="p-3.5">Code</th>
              <th className="p-3.5">Building Name</th>
              <th className="p-3.5">Category</th>
              <th className="p-3.5">Coords (X,Y)</th>
              <th className="p-3.5">Accessibility</th>
              <th className="p-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {locations.map((loc) => (
              <tr key={loc.id} className="hover:bg-slate-900/40 transition-colors">
                <td className="p-3.5 font-bold font-outfit text-brand-300">{loc.shortCode}</td>
                <td className="p-3.5 font-semibold text-white">{loc.name}</td>
                <td className="p-3.5 text-slate-400">{loc.category}</td>
                <td className="p-3.5 font-mono text-[11px]">({loc.x}, {loc.y})</td>
                <td className="p-3.5">
                  {loc.isAccessible ? (
                    <span className="text-emerald-400 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Accessible
                    </span>
                  ) : (
                    <span className="text-rose-400 font-semibold flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> Stairs Only
                    </span>
                  )}
                </td>
                <td className="p-3.5 text-right space-x-2">
                  <button
                    onClick={() => handleDelete(loc.id)}
                    className="p-1.5 rounded-lg bg-rose-950/40 text-rose-400 hover:text-white border border-rose-800/40"
                    title="Delete Location"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default LocationManager;
