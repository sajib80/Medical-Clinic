import React, { useState, useEffect } from 'react';
import { Doctor, Review } from '../types/index.js';
import { useBooking } from '../context/BookingContext.js';
import { useAuth } from '../context/AuthContext.js';
import {
  Star,
  Calendar,
  Clock,
  MapPin,
  Award,
  CheckCircle2,
  ArrowLeft,
  Building2,
  Globe,
  MessageSquarePlus,
  Send,
  Loader2,
  UserCheck,
  Sparkles,
  AlertCircle
} from 'lucide-react';

interface DoctorDetailViewProps {
  doctor: Doctor;
  onBack: () => void;
}

export const DoctorDetailView: React.FC<DoctorDetailViewProps> = ({ doctor, onBack }) => {
  const { openBooking } = useBooking();
  const { user } = useAuth();

  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);

  // New Review Form State
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [comment, setComment] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const fetchReviews = async () => {
    try {
      setLoadingReviews(true);
      const res = await fetch(`/api/reviews?doctorId=${doctor.id}`);
      if (res.ok) {
        const data = await res.json();
        setReviews(data.reviews || []);
      }
    } catch (err) {
      console.error('Failed to load reviews:', err);
    } finally {
      setLoadingReviews(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [doctor.id]);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);

    if (!comment.trim() || comment.trim().length < 5) {
      setSubmitError('Please enter a review comment of at least 5 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doctorId: doctor.id,
          patientId: user?.id || `patient-guest-${Date.now()}`,
          patientName: user?.name || 'Verified Patient',
          patientAvatar: user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
          rating,
          comment: comment.trim()
        })
      });

      if (res.ok) {
        const data = await res.json();
        setSubmitSuccess('Thank you! Your review has been successfully published.');
        setComment('');
        setRating(5);
        // Refresh reviews list
        if (data.review) {
          setReviews(prev => [data.review, ...prev]);
        } else {
          await fetchReviews();
        }
      } else {
        const errData = await res.json();
        setSubmitError(errData.error || 'Failed to submit review. Please try again.');
      }
    } catch (err) {
      setSubmitError('An error occurred while submitting your review.');
    } finally {
      setSubmitting(false);
    }
  };

  // Average Rating calculation
  const totalReviewsCount = reviews.length;
  const avgScore = totalReviewsCount > 0
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / totalReviewsCount).toFixed(1)
    : doctor.rating;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Doctors Directory</span>
      </button>

      {/* Header Profile Card */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <img
            src={doctor.avatar}
            alt={doctor.name}
            className="w-28 h-28 md:w-36 md:h-36 rounded-2xl object-cover object-top border border-slate-200 shrink-0"
          />

          <div className="space-y-3 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 bg-sky-50 text-sky-700 rounded-full border border-sky-200/60">
                {doctor.specialty}
              </span>
              <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 rounded-full text-amber-700 text-xs font-bold">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>{avgScore}</span>
                <span className="text-slate-400 font-normal">({totalReviewsCount} Reviews)</span>
              </div>
            </div>

            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">{doctor.name}</h1>
            <p className="text-xs text-slate-500 font-medium">{doctor.qualification}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-sky-600 shrink-0" />
                <span>{doctor.hospitalAffiliation}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-sky-600 shrink-0" />
                <span>{doctor.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Languages: {doctor.languages.join(', ')}</span>
              </div>
              <div className="flex items-center gap-2 font-bold text-sky-800">
                <Award className="w-4 h-4 text-sky-600 shrink-0" />
                <span>{doctor.experienceYears} Years Practice Experience</span>
              </div>
            </div>
          </div>
        </div>

        {/* Consultation Fee Bar */}
        <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs text-slate-500">Standard Outpatient Consultation Fee</span>
            <p className="text-2xl font-extrabold text-slate-900">${doctor.consultationFee}</p>
          </div>
          <button
            onClick={() => openBooking(doctor)}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md hover:bg-slate-800 transition-all"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Consultation Appointment</span>
          </button>
        </div>
      </div>

      {/* About, Schedule & Reviews */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: About & Education */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-slate-900">About the Specialist</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{doctor.about}</p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-slate-900">Education & Qualifications</h3>
            <ul className="space-y-2 text-xs text-slate-700">
              {doctor.education.map((edu, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                  <span>{edu}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Patient Reviews Section */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <span>Patient Testimonials & Reviews</span>
                  <span className="text-xs font-normal text-slate-400">({totalReviewsCount})</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Verified feedback from consulted patients.</p>
              </div>

              <div className="flex items-center gap-2 bg-amber-50 px-3 py-1.5 rounded-2xl border border-amber-200/60 shrink-0">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                <div className="leading-tight">
                  <div className="text-sm font-black text-amber-900">{avgScore} / 5.0</div>
                  <div className="text-[10px] text-amber-700 font-semibold">Average Score</div>
                </div>
              </div>
            </div>

            {/* Write a Review Form */}
            <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-sky-100 text-sky-700 rounded-xl">
                    <MessageSquarePlus className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Leave a Patient Review</h4>
                    <p className="text-[11px] text-slate-500">
                      {user ? `Posting as ${user.name}` : 'Posting as Verified Patient'}
                    </p>
                  </div>
                </div>

                {user && (
                  <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
                    <UserCheck className="w-3 h-3" />
                    <span>Authenticated</span>
                  </span>
                )}
              </div>

              {submitSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{submitSuccess}</span>
                </div>
              )}

              {submitError && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              <form onSubmit={handleSubmitReview} className="space-y-4">
                {/* Rating Stars Picker */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Select Rating Score:
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((starNum) => {
                      const isFilled = (hoverRating || rating) >= starNum;
                      return (
                        <button
                          key={starNum}
                          type="button"
                          onMouseEnter={() => setHoverRating(starNum)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => setRating(starNum)}
                          className="p-1 text-amber-400 hover:scale-110 transition-transform"
                          title={`${starNum} Stars`}
                        >
                          <Star
                            className={`w-6 h-6 transition-colors ${
                              isFilled ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                            }`}
                          />
                        </button>
                      );
                    })}
                    <span className="ml-2 text-xs font-bold text-slate-700">
                      {rating === 5 ? '5.0 - Excellent' :
                       rating === 4 ? '4.0 - Very Good' :
                       rating === 3 ? '3.0 - Satisfactory' :
                       rating === 2 ? '2.0 - Needs Improvement' : '1.0 - Poor'}
                    </span>
                  </div>
                </div>

                {/* Review Textarea */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Your Review & Consultation Experience:
                  </label>
                  <textarea
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your experience with this specialist (e.g., bedside manner, diagnosis clarity, wait time)..."
                    className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-sky-500 transition-all resize-none"
                  />
                </div>

                {/* Submit Action */}
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2.5 rounded-full bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center gap-2 shadow-2xs transition-all disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting Review...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Post Patient Review</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* Existing Reviews List */}
            {loadingReviews ? (
              <div className="flex items-center justify-center py-8 text-xs text-slate-400 gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-sky-600" />
                <span>Loading patient reviews...</span>
              </div>
            ) : reviews.length === 0 ? (
              <div className="text-center py-8 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
                <p className="text-xs text-slate-500">No published reviews yet. Be the first patient to share a review!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {reviews.map((rev) => (
                  <div key={rev.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={rev.patientAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'}
                          alt={rev.patientName}
                          className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0"
                        />
                        <div>
                          <h5 className="text-xs font-bold text-slate-900">{rev.patientName}</h5>
                          <span className="text-[10px] text-slate-400">{rev.date}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 bg-amber-50/80 px-2.5 py-1 rounded-full border border-amber-200/50 text-amber-700 text-[11px] font-extrabold">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{rev.rating}.0</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed pl-1">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: OPD Schedule & Booking */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-sky-600" />
              <span>Weekly OPD Schedule</span>
            </h3>

            <div className="space-y-2">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => {
                const isAvailable = doctor.availableDays.includes(day);
                return (
                  <div key={day} className="flex items-center justify-between text-xs py-2 px-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="font-semibold text-slate-700">{day}day</span>
                    {isAvailable ? (
                      <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md">
                        09:00 AM - 05:00 PM
                      </span>
                    ) : (
                      <span className="text-slate-400">Off Clinic</span>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => openBooking(doctor)}
              className="w-full py-3 rounded-full bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-2xs"
            >
              <Calendar className="w-4 h-4" />
              <span>Select Date & Time Slot</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

