import React, { useState, useEffect } from 'react';
import { Doctor, MedicalService } from '../types/index.js';
import { useBooking } from '../context/BookingContext.js';
import {
  Calendar,
  Sparkles,
  Stethoscope,
  Users,
  ShieldCheck,
  Star,
  ChevronRight,
  Clock,
  Award,
  Activity,
  HeartPulse,
  Brain,
  Baby,
  Smile,
  PhoneCall,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';

interface HomeViewProps {
  setCurrentView: (view: string) => void;
  onSelectDoctor: (doc: Doctor) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ setCurrentView, onSelectDoctor }) => {
  const { openBooking, setSymptomModalOpen } = useBooking();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [services, setServices] = useState<MedicalService[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [docRes, srvRes] = await Promise.all([
          fetch('/api/doctors'),
          fetch('/api/services')
        ]);
        if (docRes.ok && srvRes.ok) {
          const docData = await docRes.json();
          const srvData = await srvRes.json();
          setDoctors(docData.doctors || []);
          setServices(srvData.services || []);
        }
      } catch (err) {
        console.error('Home data load error:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const specialties = [
    { name: 'Cardiology', icon: HeartPulse, count: '6 Specialists', desc: 'Heart health, ECG, and vascular care', color: 'text-rose-600 bg-rose-50' },
    { name: 'Pediatrics', icon: Baby, count: '4 Specialists', desc: 'Child health, immunization & growth', color: 'text-sky-600 bg-sky-50' },
    { name: 'General Medicine', icon: Stethoscope, count: '8 Specialists', desc: 'Internal medicine & wellness checkups', color: 'text-emerald-600 bg-emerald-50' },
    { name: 'Dermatology', icon: Sparkles, count: '5 Specialists', desc: 'Skin health, acne, and mole evaluations', color: 'text-amber-600 bg-amber-50' },
    { name: 'Dentistry', icon: Smile, count: '4 Specialists', desc: 'Teeth cleaning, whitening, root canals', color: 'text-cyan-600 bg-cyan-50' },
    { name: 'Neurology', icon: Brain, count: '3 Specialists', desc: 'Nerve care, headaches & brain health', color: 'text-indigo-600 bg-indigo-50' }
  ];

  return (
    <div className="space-y-12 pb-16 pt-8">
      
      {/* Main Grid Hero & Quick Booking */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Hero Banner + Stats */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
              <div className="relative z-10 max-w-md space-y-4">
                <span className="bg-sky-100 text-sky-700 text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full">
                  Elite Medical Excellence
                </span>

                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-slate-900">
                  Advanced Diagnostics, <br />
                  <span className="text-sky-600">Compassionate Care.</span>
                </h1>

                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  Connecting you with world-class specialists and state-of-the-art facilities for a healthier tomorrow.
                </p>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={() => openBooking()}
                    className="bg-slate-900 text-white px-6 py-3 rounded-full text-xs font-semibold hover:bg-slate-800 transition-all shadow-md flex items-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Appointment</span>
                  </button>

                  <button
                    onClick={() => setSymptomModalOpen(true)}
                    className="bg-sky-50 text-sky-700 border border-sky-200/80 px-5 py-3 rounded-full text-xs font-semibold hover:bg-sky-100 transition-all flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-sky-600" />
                    <span>Symptom Helper</span>
                  </button>
                </div>

                {/* Metric Counters */}
                <div className="flex gap-6 sm:gap-8 pt-4 border-t border-slate-100">
                  <div>
                    <div className="text-2xl font-bold text-slate-900">45k+</div>
                    <div className="text-[10px] uppercase text-slate-400 font-semibold tracking-wider">Recovered Patients</div>
                  </div>
                  <div className="border-l border-slate-200 pl-6 sm:pl-8">
                    <div className="text-2xl font-bold text-slate-900">120+</div>
                    <div className="text-[10px] uppercase text-slate-400 font-semibold tracking-wider">Top Specialists</div>
                  </div>
                  <div className="border-l border-slate-200 pl-6 sm:pl-8">
                    <div className="text-2xl font-bold text-slate-900">12</div>
                    <div className="text-[10px] uppercase text-slate-400 font-semibold tracking-wider">Global Locations</div>
                  </div>
                </div>
              </div>

              {/* Decorative Visual */}
              <div className="w-56 h-56 bg-sky-50 rounded-full flex items-center justify-center relative mt-6 md:mt-0 shrink-0">
                <div className="absolute inset-4 border-2 border-dashed border-sky-200 rounded-full animate-spin-slow"></div>
                <div className="w-40 h-40 bg-sky-200 rounded-full opacity-40 blur-2xl"></div>
                <div className="z-20 text-sky-600 text-6xl font-bold">✚</div>
              </div>
            </div>

            {/* Specialties Preview Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {specialties.slice(0, 3).map((spec, i) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={i}
                    onClick={() => setCurrentView('doctors')}
                    className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between group hover:border-sky-300 transition-all cursor-pointer"
                  >
                    <div>
                      <div className={`w-10 h-10 ${spec.color} rounded-xl flex items-center justify-center text-xl mb-4`}>
                        <Icon className="w-5 h-5 stroke-[2]" />
                      </div>
                      <h3 className="font-bold text-slate-900 text-base mb-1">{spec.name}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed mb-4">{spec.desc}</p>
                    </div>
                    <div className="text-sky-600 text-xs font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                      <span>Explore Specialists</span>
                      <span>➔</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Quick Reservation Card + AI Helper Box */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Dark Quick Appointment Card */}
            <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-xl flex-1 relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-600/20 rounded-full -mr-16 -mt-16 blur-3xl pointer-events-none"></div>

              <div>
                <h2 className="text-lg font-bold mb-5 flex items-center gap-2">
                  <span className="w-2 h-2 bg-sky-400 rounded-full animate-ping"></span>
                  Quick Consultation Booking
                </h2>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="text-[10px] uppercase text-slate-400 font-bold mb-1.5 block">Select Senior Doctor</label>
                    <select
                      onChange={(e) => {
                        const doc = doctors.find(d => d.id === e.target.value);
                        if (doc) onSelectDoctor(doc);
                      }}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    >
                      {doctors.map(d => (
                        <option key={d.id} value={d.id}>
                          {d.name} ({d.specialty})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase text-slate-400 font-bold mb-1.5 block">Preferred Available Date</label>
                    <div className="grid grid-cols-4 gap-2 text-center">
                      {['Today', 'Tomorrow', 'Wed', 'Thu'].map((d, idx) => (
                        <div
                          key={d}
                          onClick={() => openBooking()}
                          className={`p-2 rounded-lg cursor-pointer transition-colors ${
                            idx === 0 ? 'bg-sky-600 text-white font-bold' : 'bg-slate-800 border border-slate-700 opacity-70 hover:opacity-100'
                          }`}
                        >
                          <div className="text-[10px] uppercase opacity-70">{d}</div>
                          <div className="font-bold text-xs">{12 + idx}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => openBooking()}
                className="w-full bg-sky-500 hover:bg-sky-400 text-white font-bold py-3 rounded-xl transition-colors mt-6 text-xs shadow-md shadow-sky-500/20"
              >
                Confirm Instant Reservation
              </button>
            </div>

            {/* AI Assistant Callout Box */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 h-56 flex flex-col justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-sky-100 text-sky-700 rounded-full flex items-center justify-center text-lg">
                  🤖
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Symptom Helper</h4>
                  <p className="text-[10px] text-slate-400">AI-Powered Guidance Assistant</p>
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-3 text-xs text-slate-600 border border-slate-100 flex flex-col justify-end gap-2">
                <div className="bg-white p-2.5 rounded-xl rounded-bl-none shadow-2xs text-[11px] leading-relaxed">
                  Hello! Describe your symptoms and I can guide you to the right specialist.
                </div>
                <div className="flex gap-2 text-[10px] text-sky-600 font-semibold mt-1">
                  <span
                    onClick={() => setSymptomModalOpen(true)}
                    className="px-2.5 py-1 bg-white border border-sky-100 rounded-full cursor-pointer hover:bg-sky-50"
                  >
                    Persistent Fever
                  </span>
                  <span
                    onClick={() => setSymptomModalOpen(true)}
                    className="px-2.5 py-1 bg-white border border-sky-100 rounded-full cursor-pointer hover:bg-sky-50"
                  >
                    Muscle Pain
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Senior Faculty Directory Section */}
      <section className="bg-white border-y border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between">
            <div>
              <span className="bg-sky-100 text-sky-700 text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full">
                Medical Faculty
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
                Senior Outpatient Specialists
              </h2>
            </div>
            <button
              onClick={() => setCurrentView('doctors')}
              className="mt-3 sm:mt-0 text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center gap-1 group"
            >
              <span>Browse All Doctors ({doctors.length})</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {doctors.slice(0, 4).map(doc => (
              <div
                key={doc.id}
                className="bg-slate-50/60 rounded-3xl border border-slate-200/80 overflow-hidden shadow-2xs hover:shadow-md hover:border-sky-300 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-slate-200">
                    <img
                      src={doc.avatar}
                      alt={doc.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-amber-600 shadow-xs flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{doc.rating}</span>
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 bg-sky-100 text-sky-800 rounded-full">
                      {doc.specialty}
                    </span>
                    <h3 className="font-bold text-slate-900 text-base leading-snug group-hover:text-sky-600 transition-colors">
                      {doc.name}
                    </h3>
                    <p className="text-xs text-slate-500">{doc.qualification}</p>

                    <div className="pt-2 flex items-center justify-between text-xs text-slate-600 border-t border-slate-200/60">
                      <span>{doc.experienceYears} Yrs Practice</span>
                      <span className="font-bold text-sky-700">${doc.consultationFee} Fee</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={() => {
                      onSelectDoctor(doc);
                      openBooking(doc);
                    }}
                    className="w-full py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2 shadow-xs"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Visit</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Callout Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <span className="bg-sky-100 text-sky-700 text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full">
            Clinical Programs
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Comprehensive Medical Treatments
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.slice(0, 3).map(srv => (
            <div
              key={srv.id}
              className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:border-sky-300 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-sky-700 px-3 py-1 bg-sky-50 rounded-full border border-sky-100">
                    {srv.category}
                  </span>
                  <span className="text-xl font-extrabold text-slate-900">${srv.price}</span>
                </div>
                <h3 className="font-bold text-slate-900 text-base">{srv.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{srv.description}</p>

                <div className="space-y-1.5 pt-2">
                  {srv.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => openBooking(null, srv)}
                className="mt-6 w-full py-2.5 rounded-full border border-sky-600 text-sky-700 hover:bg-sky-50 font-semibold text-xs transition-colors flex items-center justify-center gap-1"
              >
                <span>Schedule Service</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
