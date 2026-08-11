import { User, Doctor, MedicalService, Appointment, AppointmentStatus, PaymentStatus, Prescription, Review, ContactMessage, MedicalReport } from '../types/index.js';

class InMemoryStore {
  users: User[] = [];
  doctors: Doctor[] = [];
  services: MedicalService[] = [];
  appointments: Appointment[] = [];
  prescriptions: Prescription[] = [];
  reports: MedicalReport[] = [];
  reviews: Review[] = [];
  contactMessages: ContactMessage[] = [];

  constructor() {
    this.seedInitialData();
  }

  private seedInitialData() {
    // 1. Initial Users
    this.users = [
      {
        id: 'u-patient-1',
        name: 'Alex Mercer',
        email: 'patient@carepulse.com',
        role: 'patient',
        phone: '+1 (555) 234-5678',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
        dateOfBirth: '1990-05-14',
        gender: 'Male',
        bloodGroup: 'A+',
        address: '742 Evergreen Terrace, Springfield, OR',
        medicalHistory: ['Seasonal Allergies', 'Mild Hypertension'],
        createdAt: new Date().toISOString()
      },
      {
        id: 'u-doctor-1',
        name: 'Dr. Sarah Jenkins, MD',
        email: 'dr.sarah@carepulse.com',
        role: 'doctor',
        phone: '+1 (555) 987-6543',
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300',
        createdAt: new Date().toISOString()
      },
      {
        id: 'u-admin-1',
        name: 'Clinic Administrator',
        email: 'admin@carepulse.com',
        role: 'admin',
        phone: '+1 (555) 000-1122',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
        createdAt: new Date().toISOString()
      }
    ];

    // 2. Initial Doctors
    this.doctors = [
      {
        id: 'doc-1',
        name: 'Dr. Sarah Jenkins, MD',
        email: 'dr.sarah@carepulse.com',
        specialty: 'Cardiology',
        subSpecialty: 'Interventional Cardiology & Heart Health',
        qualification: 'MD - Johns Hopkins University, Fellow FACC',
        experienceYears: 14,
        rating: 4.9,
        reviewCount: 128,
        consultationFee: 150,
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300',
        about: 'Dr. Sarah Jenkins is a board-certified Senior Cardiologist with over 14 years of clinical experience specializing in non-invasive cardiac imaging, preventive heart care, and hypertension management.',
        education: ['Johns Hopkins University School of Medicine (MD)', 'Harvard Medical School Residency', 'Mayo Clinic Fellowship'],
        languages: ['English', 'Spanish'],
        location: 'Building A, 3rd Floor, Suite 302',
        availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        availableTimeSlots: ['09:00 AM', '10:30 AM', '01:30 PM', '03:00 PM', '04:30 PM'],
        hospitalAffiliation: 'CarePulse Central Hospital & Heart Institute',
        isPopular: true,
        isActive: true
      },
      {
        id: 'doc-2',
        name: 'Dr. Marcus Vance, MD',
        email: 'dr.marcus@carepulse.com',
        specialty: 'General Medicine',
        subSpecialty: 'Internal Medicine & Family Care',
        qualification: 'MD - Stanford University School of Medicine',
        experienceYears: 11,
        rating: 4.8,
        reviewCount: 96,
        consultationFee: 100,
        avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300',
        about: 'Dr. Marcus Vance provides compassionate primary care focused on preventive wellness, chronic illness management, and lifestyle medicine for patients of all ages.',
        education: ['Stanford University School of Medicine (MD)', 'UCSF Medical Center Residency'],
        languages: ['English'],
        location: 'Building B, 1st Floor, Suite 105',
        availableDays: ['Mon', 'Wed', 'Thu', 'Fri', 'Sat'],
        availableTimeSlots: ['08:30 AM', '10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM'],
        hospitalAffiliation: 'CarePulse General Health Center',
        isPopular: true,
        isActive: true
      },
      {
        id: 'doc-3',
        name: 'Dr. Elena Rostova, MD',
        email: 'dr.elena@carepulse.com',
        specialty: 'Pediatrics',
        subSpecialty: 'Child Development & Immunology',
        qualification: 'MD - Yale School of Medicine, FAAP',
        experienceYears: 9,
        rating: 4.9,
        reviewCount: 142,
        consultationFee: 120,
        avatar: 'https://images.unsplash.com/photo-1594824813566-88855ce78946?auto=format&fit=crop&q=80&w=300',
        about: 'Dr. Elena Rostova is a friendly pediatrician dedicated to holistic child wellness, childhood immunizations, developmental milestones, and acute adolescent care.',
        education: ['Yale University School of Medicine (MD)', 'Boston Children\'s Hospital Residency'],
        languages: ['English', 'Russian', 'French'],
        location: 'Children\'s Wing, 2nd Floor, Suite 210',
        availableDays: ['Mon', 'Tue', 'Wed', 'Fri'],
        availableTimeSlots: ['09:00 AM', '11:00 AM', '01:00 PM', '03:00 PM'],
        hospitalAffiliation: 'CarePulse Pediatric Specialty Center',
        isPopular: true,
        isActive: true
      },
      {
        id: 'doc-4',
        name: 'Dr. Aris Thorne, MD',
        email: 'dr.aris@carepulse.com',
        specialty: 'Dermatology',
        subSpecialty: 'Cosmetic & Clinical Dermatology',
        qualification: 'MD - Columbia University College of Physicians',
        experienceYears: 12,
        rating: 4.7,
        reviewCount: 84,
        consultationFee: 140,
        avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300',
        about: 'Dr. Aris Thorne specializes in advanced skin disorder treatments, acne care, eczema relief, mole evaluation, and laser skin rejuvenation.',
        education: ['Columbia University (MD)', 'NYU Langone Dermatology Residency'],
        languages: ['English', 'German'],
        location: 'Building C, 4th Floor, Suite 401',
        availableDays: ['Tue', 'Wed', 'Thu', 'Sat'],
        availableTimeSlots: ['10:00 AM', '11:30 AM', '02:30 PM', '04:00 PM'],
        hospitalAffiliation: 'CarePulse Skin & Laser Clinic',
        isPopular: false,
        isActive: true
      },
      {
        id: 'doc-5',
        name: 'Dr. Sophia Chen, DDS',
        email: 'dr.sophia@carepulse.com',
        specialty: 'Dentistry',
        subSpecialty: 'Restorative & Aesthetic Dentistry',
        qualification: 'DDS - UCLA School of Dentistry',
        experienceYears: 10,
        rating: 4.9,
        reviewCount: 110,
        consultationFee: 110,
        avatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&q=80&w=300',
        about: 'Dr. Sophia Chen provides gentle dental care including cosmetic whitening, root canal therapy, routine cleanings, and invisible aligners.',
        education: ['UCLA School of Dentistry (DDS)', 'University of Washington Dental Center'],
        languages: ['English', 'Mandarin'],
        location: 'Dental Suite, 1st Floor, Room 102',
        availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        availableTimeSlots: ['09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM', '04:00 PM'],
        hospitalAffiliation: 'CarePulse Smile & Oral Care Center',
        isPopular: true,
        isActive: true
      }
    ];

    // 3. Initial Medical Services
    this.services = [
      {
        id: 'srv-1',
        title: 'Comprehensive Health Checkup',
        category: 'General Medicine',
        description: 'Complete systemic evaluation including CBC, Lipid Profile, Liver & Kidney panel, ECG, and consultation.',
        price: 180,
        durationMinutes: 60,
        iconName: 'Stethoscope',
        features: ['Full Blood Panel', 'ECG Heart Check', 'Body Composition Analysis', 'Physician Review'],
        preparationNotice: 'Fasting for 8-10 hours prior to morning appointment is recommended.'
      },
      {
        id: 'srv-2',
        title: 'Pediatric Immunization & Growth Check',
        category: 'Pediatrics',
        description: 'Growth curve assessment, developmental milestone check, and scheduled pediatric vaccinations.',
        price: 90,
        durationMinutes: 45,
        iconName: 'Baby',
        features: ['Growth Velocity Tracking', 'CDC Vaccine Admin', 'Vision & Hearing Screen', 'Nutrition Plan']
      },
      {
        id: 'srv-3',
        title: 'Dermatology & Skin Screening',
        category: 'Dermatology',
        description: 'Full-body mole scan, acne management, allergy patching, and custom dermatological care plan.',
        price: 130,
        durationMinutes: 30,
        iconName: 'Sparkles',
        features: ['Dermoscopy Mole Scan', 'Skin Biopsy (If needed)', 'Acne & Rosacea Treatment', 'Custom Skincare']
      },
      {
        id: 'srv-4',
        title: 'Ultrasonic Dental Cleaning & Polishing',
        category: 'Dentistry',
        description: 'Plaque and calculus removal using ultrasonic technology followed by high-gloss fluoridated polishing.',
        price: 110,
        durationMinutes: 40,
        iconName: 'Smile',
        features: ['Tartar & Plaque Scaling', 'Fluoride Shield Polish', 'Digital X-Ray Scan', 'Cavity Check']
      },
      {
        id: 'srv-5',
        title: 'Advanced Lipid & Cardiovascular Panel',
        category: 'Laboratory',
        description: 'Detailed cholesterol breakdown, ApoB, hs-CRP inflammation markers, and cardiac risk score.',
        price: 85,
        durationMinutes: 20,
        iconName: 'Activity',
        features: ['Fasting Blood Draw', 'High-Sensitivity CRP', 'Cholesterol Subfractions', 'Digital Portal Results'],
        preparationNotice: 'Fast 10-12 hours prior to lab test. Drinking water is allowed.'
      },
      {
        id: 'srv-6',
        title: 'Digital Chest X-Ray & Radiology',
        category: 'Radiology',
        description: 'High-definition digital radiography with radiologist report generated within 2 hours.',
        price: 140,
        durationMinutes: 25,
        iconName: 'FileText',
        features: ['Low-Radiation Scan', 'Instant Image Preview', 'Board-Certified Radiologist Report']
      }
    ];

    // 4. Initial Appointments
    const todayStr = new Date().toISOString().split('T')[0];
    this.appointments = [
      {
        id: 'apt-101',
        patientId: 'u-patient-1',
        patientName: 'Alex Mercer',
        patientEmail: 'patient@carepulse.com',
        patientPhone: '+1 (555) 234-5678',
        doctorId: 'doc-1',
        doctorName: 'Dr. Sarah Jenkins, MD',
        doctorSpecialty: 'Cardiology',
        doctorAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300',
        serviceTitle: 'Advanced Lipid & Cardiovascular Panel',
        date: todayStr,
        timeSlot: '10:30 AM',
        status: 'confirmed',
        paymentStatus: 'paid',
        consultationFee: 150,
        symptomsReason: 'Annual heart wellness follow-up and mild exertion tightness evaluation.',
        notes: 'Patient requested ECG summary report.',
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
      },
      {
        id: 'apt-102',
        patientId: 'u-patient-1',
        patientName: 'Alex Mercer',
        patientEmail: 'patient@carepulse.com',
        patientPhone: '+1 (555) 234-5678',
        doctorId: 'doc-5',
        doctorName: 'Dr. Sophia Chen, DDS',
        doctorSpecialty: 'Dentistry',
        doctorAvatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&q=80&w=300',
        serviceTitle: 'Ultrasonic Dental Cleaning & Polishing',
        date: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
        timeSlot: '01:00 PM',
        status: 'confirmed',
        paymentStatus: 'pay_at_clinic',
        consultationFee: 110,
        symptomsReason: 'Routine 6-month dental cleaning and tooth sensitivity check.',
        createdAt: new Date(Date.now() - 86400000 * 1).toISOString()
      }
    ];

    // 5. Initial Prescriptions
    this.prescriptions = [
      {
        id: 'rx-201',
        appointmentId: 'apt-101',
        patientId: 'u-patient-1',
        patientName: 'Alex Mercer',
        doctorId: 'doc-1',
        doctorName: 'Dr. Sarah Jenkins, MD',
        date: todayStr,
        diagnosis: 'Mild Essential Hypertension & High Cholesterol',
        medications: [
          {
            name: 'Atorvastatin (Lipitor)',
            dosage: '20 mg',
            frequency: 'Once daily at bedtime',
            duration: '90 Days',
            instructions: 'Take with water after dinner. Avoid grapefruit juice.'
          },
          {
            name: 'Amlodipine Besylate',
            dosage: '5 mg',
            frequency: 'Once daily in the morning',
            duration: '90 Days',
            instructions: 'Monitor blood pressure weekly.'
          }
        ],
        generalAdvice: 'Maintain low-sodium diet, 30 minutes daily light exercise, drink 2.5L water daily.',
        followUpDate: new Date(Date.now() + 86400000 * 60).toISOString().split('T')[0]
      }
    ];

    // 6. Medical Reports
    this.reports = [
      {
        id: 'rep-301',
        patientId: 'u-patient-1',
        title: 'Comprehensive Cardiovascular Blood Panel',
        type: 'Lipid & Metabolic Panel',
        date: todayStr,
        fileUrl: '#',
        summary: 'Total Cholesterol: 215 mg/dL, LDL: 135 mg/dL, HDL: 48 mg/dL, Triglycerides: 160 mg/dL. Fasting Glucose: 92 mg/dL.',
        status: 'Normal',
        doctorNotes: 'Lipid levels show slight elevation. Medication prescribed and lifestyle modifications initiated.'
      },
      {
        id: 'rep-302',
        patientId: 'u-patient-1',
        title: 'Digital Resting ECG Trace & Analysis',
        type: 'ECG / EKG Test',
        date: new Date(Date.now() - 86400000 * 30).toISOString().split('T')[0],
        fileUrl: '#',
        summary: 'Normal Sinus Rhythm. Heart Rate: 72 bpm. PR Interval: 154 ms. QRS Duration: 88 ms.',
        status: 'Normal',
        doctorNotes: 'ECG is unremarkable. No signs of arrhythmia.'
      }
    ];

    // 7. Initial Reviews
    this.reviews = [
      {
        id: 'rev-1',
        doctorId: 'doc-1',
        patientName: 'David K.',
        patientAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
        rating: 5,
        comment: 'Dr. Jenkins took the time to explain every detail of my cardiovascular scan. Very thorough and reassuring!',
        date: '2026-07-28'
      },
      {
        id: 'rev-2',
        doctorId: 'doc-3',
        patientName: 'Samantha M.',
        patientAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
        rating: 5,
        comment: 'My toddlers love Dr. Rostova. Her clinic environment is warm and welcoming, eliminating all doctor anxiety.',
        date: '2026-08-02'
      }
    ];
  }

  // --- Doctor Methods ---
  getDoctors() {
    return this.doctors.filter(d => d.isActive);
  }

  getDoctorById(id: string) {
    return this.doctors.find(d => d.id === id);
  }

  addDoctor(docData: Omit<Doctor, 'id' | 'rating' | 'reviewCount'>) {
    const newDoc: Doctor = {
      ...docData,
      id: `doc-${Date.now()}`,
      rating: 5.0,
      reviewCount: 1,
      isActive: true
    };
    this.doctors.push(newDoc);
    return newDoc;
  }

  updateDoctor(id: string, updates: Partial<Doctor>) {
    const idx = this.doctors.findIndex(d => d.id === id);
    if (idx !== -1) {
      this.doctors[idx] = { ...this.doctors[idx], ...updates };
      return this.doctors[idx];
    }
    return null;
  }

  deleteDoctor(id: string) {
    const idx = this.doctors.findIndex(d => d.id === id);
    if (idx !== -1) {
      this.doctors[idx].isActive = false; // Soft delete
      return true;
    }
    return false;
  }

  // --- Services Methods ---
  getServices() {
    return this.services;
  }

  addService(serviceData: Omit<MedicalService, 'id'>) {
    const newService: MedicalService = {
      ...serviceData,
      id: `srv-${Date.now()}`
    };
    this.services.push(newService);
    return newService;
  }

  // --- Appointments Methods ---
  getAppointments(patientId?: string, doctorId?: string) {
    let result = this.appointments;
    if (patientId) {
      result = result.filter(a => a.patientId === patientId);
    }
    if (doctorId) {
      result = result.filter(a => a.doctorId === doctorId);
    }
    return result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getAppointmentById(id: string) {
    return this.appointments.find(a => a.id === id);
  }

  createAppointment(aptData: Omit<Appointment, 'id' | 'createdAt' | 'status'>) {
    const newApt: Appointment = {
      ...aptData,
      id: `apt-${Math.floor(100 + Math.random() * 900)}`,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };
    this.appointments.push(newApt);
    return newApt;
  }

  updateAppointmentStatus(id: string, status: AppointmentStatus, paymentStatus?: PaymentStatus) {
    const apt = this.appointments.find(a => a.id === id);
    if (apt) {
      apt.status = status;
      if (paymentStatus) apt.paymentStatus = paymentStatus;
      return apt;
    }
    return null;
  }

  // --- Prescriptions & Reports ---
  getPrescriptions(patientId?: string) {
    if (patientId) {
      return this.prescriptions.filter(p => p.patientId === patientId);
    }
    return this.prescriptions;
  }

  createPrescription(rxData: Omit<Prescription, 'id'>) {
    const newRx: Prescription = {
      ...rxData,
      id: `rx-${Date.now()}`
    };
    this.prescriptions.push(newRx);
    return newRx;
  }

  getReports(patientId: string) {
    return this.reports.filter(r => r.patientId === patientId);
  }

  // --- Reviews ---
  getReviews(doctorId?: string) {
    if (doctorId) {
      return this.reviews.filter(r => r.doctorId === doctorId);
    }
    return this.reviews;
  }

  addReview(reviewData: Omit<Review, 'id' | 'date'>) {
    const newReview: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    this.reviews.push(newReview);

    // Update doctor's review count & recalculated average rating
    const doc = this.doctors.find(d => d.id === reviewData.doctorId);
    if (doc) {
      const docReviews = this.reviews.filter(r => r.doctorId === reviewData.doctorId);
      const totalRating = docReviews.reduce((sum, r) => sum + r.rating, 0);
      doc.reviewCount = docReviews.length;
      doc.rating = Number((totalRating / docReviews.length).toFixed(1));
    }

    return newReview;
  }

  // --- Contact Messages ---
  addContactMessage(msg: Omit<ContactMessage, 'id' | 'createdAt' | 'isRead'>) {
    const newMsg: ContactMessage = {
      ...msg,
      id: `msg-${Date.now()}`,
      createdAt: new Date().toISOString(),
      isRead: false
    };
    this.contactMessages.push(newMsg);
    return newMsg;
  }

  getContactMessages() {
    return this.contactMessages;
  }
}

export const db = new InMemoryStore();
