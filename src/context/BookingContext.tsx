import React, { createContext, useContext, useState } from 'react';
import { Doctor, MedicalService } from '../types/index.js';

interface BookingContextType {
  isBookingOpen: boolean;
  selectedDoctor: Doctor | null;
  selectedService: MedicalService | null;
  selectedDate: string;
  selectedTimeSlot: string;
  symptomsReason: string;
  paymentMethod: 'pay_at_clinic' | 'stripe';
  isSymptomModalOpen: boolean;
  openBooking: (doctor?: Doctor | null, service?: MedicalService | null) => void;
  closeBooking: () => void;
  setSelectedDoctor: (doc: Doctor | null) => void;
  setSelectedService: (srv: MedicalService | null) => void;
  setSelectedDate: (date: string) => void;
  setSelectedTimeSlot: (slot: string) => void;
  setSymptomsReason: (reason: string) => void;
  setPaymentMethod: (method: 'pay_at_clinic' | 'stripe') => void;
  setSymptomModalOpen: (open: boolean) => void;
  resetBooking: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedService, setSelectedService] = useState<MedicalService | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('10:00 AM');
  const [symptomsReason, setSymptomsReason] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'pay_at_clinic' | 'stripe'>('stripe');
  const [isSymptomModalOpen, setSymptomModalOpen] = useState(false);

  const openBooking = (doctor: Doctor | null = null, service: MedicalService | null = null) => {
    if (doctor) setSelectedDoctor(doctor);
    if (service) setSelectedService(service);
    setIsBookingOpen(true);
  };

  const closeBooking = () => {
    setIsBookingOpen(false);
  };

  const resetBooking = () => {
    setSelectedDoctor(null);
    setSelectedService(null);
    setSelectedDate(new Date().toISOString().split('T')[0]);
    setSelectedTimeSlot('10:00 AM');
    setSymptomsReason('');
    setPaymentMethod('stripe');
  };

  return (
    <BookingContext.Provider
      value={{
        isBookingOpen,
        selectedDoctor,
        selectedService,
        selectedDate,
        selectedTimeSlot,
        symptomsReason,
        paymentMethod,
        isSymptomModalOpen,
        openBooking,
        closeBooking,
        setSelectedDoctor,
        setSelectedService,
        setSelectedDate,
        setSelectedTimeSlot,
        setSymptomsReason,
        setPaymentMethod,
        setSymptomModalOpen,
        resetBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) throw new Error('useBooking must be used within a BookingProvider');
  return context;
};
