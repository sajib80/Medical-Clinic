import React, { useState, useEffect } from 'react';
import { safePrint } from '../lib/printUtils.js';
import { useBooking } from '../context/BookingContext.js';
import { useAuth } from '../context/AuthContext.js';
import { Doctor, MedicalService, Appointment } from '../types/index.js';
import {
  Calendar,
  Clock,
  User,
  CreditCard,
  CheckCircle2,
  X,
  Stethoscope,
  ShieldCheck,
  Building,
  Printer,
  ChevronRight,
  ArrowLeft,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const BookingView: React.FC = () => {
  const {
    isBookingOpen,
    closeBooking,
    selectedDoctor,
    selectedService,
    selectedDate,
    selectedTimeSlot,
    symptomsReason,
    paymentMethod,
    setSelectedDoctor,
    setSelectedService,
    setSelectedDate,
    setSelectedTimeSlot,
    setSymptomsReason,
    setPaymentMethod,
    resetBooking
  } = useBooking();

  const { user } = useAuth();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1); // 1: Doctor/Service, 2: Date/Slot, 3: Patient Info, 4: Confirmation Pass
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [services, setServices] = useState<MedicalService[]>([]);
  const [patientName, setPatientName] = useState(user?.name || '');
  const [patientEmail, setPatientEmail] = useState(user?.email || '');
  const [patientPhone, setPatientPhone] = useState(user?.phone || '+1 (555) 234-5678');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedApt, setConfirmedApt] = useState<Appointment | null>(null);

  useEffect(() => {
    async function loadOptions() {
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
          if (!selectedDoctor && docData.doctors?.length > 0) {
            setSelectedDoctor(docData.doctors[0]);
          }
        }
      } catch (err) {
        console.error('Booking load error:', err);
      }
    }
    if (isBookingOpen) {
      loadOptions();
      setPatientName(user?.name || 'Alex Mercer');
      setPatientEmail(user?.email || 'patient@carepulse.com');
      setPatientPhone(user?.phone || '+1 (555) 234-5678');
    }
  }, [isBookingOpen, user]);

  if (!isBookingOpen) return null;

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM',
    '01:30 PM', '02:30 PM', '04:00 PM', '05:00 PM'
  ];

  const totalFee = selectedDoctor?.consultationFee || selectedService?.price || 120;

  const handleCompleteBooking = async () => {
    setSubmitting(true);
    try {
      let paymentStatusStr: 'paid' | 'pay_at_clinic' = 'pay_at_clinic';
      if (paymentMethod === 'stripe') {
        const payRes = await fetch('/api/payments/create-checkout-session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount: totalFee,
            serviceTitle: selectedService?.title || 'Doctor Consultation',
            doctorName: selectedDoctor?.name || 'CarePulse Specialist'
          })
        });
        if (payRes.ok) {
          paymentStatusStr = 'paid';
        }
      }

      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientId: user?.id || 'u-patient-1',
          patientName,
          patientEmail,
          patientPhone,
          doctorId: selectedDoctor?.id || 'doc-1',
          doctorName: selectedDoctor?.name || 'CarePulse Specialist',
          doctorSpecialty: selectedDoctor?.specialty || 'General Medicine',
          doctorAvatar: selectedDoctor?.avatar,
          serviceId: selectedService?.id,
          serviceTitle: selectedService?.title,
          date: selectedDate,
          timeSlot: selectedTimeSlot,
          paymentStatus: paymentStatusStr,
          consultationFee: totalFee,
          symptomsReason: symptomsReason || 'Routine consultation'
        })
      });

      if (res.ok) {
        const data = await res.json();
        setConfirmedApt(data.appointment);
        setStep(4);
      }
    } catch (err) {
      console.error('Booking submission failed:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-6"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-sky-950 text-white p-6 relative">
            <button
              onClick={() => {
                closeBooking();
                resetBooking();
                setStep(1);
              }}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center text-sky-300">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight">Schedule Medical Appointment</h3>
                <p className="text-xs text-sky-200">CarePulse Digital Outpatient Reservation</p>
              </div>
            </div>

            {/* Stepper Progress */}
            {step < 4 && (
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold">
                <span className={step >= 1 ? 'text-sky-300 font-bold' : 'text-slate-400'}>1. Select Doctor</span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
                <span className={step >= 2 ? 'text-sky-300 font-bold' : 'text-slate-400'}>2. Date & Time</span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
                <span className={step >= 3 ? 'text-sky-300 font-bold' : 'text-slate-400'}>3. Patient Details</span>
              </div>
            )}
          </div>

          {/* Wizard Body */}
          <div className="p-6 max-h-[75vh] overflow-y-auto">
            {/* STEP 1: Select Specialist / Service */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-2">Select Medical Doctor</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-60 overflow-y-auto p-1">
                    {doctors.map(doc => (
                      <div
                        key={doc.id}
                        onClick={() => setSelectedDoctor(doc)}
                        className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center gap-3 ${
                          selectedDoctor?.id === doc.id
                            ? 'border-sky-600 bg-sky-50/60 ring-2 ring-sky-500/20'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <img src={doc.avatar} alt={doc.name} className="w-12 h-12 rounded-xl object-cover" />
                        <div>
                          <p className="text-xs font-bold text-slate-900">{doc.name}</p>
                          <p className="text-[10px] text-sky-700 font-semibold">{doc.specialty}</p>
                          <p className="text-[10px] text-slate-500">${doc.consultationFee} Fee</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-2">Or Select Package Service (Optional)</label>
                  <select
                    value={selectedService?.id || ''}
                    onChange={e => {
                      const srv = services.find(s => s.id === e.target.value);
                      setSelectedService(srv || null);
                    }}
                    className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500/30"
                  >
                    <option value="">None (Doctor Outpatient Consultation Only)</option>
                    {services.map(srv => (
                      <option key={srv.id} value={srv.id}>
                        {srv.title} (${srv.price}) - {srv.category}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={() => setStep(2)}
                  disabled={!selectedDoctor}
                  className="w-full py-3 rounded-full bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-2xs"
                >
                  <span>Next: Choose Date & Time</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* STEP 2: Select Date & Time Slot */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-2">Select Appointment Date</label>
                    <input
                      type="date"
                      value={selectedDate}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={e => setSelectedDate(e.target.value)}
                      className="w-full rounded-2xl border border-slate-200 p-3 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500/30"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-2">Select Available Slot</label>
                    <div className="grid grid-cols-2 gap-2">
                      {timeSlots.map(slot => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTimeSlot(slot)}
                          className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                            selectedTimeSlot === slot
                              ? 'bg-sky-600 text-white border-sky-600 shadow-2xs'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-2">Symptoms or Consultation Reason</label>
                  <textarea
                    rows={3}
                    value={symptomsReason}
                    onChange={e => setSymptomsReason(e.target.value)}
                    placeholder="E.g., Follow up on blood pressure medication, or annual routine health checkup..."
                    className="w-full rounded-2xl border border-slate-200 p-3 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500/30 resize-none"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="w-1/3 py-3 rounded-full border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="w-2/3 py-3 rounded-full bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-2xs"
                  >
                    <span>Next: Patient Info & Payment</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Patient Info & Payment Choice */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">Full Name</label>
                    <input
                      type="text"
                      value={patientName}
                      onChange={e => setPatientName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">Email Address</label>
                    <input
                      type="email"
                      value={patientEmail}
                      onChange={e => setPatientEmail(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={patientPhone}
                      onChange={e => setPatientPhone(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800"
                    />
                  </div>
                </div>

                {/* Payment Option */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-2">Payment Method</label>
                  <div className="grid grid-cols-2 gap-3">
                    <div
                      onClick={() => setPaymentMethod('stripe')}
                      className={`p-4 rounded-2xl border cursor-pointer flex items-center gap-3 ${
                        paymentMethod === 'stripe'
                          ? 'border-sky-600 bg-sky-50/60 ring-2 ring-sky-500/20'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <CreditCard className="w-5 h-5 text-sky-600 shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-slate-900">Stripe Card Payment</p>
                        <p className="text-[10px] text-slate-500">Instant Digital Confirmation</p>
                      </div>
                    </div>

                    <div
                      onClick={() => setPaymentMethod('pay_at_clinic')}
                      className={`p-4 rounded-2xl border cursor-pointer flex items-center gap-3 ${
                        paymentMethod === 'pay_at_clinic'
                          ? 'border-sky-600 bg-sky-50/60 ring-2 ring-sky-500/20'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <Building className="w-5 h-5 text-sky-600 shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-slate-900">Pay at Reception Desk</p>
                        <p className="text-[10px] text-slate-500">Cash / Insurance Card</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Total Summary Box */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Selected Doctor:</span>
                    <span className="font-bold text-slate-900">{selectedDoctor?.name}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Date & Time:</span>
                    <span className="font-bold text-slate-900">{selectedDate} @ {selectedTimeSlot}</span>
                  </div>
                  <div className="flex justify-between text-slate-900 font-extrabold text-sm pt-2 border-t border-slate-200">
                    <span>Total Payable Amount:</span>
                    <span className="text-sky-700">${totalFee}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(2)}
                    className="w-1/3 py-3 rounded-full border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleCompleteBooking}
                    disabled={submitting}
                    className="w-2/3 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-md"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Processing Booking...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Confirm & Book Appointment</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Digital Confirmation Ticket Pass */}
            {step === 4 && confirmedApt && (
              <div className="space-y-6 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700">Booking Confirmed</span>
                  <h3 className="text-2xl font-extrabold text-slate-900">Appointment Ticket Pass</h3>
                  <p className="text-xs text-slate-500 mt-1">Ticket Reference #{confirmedApt.id}</p>
                </div>

                {/* Digital Ticket Card */}
                <div className="bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white p-6 rounded-3xl shadow-xl text-left space-y-4 max-w-md mx-auto relative overflow-hidden border border-sky-500/30">
                  <div className="flex justify-between items-center border-b border-white/10 pb-3">
                    <span className="text-xs font-extrabold text-sky-300">CAREPULSE HEALTH PASS</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-500/20 text-emerald-300 rounded-full">
                      {confirmedApt.paymentStatus === 'paid' ? 'PAID ONLINE' : 'PAY AT CLINIC'}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div>
                      <span className="text-[10px] text-sky-200 uppercase">Patient Name</span>
                      <p className="font-bold text-sm text-white">{confirmedApt.patientName}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-sky-200 uppercase">Consulting Specialist</span>
                      <p className="font-bold text-white">{confirmedApt.doctorName} ({confirmedApt.doctorSpecialty})</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                      <div>
                        <span className="text-[10px] text-sky-200 uppercase">Date</span>
                        <p className="font-bold text-white">{confirmedApt.date}</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-sky-200 uppercase">Time Slot</span>
                        <p className="font-bold text-sky-300">{confirmedApt.timeSlot}</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 text-[10px] text-slate-400 border-t border-white/10 flex justify-between">
                    <span>Location: Building A, Room 302</span>
                    <span>Fee: ${confirmedApt.consultationFee}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                  <button
                    onClick={() => safePrint()}
                    className="px-5 py-2.5 rounded-full border border-slate-200 text-slate-700 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-slate-50"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Ticket Pass</span>
                  </button>
                  <button
                    onClick={() => {
                      closeBooking();
                      resetBooking();
                      setStep(1);
                    }}
                    className="px-6 py-2.5 rounded-full bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow-md"
                  >
                    Done & Return to Site
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
