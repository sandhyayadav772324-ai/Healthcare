# API Integration Guide

## Overview

This guide provides instructions for integrating the AI Health Companion frontend with backend APIs. All pages currently use mock data and localStorage - this guide shows how to replace those with real API calls.

## Base Configuration

### Environment Variables

Create a `.env.local` file in the project root:

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_API_TIMEOUT=10000
```

Access in code:
```typescript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
```

### API Client Setup

Create `src/lib/api-client.ts`:

```typescript
import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: parseInt(import.meta.env.VITE_API_TIMEOUT || '10000'),
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for auth token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default apiClient;
```

Install axios:
```bash
npm install axios
```

## Authentication Endpoints

### Login - `POST /auth/login`

**Current Implementation** (Login.tsx):
```typescript
const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  
  // Replace this mock with API call
  setTimeout(() => {
    localStorage.setItem('authToken', 'mock-token');
    navigate('/dashboard');
  }, 800);
};
```

**API Integration**:
```typescript
import apiClient from '@/lib/api-client';

const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  try {
    const response = await apiClient.post('/auth/login', {
      email: formData.email,
      password: formData.password,
    });
    
    localStorage.setItem('authToken', response.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.user));
    toast({ title: 'Login successful!' });
    navigate('/dashboard');
  } catch (error) {
    toast({ title: 'Login failed', description: error.response?.data?.message });
  } finally {
    setLoading(false);
  }
};
```

**Expected Request**:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Expected Response**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "user-123",
    "name": "John Doe",
    "email": "user@example.com",
    "role": "user"
  }
}
```

---

### Signup - `POST /auth/register`

**Current Implementation** (Signup.tsx):
```typescript
const handleSignup = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  
  // Mock implementation
  setTimeout(() => {
    const userData = { ...formData };
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('authToken', 'mock-token');
    navigate('/dashboard');
  }, 800);
};
```

**API Integration**:
```typescript
const handleSignup = async (e: React.FormEvent) => {
  e.preventDefault();
  
  if (formData.password !== formData.confirmPassword) {
    toast({ title: 'Passwords do not match' });
    return;
  }
  
  setLoading(true);
  try {
    const response = await apiClient.post('/auth/register', {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      age: parseInt(formData.age),
      gender: formData.gender,
      allergies: formData.allergies,
      medicalConditions: formData.medicalConditions,
    });
    
    localStorage.setItem('authToken', response.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.user));
    toast({ title: 'Account created successfully!' });
    navigate('/dashboard');
  } catch (error) {
    toast({ title: 'Signup failed', description: error.response?.data?.message });
  } finally {
    setLoading(false);
  }
};
```

**Expected Request**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "age": 30,
  "gender": "male",
  "allergies": "Penicillin",
  "medicalConditions": "None"
}
```

**Expected Response**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "user-123",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30,
    "gender": "male"
  }
}
```

---

## User Profile Endpoints

### Get Profile - `GET /users/profile`

**Integration**:
```typescript
import { useEffect, useState } from 'react';
import apiClient from '@/lib/api-client';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await apiClient.get('/users/profile');
        setUser(response.data);
      } catch (error) {
        console.error('Failed to fetch profile', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <div>Loading...</div>;
  
  return (
    // Render profile with user data
  );
};
```

**Expected Response**:
```json
{
  "id": "user-123",
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30,
  "gender": "male",
  "bloodType": "O+",
  "phone": "+1-555-0123",
  "allergies": "Penicillin",
  "medicalConditions": "Hypertension"
}
```

### Update Profile - `PUT /users/profile`

**Integration**:
```typescript
const handleSaveProfile = async () => {
  try {
    const response = await apiClient.put('/users/profile', formData);
    setUser(response.data);
    setEditing(false);
    toast({ title: 'Profile updated successfully!' });
  } catch (error) {
    toast({ title: 'Update failed', description: error.response?.data?.message });
  }
};
```

**Expected Request**:
```json
{
  "name": "John Doe",
  "age": 30,
  "gender": "male",
  "bloodType": "O+",
  "phone": "+1-555-0123",
  "allergies": "Penicillin",
  "medicalConditions": "Hypertension"
}
```

---

## Health Data Endpoints

### Disease Prediction - `POST /health/predict`

**Current Implementation** (DiseasePrediction.tsx):
```typescript
const predictDiseases = () => {
  // Mock prediction
  const risks = {
    diabetes: calculateRisk('diabetes'),
    heartDisease: calculateRisk('heartDisease'),
    hypertension: calculateRisk('hypertension'),
  };
  setPredictions(risks);
};
```

**API Integration**:
```typescript
const predictDiseases = async () => {
  try {
    const response = await apiClient.post('/health/predict', {
      age: parseInt(formData.age),
      height: parseInt(formData.height),
      weight: parseInt(formData.weight),
      systolicBP: parseInt(formData.systolicBP),
      diastolicBP: parseInt(formData.diastolicBP),
      fastingGlucose: parseInt(formData.fastingGlucose),
      lifestyle: formData.lifestyle,
    });
    
    setPredictions(response.data.predictions);
    setSubmitted(true);
  } catch (error) {
    toast({ title: 'Prediction failed', description: error.response?.data?.message });
  }
};
```

**Expected Request**:
```json
{
  "age": 45,
  "height": 175,
  "weight": 85,
  "systolicBP": 130,
  "diastolicBP": 85,
  "fastingGlucose": 120,
  "lifestyle": "sedentary"
}
```

**Expected Response**:
```json
{
  "predictions": [
    {
      "disease": "Diabetes",
      "riskPercentage": 65,
      "recommendations": [
        "Reduce sugar intake",
        "Exercise 30 mins daily",
        "Monitor blood glucose levels"
      ]
    },
    {
      "disease": "Heart Disease",
      "riskPercentage": 48,
      "recommendations": [
        "Lower sodium intake",
        "Cardio exercise recommended",
        "Regular checkups"
      ]
    }
  ]
}
```

---

### Medical Reports - `POST /reports/upload`

**Current Implementation** (MedicalReports.tsx):
```typescript
const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
  // Mock file upload
  toast({ title: 'Report uploaded successfully' });
};
```

**API Integration**:
```typescript
const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const formData = new FormData();
  formData.append('file', file);
  formData.append('reportType', 'blood-test'); // From form selection

  try {
    const response = await apiClient.post('/reports/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    setReports([...reports, response.data]);
    toast({ title: 'Report uploaded successfully' });
  } catch (error) {
    toast({ title: 'Upload failed', description: error.response?.data?.message });
  }
};
```

**Expected Response**:
```json
{
  "id": "report-123",
  "filename": "blood_test_2024.pdf",
  "reportType": "blood-test",
  "uploadedAt": "2024-01-15T10:30:00Z",
  "status": "analyzed",
  "values": [
    {
      "test": "Hemoglobin",
      "value": 13.5,
      "unit": "g/dL",
      "normalRange": "13.5-17.5",
      "status": "normal"
    }
  ]
}
```

### Get Reports - `GET /reports`

**Integration**:
```typescript
useEffect(() => {
  const fetchReports = async () => {
    try {
      const response = await apiClient.get('/reports');
      setReports(response.data);
    } catch (error) {
      console.error('Failed to fetch reports', error);
    }
  };

  fetchReports();
}, []);
```

---

### AI Report Analysis - `GET /reports/:id/analysis`

**Integration**:
```typescript
const getAnalysis = async (reportId: string) => {
  try {
    const response = await apiClient.get(`/reports/${reportId}/analysis`);
    return response.data;
  } catch (error) {
    console.error('Failed to get analysis', error);
  }
};
```

**Expected Response**:
```json
{
  "summary": "Your blood test shows normal results overall.",
  "insights": [
    "Hemoglobin levels are within normal range",
    "Glucose levels slightly elevated - monitor intake",
    "Cholesterol levels are healthy"
  ],
  "recommendations": [
    "Continue current diet",
    "Increase water intake",
    "Schedule follow-up in 3 months"
  ],
  "riskFactors": []
}
```

---

## Prescription Endpoints

### Get Medications - `GET /medications`

**Integration**:
```typescript
useEffect(() => {
  const fetchMedications = async () => {
    try {
      const response = await apiClient.get('/medications');
      setMedications(response.data);
    } catch (error) {
      console.error('Failed to fetch medications', error);
    }
  };

  fetchMedications();
}, []);
```

**Expected Response**:
```json
[
  {
    "id": "med-1",
    "name": "Metformin",
    "dosage": "500mg",
    "frequency": "Twice daily",
    "purpose": "Type 2 Diabetes",
    "sideEffects": ["Nausea", "Diarrhea"],
    "warnings": ["Take with food"]
  }
]
```

### Add Medication - `POST /medications`

**Integration**:
```typescript
const addMedication = async (medicineData: any) => {
  try {
    const response = await apiClient.post('/medications', medicineData);
    setMedications([...medications, response.data]);
    toast({ title: 'Medication added successfully' });
  } catch (error) {
    toast({ title: 'Failed to add medication' });
  }
};
```

### Check Drug Interactions - `POST /medications/check-interactions`

**Integration**:
```typescript
const checkInteractions = async (medicationIds: string[]) => {
  try {
    const response = await apiClient.post('/medications/check-interactions', {
      medicationIds,
    });
    return response.data.interactions;
  } catch (error) {
    console.error('Failed to check interactions', error);
  }
};
```

**Expected Response**:
```json
{
  "interactions": [
    {
      "drug1": "Metformin",
      "drug2": "Aspirin",
      "severity": "moderate",
      "description": "May affect glucose control"
    }
  ]
}
```

---

## Chatbot Endpoint

### Chat - `POST /chat/message`

**Current Implementation** (Chatbot.tsx):
```typescript
const sendMessage = async () => {
  // Mock bot response
  setTimeout(() => {
    setMessages([...messages, { type: 'bot', content: mockResponse }]);
  }, 500);
};
```

**API Integration**:
```typescript
const sendMessage = async () => {
  if (!input.trim()) return;

  const userMessage = { type: 'user', content: input };
  setMessages([...messages, userMessage]);
  setInput('');

  try {
    const response = await apiClient.post('/chat/message', {
      message: input,
      conversationHistory: messages,
    });

    setMessages(prev => [...prev, { 
      type: 'bot', 
      content: response.data.reply 
    }]);
  } catch (error) {
    console.error('Chat error', error);
    setMessages(prev => [...prev, { 
      type: 'bot', 
      content: 'Sorry, I encountered an error. Please try again.' 
    }]);
  }
};
```

**Expected Request**:
```json
{
  "message": "What should I do about high blood pressure?",
  "conversationHistory": [
    { "role": "user", "content": "Hi" },
    { "role": "bot", "content": "Hello! How can I help?" }
  ]
}
```

**Expected Response**:
```json
{
  "reply": "High blood pressure can be managed through diet changes, regular exercise, and medication. I recommend consulting your doctor for personalized advice."
}
```

---

## Doctor Referral Endpoints

### Get Doctors - `GET /doctors?specialty=:specialty`

**Integration**:
```typescript
useEffect(() => {
  const fetchDoctors = async () => {
    try {
      const response = await apiClient.get('/doctors', {
        params: { specialty: 'cardiologist' },
      });
      setDoctors(response.data);
    } catch (error) {
      console.error('Failed to fetch doctors', error);
    }
  };

  fetchDoctors();
}, []);
```

**Expected Response**:
```json
[
  {
    "id": "doc-1",
    "name": "Dr. Sarah Johnson",
    "specialty": "Cardiologist",
    "address": "123 Health Street, Medical City",
    "phone": "+1-555-0100",
    "rating": 4.8,
    "reviewCount": 124,
    "availability": ["Mon", "Tue", "Wed", "Thu", "Fri"]
  }
]
```

### Book Appointment - `POST /appointments`

**Integration**:
```typescript
const bookAppointment = async (doctorId: string, date: string) => {
  try {
    const response = await apiClient.post('/appointments', {
      doctorId,
      preferredDate: date,
    });
    toast({ title: 'Appointment booked successfully!' });
  } catch (error) {
    toast({ title: 'Booking failed' });
  }
};
```

---

## Error Handling Pattern

Create a hook `src/hooks/use-api.ts`:

```typescript
import { useState } from 'react';
import apiClient from '@/lib/api-client';

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const request = async (method: 'get' | 'post' | 'put' | 'delete', url: string, data?: any) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await apiClient({
        method,
        url,
        data,
      });
      return response.data;
    } catch (err: any) {
      const message = err.response?.data?.message || 'An error occurred';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { request, loading, error };
};
```

Usage:
```typescript
const { request, loading, error } = useApi();

const fetchData = async () => {
  try {
    const data = await request('get', '/endpoint');
    // Use data
  } catch (err) {
    // Error already set in state
  }
};
```

---

## Request/Response Format Standard

All endpoints should follow REST conventions:

### Success Response (200-299)
```json
{
  "success": true,
  "data": { /* actual data */ },
  "message": "Operation successful"
}
```

### Error Response (400+)
```json
{
  "success": false,
  "error": "INVALID_INPUT",
  "message": "Description of what went wrong",
  "details": {}
}
```

---

## Testing API Integration

### Using Mock Service Worker (MSW)

```bash
npm install msw
```

Create `src/mocks/handlers.ts`:

```typescript
import { http, HttpResponse } from 'msw';

export const handlers = [
  http.post('/auth/login', async ({ request }) => {
    const { email, password } = await request.json();
    
    return HttpResponse.json({
      token: 'mock-token',
      user: { id: '1', email, name: 'John Doe' },
    });
  }),
  
  http.get('/users/profile', () => {
    return HttpResponse.json({
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
    });
  }),
];
```

---

## Security Best Practices

✅ **Do**:
- Store tokens securely (consider httpOnly cookies for production)
- Implement token refresh logic
- Validate all inputs before sending
- Use HTTPS for all requests
- Implement CORS properly on backend
- Add request timeout handling
- Log errors for debugging (server-side)

❌ **Don't**:
- Store sensitive data in localStorage
- Expose API keys in frontend code
- Trust client-side validation alone
- Forget CSRF protection
- Hardcode API endpoints
- Log sensitive user data
- Skip error handling

---

## Migration Checklist

- [ ] Create `.env.local` with `VITE_API_BASE_URL`
- [ ] Install `axios`
- [ ] Create `src/lib/api-client.ts`
- [ ] Update authentication pages (Login, Signup)
- [ ] Update profile pages
- [ ] Update health data pages
- [ ] Update medical reports pages
- [ ] Update prescription pages
- [ ] Update doctor referral pages
- [ ] Update chatbot
- [ ] Test all endpoints
- [ ] Handle loading states
- [ ] Implement error handling
- [ ] Test offline scenarios

---

## Next Steps

1. Set up backend API following the endpoint specifications
2. Test each endpoint with Postman or similar tool
3. Integrate endpoints one page at a time
4. Test thoroughly before moving to next page
5. Deploy with proper environment variables
