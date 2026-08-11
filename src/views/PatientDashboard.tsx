import React, { useState, useEffect } from 'react';
import { safePrint } from '../lib/printUtils.js';
import { useAuth } from '../context/AuthContext.js';
import { useBooking } from '../context/BookingContext.js';
import { Appointment, Prescription, MedicalReport } from '../types/index.js';
import {
  Calendar,
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  Pill,
  Download,
  User,
  Activity,
  CreditCard,
  Plus,
  Printer
} from 'lucide-react';

export const PatientDashboard: React.FC = () => {
  const { user } = useAuth();
  const { openBooking } = useBooking();
  const [activeTab, setActiveTab] = useState<'appointments' | 'prescriptions' | 'reports' | 'profile'>('appointments');

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [reports, setReports] = useState<MedicalReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPatientData() {
      if (!user) return;
      try {
        const [aptRes, rxRes, repRes] = await Promise.all([
          fetch(`/api/appointments?patientId=${user.id}`),
          fetch(`/api/prescriptions?patientId=${user.id}`),
          fetch(`/api/reports?patientId=${user.id}`)
        ]);

        if (aptRes.ok && rxRes.ok && repRes.ok) {
          const aptData = await aptRes.json();
          const rxData = await rxRes.json();
          const repData = await repRes.json();
          setAppointments(aptData.appointments || []);
          setPrescriptions(rxData.prescriptions || []);
          setReports(repData.reports || []);
        }
      } catch (err) {
        console.error('Patient dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    }
    loadPatientData();
  }, [user]);

  const handleDownloadPrescription = (rx: Prescription) => {
    const content = `=======================================================
               CAREPULSE MEDICAL CLINIC
              ELECTRONIC PRESCRIPTION (Rx)
=======================================================
Prescription Ref ID : #${rx.id}
Date Issued        : ${rx.date}
Patient Name       : ${user?.name || 'Valued Patient'}
Prescribing Doctor : ${rx.doctorName}
Clinical Diagnosis : ${rx.diagnosis}

-------------------------------------------------------
PRESCRIBED MEDICATIONS
-------------------------------------------------------
${rx.medications
  .map(
    (med, idx) =>
      `${idx + 1}. ${med.name} (${med.dosage})
   Dosage / Frequency: ${med.frequency}
   Instructions: ${med.instructions}`
  )
  .join('\n\n')}

-------------------------------------------------------
GENERAL ADVICE & CLINICAL NOTES
-------------------------------------------------------
${rx.generalAdvice}

=======================================================
CarePulse Medical Platform • Official Digital Record
This document is generated for patient records.
For clinical support, visit CarePulse Clinic.
=======================================================`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Prescription_Rx${rx.id}_${rx.date}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Patient Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-sky-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-4">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
              alt={user?.name}
              className="w-16 h-16 rounded-2xl object-cover ring-2 ring-sky-400/40"
            />
            <div>
              <span className="text-[10px] font-bold text-sky-300 uppercase tracking-widest px-2.5 py-0.5 bg-sky-500/20 rounded-full">
                CarePulse Patient Portal
              </span>
              <h1 className="text-2xl font-extrabold">{user?.name}</h1>
              <p className="text-xs text-slate-300">
                Blood Group: {user?.bloodGroup || 'A+'} • DOB: {user?.dateOfBirth || '1990-05-14'}
              </p>
            </div>
          </div>

          <button
            onClick={() => openBooking()}
            className="px-5 py-3 rounded-full bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-md flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Book New Appointment</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-4 text-xs font-bold overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab('appointments')}
          className={`pb-3 flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'appointments'
              ? 'border-sky-600 text-sky-700 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Appointments ({appointments.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('prescriptions')}
          className={`pb-3 flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'prescriptions'
              ? 'border-sky-600 text-sky-700 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Pill className="w-4 h-4" />
          <span>Prescriptions & Refills ({prescriptions.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('reports')}
          className={`pb-3 flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'reports'
              ? 'border-sky-600 text-sky-700 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Lab & Imaging Reports ({reports.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`pb-3 flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap ${
            activeTab === 'profile'
              ? 'border-sky-600 text-sky-700 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Medical Profile</span>
        </button>
      </div>

      {/* TAB 1: APPOINTMENTS */}
      {activeTab === 'appointments' && (
        <div className="space-y-4">
          {appointments.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-3xl border border-slate-100 shadow-sm">
              <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="text-xs font-semibold text-slate-600">No appointments scheduled.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {appointments.map(apt => (
                <div key={apt.id} className="bg-white p-5 rounded-3xl border border-slate-100 space-y-3 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 bg-sky-50 text-sky-700 rounded-full">
                      Ref #{apt.id}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full capitalize ${
                        apt.status === 'confirmed'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {apt.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <img
                      src={apt.doctorAvatar || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300'}
                      alt={apt.doctorName}
                      className="w-12 h-12 rounded-xl object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{apt.doctorName}</h4>
                      <p className="text-xs text-sky-700 font-medium">{apt.doctorSpecialty}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <div>
                      <span className="text-[10px] text-slate-400 block">Date</span>
                      <span className="font-bold text-slate-800">{apt.date}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Time Slot</span>
                      <span className="font-bold text-slate-800">{apt.timeSlot}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-slate-500">Payment Status:</span>
                    <span className="font-bold text-slate-800 capitalize">{apt.paymentStatus.replace('_', ' ')} (${apt.consultationFee})</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: PRESCRIPTIONS */}
      {activeTab === 'prescriptions' && (
        <div className="space-y-4">
          {prescriptions.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-3xl border border-slate-100 shadow-sm">
              <Pill className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="text-xs font-semibold text-slate-600">No prescriptions found on your record.</p>
            </div>
          ) : (
            prescriptions.map(rx => (
              <div key={rx.id} className="bg-white p-6 rounded-3xl border border-slate-100 space-y-4 shadow-sm">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-100 pb-3 gap-3">
                  <div>
                    <span className="text-[10px] font-extrabold text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-sky-100">
                      Rx Prescription #{rx.id}
                    </span>
                    <h3 className="font-bold text-slate-900 text-base mt-1">{rx.diagnosis}</h3>
                    <p className="text-xs text-slate-500">Prescribed by {rx.doctorName} on {rx.date}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleDownloadPrescription(rx)}
                      className="px-3.5 py-1.5 rounded-full bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-2xs transition-colors"
                      title="Download prescription medication details file"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download File</span>
                    </button>
                    <button
                      onClick={() => safePrint()}
                      className="px-3.5 py-1.5 rounded-full border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 transition-colors"
                      title="Print or Save as PDF"
                    >
                      <Printer className="w-3.5 h-3.5 text-slate-500" />
                      <span>Print / PDF</span>
                    </button>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-800 mb-2 flex items-center gap-1.5">
                    <Pill className="w-3.5 h-3.5 text-sky-600" />
                    <span>Prescribed Medications:</span>
                  </h4>
                  <div className="space-y-2">
                    {rx.medications.map((med, i) => (
                      <div key={i} className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-xs space-y-1">
                        <div className="flex justify-between font-bold text-slate-900">
                          <span>{med.name} ({med.dosage})</span>
                          <span className="text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md text-[10px]">{med.frequency}</span>
                        </div>
                        <p className="text-slate-600">{med.instructions}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-sky-50/60 p-3 rounded-2xl border border-sky-100 text-xs text-sky-900">
                  <strong>General Advice:</strong> {rx.generalAdvice}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 3: REPORTS */}
      {activeTab === 'reports' && (
        <div className="space-y-4">
          {reports.map(rep => (
            <div key={rep.id} className="bg-white p-5 rounded-3xl border border-slate-100 space-y-2 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-bold text-sky-700 uppercase">{rep.type}</span>
                  <h3 className="font-bold text-slate-900 text-sm">{rep.title}</h3>
                  <p className="text-xs text-slate-400">Issued on {rep.date}</p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {rep.status}
                </span>
              </div>
              <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                {rep.summary}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: PROFILE */}
      {activeTab === 'profile' && (
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4 max-w-2xl">
          <h3 className="text-base font-bold text-slate-900">Patient Personal Record</h3>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-slate-400 block">Name</span>
              <span className="font-bold text-slate-900">{user?.name}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Email</span>
              <span className="font-bold text-slate-900">{user?.email}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Phone</span>
              <span className="font-bold text-slate-900">{user?.phone}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Address</span>
              <span className="font-bold text-slate-900">{user?.address}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
