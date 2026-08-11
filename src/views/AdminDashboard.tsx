import React, { useState, useEffect } from 'react';
import { Appointment, Doctor } from '../types/index.js';
import {
  Users,
  Calendar,
  DollarSign,
  Activity,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Plus,
  Search,
  Filter
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAdminData() {
      try {
        const [aptRes, docRes] = await Promise.all([
          fetch('/api/appointments'),
          fetch('/api/doctors')
        ]);
        if (aptRes.ok && docRes.ok) {
          const aptData = await aptRes.json();
          const docData = await docRes.json();
          setAppointments(aptData.appointments || []);
          setDoctors(docData.doctors || []);
        }
      } catch (err) {
        console.error('Admin data fetch error:', err);
      } finally {
        setLoading(false);
      }
    }
    loadAdminData();
  }, []);

  const totalRevenue = appointments.reduce((acc, curr) => acc + (curr.consultationFee || 120), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-sky-950 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-sky-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-2">
          <span className="bg-sky-500/20 text-sky-300 text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full border border-sky-400/30">
            CarePulse Administrative Control
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Clinic Overview & Operations
          </h1>
          <p className="text-xs text-slate-300 leading-relaxed">
            Monitor real-time patient reservations, faculty performance metrics, and clinical revenue.
          </p>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Appointments</p>
            <p className="text-2xl font-extrabold text-slate-900">{appointments.length}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Active Faculty</p>
            <p className="text-2xl font-extrabold text-slate-900">{doctors.length}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Estimated Revenue</p>
            <p className="text-2xl font-extrabold text-slate-900">${totalRevenue}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">System Status</p>
            <p className="text-2xl font-extrabold text-emerald-600 text-sm">Online (100%)</p>
          </div>
        </div>
      </div>

      {/* Appointments List */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-base">Recent Patient Reservations</h3>
          <span className="text-xs text-slate-500 font-medium">Showing {appointments.length} Records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase font-bold tracking-wider">
              <tr>
                <th className="p-3">Ref ID</th>
                <th className="p-3">Patient</th>
                <th className="p-3">Doctor</th>
                <th className="p-3">Date & Time</th>
                <th className="p-3">Fee</th>
                <th className="p-3">Payment</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {appointments.map(apt => (
                <tr key={apt.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="p-3 font-bold text-slate-900">#{apt.id}</td>
                  <td className="p-3 font-semibold text-slate-800">{apt.patientName}</td>
                  <td className="p-3 text-sky-700 font-medium">{apt.doctorName}</td>
                  <td className="p-3">{apt.date} @ {apt.timeSlot}</td>
                  <td className="p-3 font-bold text-slate-900">${apt.consultationFee}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      apt.paymentStatus === 'paid' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {apt.paymentStatus}
                    </span>
                  </td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-sky-50 text-sky-700">
                      {apt.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
