import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Eye, ShieldAlert, Sun, Moon, Accessibility, User, LogOut, Menu, X, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { useAuth } from '../../context/AuthContext';
import AccessibilityToolbar from '../accessibility/AccessibilityToolbar';

interface NavbarProps {
  onOpenEmergency: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenEmergency }) => {
  const { theme, toggleTheme } = useTheme();
  const { settings, toggleHighContrast } = useAccessibility();
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const [showAccMenu, setShowAccMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-indigo-500 to-accent-cyan flex items-center justify-center shadow-lg shadow-brand-500/25 group-hover:scale-105 transition-transform duration-200">
            <Eye className="w-6 h-6 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-brand-300 bg-clip-text text-transparent font-outfit">
                GuideEye
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30 flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5" /> GEMINI AI
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium hidden sm:block">Campus AI Navigation & Accessibility</p>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1 rounded-xl border border-slate-800/80">
          <Link
            to="/"
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 flex items-center gap-2 ${
              location.pathname === '/'
                ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Compass className="w-4 h-4" /> Navigation Map
          </Link>
          <Link
            to="/explore"
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 flex items-center gap-2 ${
              location.pathname === '/explore'
                ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Campus Directory
          </Link>
          <Link
            to="/emergency"
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 flex items-center gap-2 ${
              location.pathname === '/emergency'
                ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                : 'text-rose-400 hover:text-rose-300 hover:bg-rose-950/30'
            }`}
          >
            Emergency SOS
          </Link>
          {isAuthenticated && (
            <Link
              to="/admin"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 flex items-center gap-2 ${
                location.pathname === '/admin'
                  ? 'bg-accent-violet text-white shadow-md shadow-violet-600/30'
                  : 'text-violet-300 hover:text-white hover:bg-violet-950/30'
              }`}
            >
              Admin Dashboard
            </Link>
          )}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Quick SOS Red Alert Button */}
          <button
            onClick={onOpenEmergency}
            className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-rose-600 to-red-500 hover:from-rose-500 hover:to-red-400 text-white text-xs font-bold shadow-lg shadow-rose-600/30 flex items-center gap-1.5 animate-pulse transition-all"
            title="Immediate Campus SOS Emergency Assistance"
          >
            <ShieldAlert className="w-4 h-4" />
            <span className="hidden sm:inline">SOS Emergency</span>
          </button>

          {/* Accessibility Drawer Toggle */}
          <div className="relative">
            <button
              onClick={() => setShowAccMenu(!showAccMenu)}
              className={`p-2 rounded-lg border transition-all ${
                settings.highContrast || settings.largeText || settings.wheelchairMode
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                  : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:text-white'
              }`}
              title="Accessibility & Contrast Settings"
            >
              <Accessibility className="w-5 h-5" />
            </button>
            {showAccMenu && (
              <div className="absolute right-0 mt-2 z-50">
                <AccessibilityToolbar onClose={() => setShowAccMenu(false)} />
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-white transition-all"
            title="Toggle Light/Dark Theme"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
          </button>

          {/* User Auth Link */}
          {isAuthenticated ? (
            <div className="hidden md:flex items-center gap-2 pl-2 border-l border-slate-800">
              <span className="text-xs text-slate-300 font-medium">{user?.name}</span>
              <button
                onClick={logout}
                className="p-2 rounded-lg bg-slate-800/80 text-slate-400 hover:text-rose-400 border border-slate-700 transition-all"
                title="Log Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-all"
            >
              <User className="w-3.5 h-3.5" /> Admin Login
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-300"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-slate-800 p-4 space-y-2">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-4 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-brand-600/30"
          >
            Navigation Map
          </Link>
          <Link
            to="/explore"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-4 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-brand-600/30"
          >
            Campus Directory
          </Link>
          <Link
            to="/emergency"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-4 py-2.5 rounded-lg text-sm font-medium text-rose-300 hover:bg-rose-950/40"
          >
            Emergency Contacts & Exits
          </Link>
          {isAuthenticated ? (
            <>
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-lg text-sm font-medium text-violet-300 hover:bg-violet-950/40"
              >
                Admin Dashboard
              </Link>
              <button
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium text-rose-400 hover:bg-rose-950/40"
              >
                Log Out ({user?.name})
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-sm font-medium text-brand-300 hover:bg-brand-950/40"
            >
              Admin Login
            </Link>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
