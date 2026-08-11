import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.js';
import { useBooking } from '../context/BookingContext.js';
import { useTheme } from '../context/ThemeContext.js';
import {
  Activity,
  Calendar,
  Sparkles,
  User as UserIcon,
  PhoneCall,
  Menu,
  X,
  ShieldCheck,
  Stethoscope,
  LogOut,
  ChevronDown,
  Sun,
  Moon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setCurrentView }) => {
  const { user, logout, quickDemoLogin } = useAuth();
  const { openBooking, setSymptomModalOpen } = useBooking();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'doctors', label: 'Doctors' },
    { id: 'services', label: 'Services' },
    { id: 'health-library', label: 'Health Library' },
    { id: 'contact', label: 'Contact & Map' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
      {/* Top Urgent Care Alert Bar */}
      <div className="bg-slate-900 dark:bg-slate-950 text-slate-300 text-xs py-2 px-6 font-medium border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-sky-500/20 text-sky-400 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-widest uppercase border border-sky-500/30">
              <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-pulse"></span>
              24/7 Emergency Hotline
            </span>
            <span>+1 (800) 555-CARE</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[11px] text-slate-400">
            <span>Critical Care & OPD Open 24 Hours</span>
            <span>•</span>
            <span>HIPAA Compliant Record Portal</span>
          </div>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => setCurrentView('home')}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-9 h-9 bg-sky-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-sky-600/20 group-hover:scale-105 transition-transform">
            <Activity className="w-5 h-5 stroke-[2.5]" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            CAREPULSE<span className="text-sky-600">HEALTH</span>
          </span>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-500 dark:text-slate-400">
          {navLinks.map(link => {
            const isActive = currentView === link.id;
            return (
              <button
                key={link.id}
                onClick={() => setCurrentView(link.id)}
                className={`py-5 transition-colors relative font-semibold text-xs tracking-wide uppercase ${
                  isActive
                    ? 'text-sky-600 dark:text-sky-400 font-bold border-b-2 border-sky-600 dark:border-sky-400'
                    : 'hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </div>

        {/* Action CTAs */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Theme Switcher Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all shadow-2xs flex items-center justify-center cursor-pointer"
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
            aria-label="Toggle Global Theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400 animate-spin-slow" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600" />
            )}
          </button>

          {/* AI Symptom Helper Trigger */}
          <button
            onClick={() => setSymptomModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-sky-50 dark:bg-sky-950/60 border border-sky-100 dark:border-sky-800/80 text-sky-700 dark:text-sky-300 text-xs font-bold hover:bg-sky-100 dark:hover:bg-sky-900/80 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
            <span>Symptom Helper</span>
          </button>

          {/* Book Appointment CTA */}
          <button
            onClick={() => openBooking()}
            className="bg-slate-900 dark:bg-sky-600 text-white px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-slate-800 dark:hover:bg-sky-500 transition-all shadow-md shadow-slate-200 dark:shadow-none flex items-center gap-2"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book Appointment</span>
          </button>

          {/* Role / User Account Menu */}
          <div className="relative">
            <button
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-full border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 bg-white dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 shadow-2xs"
            >
              <img
                src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
                alt={user?.name || 'User'}
                className="w-7 h-7 rounded-full object-cover ring-2 ring-sky-500/30"
              />
              <div className="text-left hidden xl:block">
                <div className="font-semibold text-slate-900 dark:text-white leading-none truncate max-w-[100px]">
                  {user?.name?.split(' ')[0] || 'Patient'}
                </div>
                <div className="text-[10px] text-sky-600 dark:text-sky-400 font-bold uppercase">
                  {user?.role || 'patient'} Mode
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {userDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-2 z-50 text-xs"
                >
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl mb-2">
                    <p className="font-bold text-slate-900 dark:text-white">{user?.name}</p>
                    <p className="text-slate-500 dark:text-slate-400 text-[11px] truncate">{user?.email}</p>
                  </div>

                  <div className="space-y-1">
                    {user?.role === 'admin' ? (
                      <button
                        onClick={() => {
                          setCurrentView('admin-dashboard');
                          setUserDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-sky-950/60 hover:text-sky-700 font-medium"
                      >
                        <ShieldCheck className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                        <span>Admin Operations</span>
                      </button>
                    ) : user?.role === 'doctor' ? (
                      <button
                        onClick={() => {
                          setCurrentView('doctor-portal');
                          setUserDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-sky-950/60 hover:text-sky-700 font-medium"
                      >
                        <Stethoscope className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                        <span>Doctor Schedule</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setCurrentView('patient-dashboard');
                          setUserDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-sky-950/60 hover:text-sky-700 font-medium"
                      >
                        <UserIcon className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                        <span>Patient Portal</span>
                      </button>
                    )}
                  </div>

                  <hr className="my-2 border-slate-100 dark:border-slate-800" />

                  <div className="px-2 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Switch Demo Account
                  </div>
                  <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
                    <button
                      onClick={() => {
                        quickDemoLogin('patient');
                        setUserDropdownOpen(false);
                      }}
                      className={`py-1 text-[10px] font-bold rounded ${user?.role === 'patient' ? 'bg-white dark:bg-slate-900 shadow-2xs text-sky-600 dark:text-sky-400' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'}`}
                    >
                      Patient
                    </button>
                    <button
                      onClick={() => {
                        quickDemoLogin('doctor');
                        setUserDropdownOpen(false);
                      }}
                      className={`py-1 text-[10px] font-bold rounded ${user?.role === 'doctor' ? 'bg-white dark:bg-slate-900 shadow-2xs text-sky-600 dark:text-sky-400' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'}`}
                    >
                      Doctor
                    </button>
                    <button
                      onClick={() => {
                        quickDemoLogin('admin');
                        setUserDropdownOpen(false);
                      }}
                      className={`py-1 text-[10px] font-bold rounded ${user?.role === 'admin' ? 'bg-white dark:bg-slate-900 shadow-2xs text-sky-600 dark:text-sky-400' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'}`}
                    >
                      Admin
                    </button>
                  </div>

                  <hr className="my-2 border-slate-100 dark:border-slate-800" />

                  <button
                    onClick={() => {
                      logout();
                      setUserDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 font-medium"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-2 pb-6 space-y-3"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map(link => (
                <button
                  key={link.id}
                  onClick={() => {
                    setCurrentView(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-4 py-2.5 text-left text-xs font-bold uppercase tracking-wider rounded-xl ${
                    currentView === link.id ? 'bg-sky-50 dark:bg-sky-950 text-sky-600 dark:text-sky-400' : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {link.label}
                </button>
              ))}

              {user?.role === 'admin' ? (
                <button
                  onClick={() => {
                    setCurrentView('admin-dashboard');
                    setMobileMenuOpen(false);
                  }}
                  className="px-4 py-2.5 text-left text-xs font-bold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950 rounded-xl"
                >
                  Admin Operations
                </button>
              ) : (
                <button
                  onClick={() => {
                    setCurrentView('patient-dashboard');
                    setMobileMenuOpen(false);
                  }}
                  className="px-4 py-2.5 text-left text-xs font-bold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950 rounded-xl"
                >
                  Patient Portal
                </button>
              )}
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
              {/* Mobile Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs"
              >
                <span className="flex items-center gap-2">
                  {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
                  <span>{theme === 'dark' ? 'Dark Theme Active' : 'Light Theme Active'}</span>
                </span>
                <span className="text-[10px] uppercase font-black text-sky-600 dark:text-sky-400 bg-white dark:bg-slate-900 px-2 py-1 rounded-md">
                  Toggle Mode
                </span>
              </button>

              <button
                onClick={() => {
                  setSymptomModalOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-300 font-bold text-xs"
              >
                <Sparkles className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>AI Symptom Assistant</span>
              </button>

              <button
                onClick={() => {
                  openBooking();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-slate-900 dark:bg-sky-600 text-white font-bold text-xs"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment Now</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

