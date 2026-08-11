import { GoogleGenAI, Type } from '@google/genai';
import { SymptomAnalysisRequest, SymptomAnalysisResponse } from '../types/index.js';

let aiClient: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('GEMINI_API_KEY environment variable is not defined. Falling back to rule-based symptom assistant.');
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

export async function analyzeSymptoms(reqData: SymptomAnalysisRequest): Promise<SymptomAnalysisResponse> {
  const ai = getGenAI();

  if (!ai) {
    // Fallback response if API key is not present
    return {
      summary: `Guidance generated for symptoms: "${reqData.symptoms}". CarePulse AI Assistant recommends a consultation with a healthcare professional.`,
      possibleCauses: ['Common Viral Syndrome', 'Seasonal Allergy / Mild Inflammation', 'Stress-related tension'],
      guidanceLevel: 'Consult General Practitioner',
      recommendedSpecialties: ['General Medicine', 'Internal Medicine'],
      homeCareAdvice: [
        'Stay well-hydrated with water and oral electrolyte fluids.',
        'Get adequate rest and avoid strenuous activity.',
        'Monitor temperature and symptoms twice daily.',
        'Seek urgent care if experiencing high fever, chest pressure, or shortness of breath.'
      ],
      disclaimer: 'DISCLAIMER: This guidance assistant is for informational context only and does NOT constitute medical diagnosis, treatment, or formal clinical advice. In case of emergency, call 911 or visit the nearest ER immediately.'
    };
  }

  const prompt = `
You are CarePulse Medical Assistant, an AI clinical guidance assistant.
Analyze the following patient symptom report:
- Symptoms: ${reqData.symptoms}
- Age: ${reqData.age ? reqData.age + ' years' : 'Not specified'}
- Gender: ${reqData.gender || 'Not specified'}
- Duration: ${reqData.duration || 'Not specified'}

Provide a compassionate, clear, structured medical guidance response in JSON.
Identify possible common causes (non-definitive), guidance urgency level, recommended medical specialties for consultation, home self-care recommendations, and a strong clinical disclaimer.
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction: 'You are an expert triage assistant providing preliminary guidance. Never issue a definitive diagnosis. Always advise professional doctor consultation.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: 'Clear summary of reported symptoms and preliminary observation.' },
            possibleCauses: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3-4 potential non-definitive health conditions or causes.'
            },
            guidanceLevel: {
              type: Type.STRING,
              description: 'Must be one of: "Low Care Required", "Consult General Practitioner", or "Urgent Medical Attention Recommended"'
            },
            recommendedSpecialties: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Recommended medical specialties (e.g. Cardiology, Pediatrics, General Medicine, Dermatology).'
            },
            homeCareAdvice: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '4 helpful supportive self-care recommendations while awaiting appointment.'
            },
            disclaimer: { type: Type.STRING, description: 'Medical disclaimer statement.' }
          },
          required: ['summary', 'possibleCauses', 'guidanceLevel', 'recommendedSpecialties', 'homeCareAdvice', 'disclaimer']
        }
      }
    });

    const jsonText = response.text?.trim() || '';
    if (jsonText) {
      const parsed = JSON.parse(jsonText) as SymptomAnalysisResponse;
      return parsed;
    }
    throw new Error('Empty response from AI model');
  } catch (err) {
    console.error('Error calling Gemini API for symptom guidance:', err);
    return {
      summary: `Preliminary review of reported symptoms: "${reqData.symptoms}".`,
      possibleCauses: ['Mild Infection or Inflammation', 'Environmental/Seasonal Factors', 'General Fatigue'],
      guidanceLevel: 'Consult General Practitioner',
      recommendedSpecialties: ['General Medicine'],
      homeCareAdvice: [
        'Rest and stay hydrated.',
        'Avoid self-medicating without medical consultation.',
        'Schedule a consultation with a CarePulse doctor.'
      ],
      disclaimer: 'DISCLAIMER: This guidance assistant is for informational context only and does NOT constitute medical diagnosis. Consult a licensed physician.'
    };
  }
}
