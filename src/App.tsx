import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import DiseasePrediction from "./pages/DiseasePrediction";
import MedicalReports from "./pages/MedicalReports";
import Prescriptions from "./pages/Prescriptions";
import Lifestyle from "./pages/Lifestyle";
import DoctorReferral from "./pages/DoctorReferral";
import MentalHealth from "./pages/MentalHealth";
import Profile from "./pages/Profile";
import DrugChecker from "./pages/DrugChecker";
import AllergyDetection from "./pages/AllergyDetection";
import MoodTracker from "./pages/MoodTracker";
import StressAnalysis from "./pages/StressAnalysis";
import Meditation from "./pages/Meditation";
import Chatbot from "./pages/Chatbot";
import NotFound from "./pages/NotFound";
import { DashboardLayout } from "./components/DashboardLayout";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/prediction" element={<DiseasePrediction />} />
            <Route path="/reports" element={<MedicalReports />} />
            <Route path="/prescriptions" element={<Prescriptions />} />
            <Route path="/lifestyle" element={<Lifestyle />} />
            <Route path="/doctors" element={<DoctorReferral />} />
            <Route path="/mental-health" element={<MentalHealth />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/drug-checker" element={<DrugChecker />} />
            <Route path="/allergy-detection" element={<AllergyDetection />} />
            <Route path="/mood-tracker" element={<MoodTracker />} />
            <Route path="/stress-analysis" element={<StressAnalysis />} />
            <Route path="/meditation" element={<Meditation />} />
            <Route path="/chatbot" element={<Chatbot />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
