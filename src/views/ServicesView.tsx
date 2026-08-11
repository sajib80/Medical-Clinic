import React, { useState, useEffect } from 'react';
import { MedicalService } from '../types/index.js';
import { useBooking } from '../context/BookingContext.js';
import { Stethoscope, Clock, CheckCircle2, AlertCircle, Calendar, ArrowRight } from 'lucide-react';

export const ServicesView: React.FC = () => {
  const { openBooking } = useBooking();
  const [services, setServices] = useState<MedicalService[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadServices() {
      try {
        const res = await fetch('/api/services');
        if (res.ok) {
          const data = await res.json();
          setServices(data.services || []);
        }
      } catch (err) {
        console.error('Failed to load services:', err);
      } finally {
        setLoading(false);
      }
    }
    loadServices();
  }, []);

  const categories = ['All', 'General Medicine', 'Pediatrics', 'Dermatology', 'Dentistry', 'Laboratory', 'Radiology'];

  const filteredServices = selectedCategory === 'All'
    ? services
    : services.filter(s => s.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-sky-950 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-2">
          <span className="text-[10px] font-bold text-sky-300 uppercase tracking-widest px-3 py-1 bg-sky-500/20 rounded-full border border-sky-400/30">
            Clinical Services Directory
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Medical Treatments & Diagnostic Tests
          </h1>
          <p className="text-xs text-slate-300 leading-relaxed">
            Discover our comprehensive suite of diagnostic screenings, outpatient procedures, immunizations, and specialized clinical programs.
          </p>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-sky-600 text-white shadow-2xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Service Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-64 bg-slate-100 animate-pulse rounded-3xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map(srv => (
            <div
              key={srv.id}
              className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm hover:shadow-lg hover:border-sky-300 transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 bg-sky-50 text-sky-700 rounded-full">
                    {srv.category}
                  </span>
                  <div className="text-right">
                    <span className="text-2xl font-extrabold text-slate-900">${srv.price}</span>
                    <span className="text-[10px] text-slate-400 block">Est. {srv.durationMinutes} mins</span>
                  </div>
                </div>

                <h3 className="font-bold text-slate-900 text-lg leading-snug">{srv.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{srv.description}</p>

                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  <p className="text-[11px] font-bold text-slate-800">Key Inclusions:</p>
                  {srv.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {srv.preparationNotice && (
                  <div className="bg-amber-50 p-3 rounded-2xl border border-amber-200/80 flex items-start gap-2 text-[11px] text-amber-900">
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span><strong>Prep Notice:</strong> {srv.preparationNotice}</span>
                  </div>
                )}
              </div>

              <button
                onClick={() => openBooking(null, srv)}
                className="mt-6 w-full py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-2xs transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>Book This Service</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
