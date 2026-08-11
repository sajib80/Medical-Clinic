export type UserRole = 'patient' | 'doctor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  avatar?: string;
  dateOfBirth?: string;
  gender?: string;
  bloodGroup?: string;
  address?: string;
  medicalHistory?: string[];
  createdAt: string;
}

export interface Doctor {
  id: string;
  name: string;
  email: string;
  specialty: string;
  subSpecialty?: string;
  qualification: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  consultationFee: number;
  avatar: string;
  about: string;
  education: string[];
  languages: string[];
  location: string;
  availableDays: string[]; // e.g. ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  availableTimeSlots: string[]; // e.g. ['09:00 AM', '10:30 AM', '02:00 PM', '04:00 PM']
  hospitalAffiliation: string;
  isPopular?: boolean;
  isActive: boolean;
}

export interface MedicalService {
  id: string;
  title: string;
  category: 'General Medicine' | 'Pediatrics' | 'Dermatology' | 'Dentistry' | 'Cardiology' | 'Laboratory' | 'Radiology';
  description: string;
  price: number;
  durationMinutes: number;
  iconName: string;
  features: string[];
  preparationNotice?: string;
}

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';
export type PaymentStatus = 'unpaid' | 'paid' | 'pay_at_clinic';

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorAvatar?: string;
  serviceId?: string;
  serviceTitle?: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g., '10:00 AM'
  status: AppointmentStatus;
  paymentStatus: PaymentStatus;
  consultationFee: number;
  symptomsReason: string;
  notes?: string;
  prescriptionId?: string;
  createdAt: string;
}

export interface Prescription {
  id: string;
  appointmentId: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  diagnosis: string;
  medications: {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions: string;
  }[];
  generalAdvice: string;
  followUpDate?: string;
}

export interface MedicalReport {
  id: string;
  patientId: string;
  title: string;
  type: string; // e.g. 'Blood Test', 'Chest X-Ray', 'Lipid Panel'
  date: string;
  fileUrl: string;
  summary: string;
  status: 'Normal' | 'Attention Required' | 'Pending Review';
  doctorNotes?: string;
}

export interface Review {
  id: string;
  doctorId: string;
  patientName: string;
  patientAvatar?: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
  isRead: boolean;
}

export interface SymptomAnalysisRequest {
  symptoms: string;
  age?: number;
  gender?: string;
  duration?: string;
}

export interface SymptomAnalysisResponse {
  summary: string;
  possibleCauses: string[];
  guidanceLevel: 'Low Care Required' | 'Consult General Practitioner' | 'Urgent Medical Attention Recommended';
  recommendedSpecialties: string[];
  homeCareAdvice: string[];
  disclaimer: string;
}

export interface MedlineTopic {
  id: string;
  title: string;
  snippet: string;
  fullUrl: string;
}

export interface DrugInfo {
  brandName: string;
  genericName: string;
  purpose: string;
  warnings: string;
  activeIngredients: string;
  boxedWarning?: string;
  dosageAndAdministration?: string;
  indicationsAndUsage?: string;
  stopUse?: string;
  doNotUse?: string;
  askDoctor?: string;
  pharmClass?: string;
  route?: string;
  manufacturerName?: string;
}

export interface WhoIndicatorData {
  indicatorName: string;
  value: string;
  year: string;
  country: string;
  code?: string;
}

export interface WhoTrendPoint {
  year: string | number;
  global?: number;
  americas?: number;
  europe?: number;
  westernPacific?: number;
  africa?: number;
  dtp3?: number;
  measles?: number;
  polio?: number;
  hepb?: number;
  hpv?: number;
  uhcIndex?: number;
  mortalityRate?: number;
  [key: string]: any;
}

export interface WhoHealthResponse {
  indicators: WhoIndicatorData[];
  lifeExpectancyTrend: WhoTrendPoint[];
  immunizationTrend: WhoTrendPoint[];
  uhcIndexTrend: WhoTrendPoint[];
  childMortalityTrend: WhoTrendPoint[];
}
