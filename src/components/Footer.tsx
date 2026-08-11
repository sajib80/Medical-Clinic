import React from 'react';
import { Activity, Phone, Mail, MapPin, Clock, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  setCurrentView: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentView }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Emergency Hotline */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-600 flex items-center justify-center text-white shadow-md shadow-sky-600/20">
                <Activity className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-white">
                CAREPULSE<span className="text-sky-400 font-bold">HEALTH</span>
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Providing patient-centered healthcare excellence through advanced diagnostic technology, compassionate medical care, and seamless digital health scheduling.
            </p>

            <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider">
                <Phone className="w-4 h-4 animate-pulse" />
                <span>24/7 Emergency Medical Response</span>
              </div>
              <p className="text-lg font-extrabold text-white">+1 (800) 555-CARE (2273)</p>
              <p className="text-[11px] text-slate-400">Immediate ambulance dispatch & trauma response hotline</p>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Quick Navigation</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button onClick={() => setCurrentView('home')} className="hover:text-sky-400 transition-colors">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('doctors')} className="hover:text-sky-400 transition-colors">
                  Find a Doctor
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('services')} className="hover:text-sky-400 transition-colors">
                  Medical Services
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('health-library')} className="hover:text-sky-400 transition-colors">
                  Health & Drug Resource Library
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('contact')} className="hover:text-sky-400 transition-colors">
                  Clinic Location & Map
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Specialties */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Clinical Specialties</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>Cardiology & Vascular Care</li>
              <li>Pediatric & Adolescent Health</li>
              <li>Dermatology & Skin Surgery</li>
              <li>General & Family Medicine</li>
              <li>Aesthetic Dentistry & Orthodontics</li>
              <li>Laboratory & Diagnostic Scans</li>
            </ul>
          </div>

          {/* Col 4: Contact & Working Hours */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Clinic Hours</h4>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>742 Evergreen Terrace, Suite 100, Springfield, OR 97477</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <p>Mon - Fri: 8:00 AM - 9:00 PM</p>
                  <p>Sat - Sun: 9:00 AM - 6:00 PM</p>
                  <p className="text-emerald-400 font-semibold mt-0.5">ER: Open 24 Hours</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <span>contact@carepulse-health.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CarePulse Medical Clinic Platform. All Rights Reserved.</p>
          <div className="flex items-center gap-6 text-[11px]">
            <span className="flex items-center gap-1.5 text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-400" /> HIPAA Compliant Digital Care
            </span>
            <span className="flex items-center gap-1 text-slate-400">
              Crafted with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> for Global Health
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
