import React, { useState, useEffect } from 'react';
import { Doctor } from '../types/index.js';
import { useBooking } from '../context/BookingContext.js';
import { Search, Filter, Star, Calendar, MapPin, Award, CheckCircle, ChevronRight, ShieldCheck } from 'lucide-react';

interface DoctorsViewProps {
  onSelectDoctor: (doc: Doctor) => void;
}

export const DoctorsView: React.FC<DoctorsViewProps> = ({ onSelectDoctor }) => {
  const { openBooking } = useBooking();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [minRating, setMinRating] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  const specialties = ['All', 'Cardiology', 'General Medicine', 'Pediatrics', 'Dermatology', 'Dentistry'];

  useEffect(() => {
    async function loadDoctors() {
      try {
        const res = await fetch(`/api/doctors?specialty=${selectedSpecialty}&search=${searchTerm}`);
        if (res.ok) {
          const data = await res.json();
          setDoctors(data.doctors || []);
        }
      } catch (err) {
        console.error('Failed to load doctors:', err);
      } finally {
        setLoading(false);
      }
    }
    loadDoctors();
  }, [selectedSpecialty, searchTerm]);

  const filteredDoctors = doctors.filter(doc => doc.rating >= minRating);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-sky-950 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-2">
          <span className="text-[10px] font-bold text-sky-300 uppercase tracking-widest px-3 py-1 bg-sky-500/20 rounded-full border border-sky-400/30">
            Medical Faculty Directory
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Find Your Specialist Doctor
          </h1>
          <p className="text-xs text-slate-300 leading-relaxed">
            Choose from our team of board-certified senior consultants across various clinical departments. Filter by specialty, experience, and fee structure.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Box */}
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search doctor name, specialty, or condition..."
              className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500"
            />
          </div>

          {/* Specialty Dropdown */}
          <div className="md:col-span-3">
            <select
              value={selectedSpecialty}
              onChange={e => setSelectedSpecialty(e.target.value)}
              className="w-full px-3 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
            >
              {specialties.map(spec => (
                <option key={spec} value={spec}>
                  {spec === 'All' ? 'All Specialties' : spec}
                </option>
              ))}
            </select>
          </div>

          {/* Rating Dropdown */}
          <div className="md:col-span-3">
            <select
              value={minRating}
              onChange={e => setMinRating(Number(e.target.value))}
              className="w-full px-3 py-2.5 text-xs rounded-xl border border-slate-200 bg-white font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
            >
              <option value={0}>All Ratings</option>
              <option value={4.8}>4.8 Stars & Above</option>
              <option value={4.5}>4.5 Stars & Above</option>
            </select>
          </div>
        </div>

        {/* Quick Specialty Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-2 border-t border-slate-100 text-xs">
          <span className="font-semibold text-slate-500 shrink-0">Quick Filter:</span>
          {specialties.map(spec => (
            <button
              key={spec}
              onClick={() => setSelectedSpecialty(spec)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedSpecialty === spec
                  ? 'bg-sky-600 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {spec}
            </button>
          ))}
        </div>
      </div>

      {/* Doctor Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-80 bg-slate-100 animate-pulse rounded-3xl" />
          ))}
        </div>
      ) : filteredDoctors.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-sm">
          <Filter className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">No Specialists Match Your Criteria</h3>
          <p className="text-xs text-slate-500 mt-1">Try resetting search filters or selecting another clinical department.</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedSpecialty('All');
              setMinRating(0);
            }}
            className="mt-4 px-4 py-2 bg-sky-600 text-white text-xs font-semibold rounded-full"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map(doc => (
            <div
              key={doc.id}
              className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-lg hover:border-sky-300 transition-all flex flex-col justify-between group"
            >
              <div className="p-6 space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="relative w-20 h-20 rounded-2xl overflow-hidden shrink-0 bg-slate-100 border border-slate-100">
                    <img src={doc.avatar} alt={doc.name} className="w-full h-full object-cover object-top" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 bg-sky-50 text-sky-700 rounded-full">
                      {doc.specialty}
                    </span>
                    <h3
                      onClick={() => onSelectDoctor(doc)}
                      className="font-bold text-slate-900 text-base leading-snug hover:text-sky-600 cursor-pointer transition-colors"
                    >
                      {doc.name}
                    </h3>
                    <p className="text-xs text-slate-500">{doc.qualification}</p>
                    <div className="flex items-center gap-1.5 text-xs text-amber-600 font-bold pt-0.5">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{doc.rating}</span>
                      <span className="text-slate-400 font-normal">({doc.reviewCount} Reviews)</span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{doc.about}</p>

                <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Experience:</span>
                    <span className="font-semibold text-slate-800">{doc.experienceYears} Years Clinical</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Location:</span>
                    <span className="font-semibold text-slate-800 truncate max-w-[180px]">{doc.location}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Consultation Fee:</span>
                    <span className="font-extrabold text-sky-700">${doc.consultationFee}</span>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 grid grid-cols-2 gap-2">
                <button
                  onClick={() => onSelectDoctor(doc)}
                  className="py-2.5 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-colors"
                >
                  View Profile
                </button>
                <button
                  onClick={() => openBooking(doc)}
                  className="py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-2xs transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Visit</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
