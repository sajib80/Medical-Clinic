import express from 'express';
import path from 'path';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { createServer as createViteServer } from 'vite';

import { db } from './src/backend/db.js';
import { analyzeSymptoms } from './src/backend/geminiService.js';
import {
  fetchMedlineTopics,
  fetchFdaDrugInfo,
  fetchWhoHealthData,
  searchLocationNominatim
} from './src/backend/externalApis.js';

const JWT_SECRET = process.env.JWT_SECRET || 'carepulse_jwt_secret_key_2026';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // -------------------------------------------------------------
  // API ROUTES
  // -------------------------------------------------------------

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // --- Auth Routes ---
  app.post('/api/auth/login', async (req, res) => {
    try {
      const { email, role } = req.body;
      const user = db.users.find(u => u.email.toLowerCase() === email?.toLowerCase()) ||
                   db.users.find(u => u.role === (role || 'patient'));

      if (!user) {
        return res.status(401).json({ error: 'Invalid credentials or user not found.' });
      }

      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role, name: user.name },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      res.json({ token, user });
    } catch (err: any) {
      res.status(500).json({ error: err.message || 'Login failed' });
    }
  });

  app.post('/api/auth/register', async (req, res) => {
    try {
      const { name, email, role, phone } = req.body;
      const existing = db.users.find(u => u.email.toLowerCase() === email?.toLowerCase());
      if (existing) {
        return res.status(400).json({ error: 'An account with this email already exists.' });
      }

      const newUser = {
        id: `u-${Date.now()}`,
        name: name || 'Valued Patient',
        email,
        role: (role as any) || 'patient',
        phone: phone || '',
        avatar: `https://images.unsplash.com/photo-${1535713875002 + Math.floor(Math.random() * 100)}?auto=format&fit=crop&q=80&w=250`,
        createdAt: new Date().toISOString()
      };

      db.users.push(newUser);

      const token = jwt.sign(
        { id: newUser.id, email: newUser.email, role: newUser.role, name: newUser.name },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      res.json({ token, user: newUser });
    } catch (err: any) {
      res.status(500).json({ error: err.message || 'Registration failed' });
    }
  });

  app.get('/api/auth/me', (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const token = authHeader.split(' ')[1];
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as any;
      const user = db.users.find(u => u.id === decoded.id);
      if (user) {
        res.json({ user });
      } else {
        res.status(404).json({ error: 'User profile not found' });
      }
    } catch {
      res.status(401).json({ error: 'Token expired or invalid' });
    }
  });

  // --- Doctors Routes ---
  app.get('/api/doctors', (req, res) => {
    const { specialty, search } = req.query;
    let doctors = db.getDoctors();

    if (specialty && specialty !== 'All') {
      doctors = doctors.filter(d => d.specialty.toLowerCase() === (specialty as string).toLowerCase());
    }

    if (search) {
      const q = (search as string).toLowerCase();
      doctors = doctors.filter(
        d =>
          d.name.toLowerCase().includes(q) ||
          d.specialty.toLowerCase().includes(q) ||
          d.about.toLowerCase().includes(q)
      );
    }

    res.json({ doctors });
  });

  app.get('/api/doctors/:id', (req, res) => {
    const doc = db.getDoctorById(req.params.id);
    if (doc) {
      const reviews = db.getReviews(doc.id);
      res.json({ doctor: doc, reviews });
    } else {
      res.status(404).json({ error: 'Doctor not found' });
    }
  });

  app.post('/api/doctors', (req, res) => {
    try {
      const newDoc = db.addDoctor(req.body);
      res.status(201).json({ doctor: newDoc });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.put('/api/doctors/:id', (req, res) => {
    const updated = db.updateDoctor(req.params.id, req.body);
    if (updated) {
      res.json({ doctor: updated });
    } else {
      res.status(404).json({ error: 'Doctor not found' });
    }
  });

  app.delete('/api/doctors/:id', (req, res) => {
    const success = db.deleteDoctor(req.params.id);
    if (success) {
      res.json({ success: true });
    } else {
      res.status(404).json({ error: 'Doctor not found' });
    }
  });

  // --- Services Routes ---
  app.get('/api/services', (req, res) => {
    res.json({ services: db.getServices() });
  });

  app.post('/api/services', (req, res) => {
    const newService = db.addService(req.body);
    res.status(201).json({ service: newService });
  });

  // --- Appointments Routes ---
  app.get('/api/appointments', (req, res) => {
    const { patientId, doctorId } = req.query;
    const appointments = db.getAppointments(patientId as string, doctorId as string);
    res.json({ appointments });
  });

  app.post('/api/appointments', (req, res) => {
    try {
      const newApt = db.createAppointment(req.body);
      res.status(201).json({ appointment: newApt });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  app.put('/api/appointments/:id/status', (req, res) => {
    const { status, paymentStatus } = req.body;
    const updated = db.updateAppointmentStatus(req.params.id, status, paymentStatus);
    if (updated) {
      res.json({ appointment: updated });
    } else {
      res.status(404).json({ error: 'Appointment not found' });
    }
  });

  // --- Prescriptions & Reports Routes ---
  app.get('/api/prescriptions', (req, res) => {
    const { patientId } = req.query;
    res.json({ prescriptions: db.getPrescriptions(patientId as string) });
  });

  app.post('/api/prescriptions', (req, res) => {
    const newRx = db.createPrescription(req.body);
    res.status(201).json({ prescription: newRx });
  });

  app.get('/api/reports', (req, res) => {
    const { patientId } = req.query;
    if (!patientId) {
      return res.status(400).json({ error: 'patientId is required' });
    }
    res.json({ reports: db.getReports(patientId as string) });
  });

  // --- Reviews Routes ---
  app.get('/api/reviews', (req, res) => {
    const { doctorId } = req.query;
    res.json({ reviews: db.getReviews(doctorId as string) });
  });

  app.post('/api/reviews', (req, res) => {
    const newReview = db.addReview(req.body);
    res.status(201).json({ review: newReview });
  });

  // --- Contact Form Route ---
  app.post('/api/contact', (req, res) => {
    const msg = db.addContactMessage(req.body);
    res.status(201).json({ success: true, message: msg });
  });

  // --- AI Symptom Guidance Assistant Route ---
  app.post('/api/ai/symptom-checker', async (req, res) => {
    try {
      const { symptoms, age, gender, duration } = req.body;
      if (!symptoms || typeof symptoms !== 'string') {
        return res.status(400).json({ error: 'Symptoms description is required.' });
      }

      const analysis = await analyzeSymptoms({ symptoms, age, gender, duration });
      res.json(analysis);
    } catch (err: any) {
      res.status(500).json({ error: err.message || 'Failed to generate symptom guidance.' });
    }
  });

  // --- External Free Health APIs Proxy Routes ---
  app.get('/api/external/medline', async (req, res) => {
    const q = (req.query.q as string) || 'heart';
    const topics = await fetchMedlineTopics(q);
    res.json({ topics });
  });

  app.get('/api/external/fda', async (req, res) => {
    const drug = (req.query.drug as string) || 'Aspirin';
    const info = await fetchFdaDrugInfo(drug);
    res.json({ info });
  });

  app.get('/api/external/who', async (req, res) => {
    const indicators = await fetchWhoHealthData();
    res.json({ indicators });
  });

  app.get('/api/external/geocode', async (req, res) => {
    const location = (req.query.q as string) || 'Springfield';
    const results = await searchLocationNominatim(location);
    res.json({ results });
  });

  // --- Stripe Checkout Simulation Endpoint ---
  app.post('/api/payments/create-checkout-session', (req, res) => {
    const { amount, serviceTitle, doctorName, appointmentId } = req.body;
    // Simulates a successful Stripe payment intent session ID
    res.json({
      sessionId: `cs_test_${Math.random().toString(36).substring(2, 12)}`,
      paymentUrl: '#payment-complete',
      status: 'succeeded',
      receiptNumber: `REC-${Date.now().toString().slice(-6)}`,
      amount,
      currency: 'usd',
      serviceTitle,
      doctorName,
      appointmentId
    });
  });

  // -------------------------------------------------------------
  // VITE & STATIC SERVING
  // -------------------------------------------------------------
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CarePulse Health Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
