import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home } from 'lucide-react';

const NotFoundPage: React.FC = () => {
  return (
    <div className="max-w-md mx-auto py-16 text-center space-y-4">
      <div className="w-16 h-16 rounded-2xl bg-brand-600/30 border border-brand-500/40 text-brand-300 flex items-center justify-center mx-auto">
        <Compass className="w-8 h-8 animate-spin" />
      </div>
      <h1 className="font-extrabold text-3xl text-white font-outfit">404 - Page Not Found</h1>
      <p className="text-xs text-slate-400">The requested campus route does not exist.</p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 text-white font-bold text-xs shadow-lg shadow-brand-600/30"
      >
        <Home className="w-4 h-4" /> Return to Campus Navigation
      </Link>
    </div>
  );
};

export default NotFoundPage;
