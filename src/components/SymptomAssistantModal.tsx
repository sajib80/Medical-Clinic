import React, { useState } from 'react';
import { useBooking } from '../context/BookingContext.js';
import { SymptomAnalysisResponse } from '../types/index.js';
import {
  Sparkles,
  X,
  Send,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  Stethoscope,
  Info,
  Loader2,
  ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const SymptomAssistantModal: React.FC = () => {
  const { isSymptomModalOpen, setSymptomModalOpen, openBooking } = useBooking();
  const [symptomsInput, setSymptomsInput] = useState('');
  const [age, setAge] = useState<number | ''>(32);
  const [gender, setGender] = useState('Male');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SymptomAnalysisResponse | null>(null);

  const samplePills = [
    'Mild Fever & Dry Cough for 2 Days',
    'Frequent Throbbing Headaches & Dizziness',
    'Chest Tightness after Exercise',
    'Itchy Red Skin Rash on Arms',
    'Tooth Sensitivity to Hot & Cold'
  ];

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!symptomsInput.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/ai/symptom-checker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symptoms: symptomsInput,
          age: Number(age) || undefined,
          gender
        })
      });

      if (res.ok) {
        const data = await res.json();
        setResult(data);
      }
    } catch (err) {
      console.error('Symptom analysis error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!isSymptomModalOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-8"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-sky-950 text-white p-6 relative">
            <button
              onClick={() => setSymptomModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center text-sky-300">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight">AI Symptom Assistant</h3>
                <p className="text-xs text-sky-200">Intelligent Preliminary Clinical Guidance</p>
              </div>
            </div>

            {/* Disclaimer Bar */}
            <div className="mt-3 bg-amber-500/15 border border-amber-400/30 rounded-xl p-2.5 flex items-start gap-2.5 text-xs text-amber-200">
              <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <p className="text-[11px] leading-relaxed">
                <strong>Guidance Assistant Only:</strong> This tool provides educational information based on your descriptions and does NOT replace a medical diagnosis by a licensed doctor.
              </p>
            </div>
          </div>

          {/* Form & Output Body */}
          <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
            {!result ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Describe your current symptoms & onset
                  </label>
                  <textarea
                    rows={3}
                    value={symptomsInput}
                    onChange={e => setSymptomsInput(e.target.value)}
                    placeholder="E.g., I have had a throbbing headache on the right side for 3 days, accompanied by slight sensitivity to bright lights..."
                    className="w-full rounded-2xl border border-slate-200 p-3.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 resize-none"
                  />
                </div>

                {/* Quick Suggestion Pills */}
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 mb-2">Or click a sample description:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {samplePills.map((pill, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSymptomsInput(pill)}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-slate-100 hover:bg-sky-50 hover:text-sky-700 border border-slate-200 text-slate-600 transition-colors"
                      >
                        + {pill}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Patient Age</label>
                    <input
                      type="number"
                      value={age}
                      onChange={e => setAge(e.target.value ? Number(e.target.value) : '')}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:ring-2 focus:ring-sky-500/30 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Gender</label>
                    <select
                      value={gender}
                      onChange={e => setGender(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:ring-2 focus:ring-sky-500/30 focus:outline-none"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading || !symptomsInput.trim()}
                  className="w-full py-3 rounded-full bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-2xs transition-all disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Analyzing Symptoms with CarePulse AI...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Analyze Symptoms & Get Guidance</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Analysis Output View */
              <div className="space-y-5">
                {/* Urgency Badge */}
                <div
                  className={`p-4 rounded-2xl border flex items-start gap-3 ${
                    result.guidanceLevel.includes('Urgent')
                      ? 'bg-rose-50 border-rose-200 text-rose-900'
                      : result.guidanceLevel.includes('Consult')
                      ? 'bg-amber-50 border-amber-200 text-amber-900'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  }`}
                >
                  <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider block opacity-75">
                      Care Guidance Triage Level
                    </span>
                    <h4 className="text-sm font-bold">{result.guidanceLevel}</h4>
                  </div>
                </div>

                {/* Summary */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                  <h5 className="text-xs font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                    <Info className="w-4 h-4 text-sky-600" />
                    Clinical Observation Summary
                  </h5>
                  <p className="text-xs text-slate-600 leading-relaxed">{result.summary}</p>
                </div>

                {/* Possible Causes */}
                <div>
                  <h5 className="text-xs font-bold text-slate-900 mb-2">Potential Non-Definitive Causes:</h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {result.possibleCauses.map((cause, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                        <span>{cause}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommended Specialties */}
                <div>
                  <h5 className="text-xs font-bold text-slate-900 mb-2 flex items-center gap-1.5">
                    <Stethoscope className="w-4 h-4 text-sky-600" />
                    Recommended Medical Specialties
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {result.recommendedSpecialties.map((spec, i) => (
                      <span key={i} className="px-3 py-1 bg-sky-50 border border-sky-200 text-sky-800 rounded-full text-xs font-semibold">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Self Care Advice */}
                <div className="bg-blue-50/60 p-4 rounded-2xl border border-blue-100">
                  <h5 className="text-xs font-bold text-blue-900 mb-2">Supportive Self-Care Recommendations:</h5>
                  <ul className="space-y-1.5 text-xs text-blue-800 list-disc list-inside">
                    {result.homeCareAdvice.map((advice, i) => (
                      <li key={i}>{advice}</li>
                    ))}
                  </ul>
                </div>

                {/* Action Controls */}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={() => {
                      setResult(null);
                      setSymptomsInput('');
                    }}
                    className="px-4 py-2.5 rounded-full border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Check Another Symptom
                  </button>

                  <button
                    onClick={() => {
                      setSymptomModalOpen(false);
                      openBooking();
                    }}
                    className="flex-1 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-md"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Consultation with Specialist</span>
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
