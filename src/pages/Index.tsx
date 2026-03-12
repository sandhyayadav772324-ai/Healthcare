import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Heart, Shield, Brain, Activity, ArrowRight, Zap, TrendingUp, MessageSquare } from "lucide-react";

const features = [
  { 
    icon: Activity, 
    title: "Disease Prediction", 
    desc: "AI-powered risk assessment with early detection for diabetes, heart disease, and more"
  },
  { 
    icon: Shield, 
    title: "Medical Report Analysis", 
    desc: "Upload reports and get instant insights with highlighted abnormal values"
  },
  { 
    icon: Brain, 
    title: "Mental Wellness", 
    desc: "Mood tracking, stress analysis, and guided meditation exercises"
  },
  { 
    icon: Heart, 
    title: "Lifestyle Plans", 
    desc: "Personalized diet and exercise recommendations tailored to your health profile"
  },
  { 
    icon: Zap, 
    title: "Prescription Analyzer", 
    desc: "Check drug interactions, side effects, and allergy conflicts instantly"
  },
  { 
    icon: MessageSquare, 
    title: "AI Chatbot Support", 
    desc: "24/7 health guidance and mental wellness tips from our AI assistant"
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-200/50 dark:border-slate-800/50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center shadow-lg">
            <Heart className="h-5 w-5 text-white" />
          </div>
          <span className="font-bold text-lg bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
            AI Health Companion
          </span>
        </div>
        <div className="flex gap-3">
          <Link to="/login"><Button variant="ghost" size="sm">Sign In</Button></Link>
          <Link to="/signup"><Button size="sm" className="bg-gradient-to-r from-blue-500 to-emerald-500 text-white border-0 hover:opacity-90">Get Started</Button></Link>
        </div>
      </nav>

      <section className="px-6 py-20 md:py-32 text-center max-w-3xl mx-auto animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-6">
          <Heart className="h-3.5 w-3.5" /> AI-Powered Healthcare
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-foreground leading-tight">
          Your Personal Health <br />
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Companion</span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
          Preventive healthcare and mental wellness powered by AI. Track, predict, and improve your health journey.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link to="/signup">
            <Button size="lg" className="health-gradient text-primary-foreground border-0 hover:opacity-90">
              Get Started <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link to="/login">
            <Button size="lg" variant="outline">Sign In</Button>
          </Link>
        </div>
      </section>

      <section className="px-6 pb-20 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <div key={f.title} className="p-6 rounded-xl bg-card border border-border/50 hover:shadow-lg transition-all animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="p-3 rounded-xl bg-accent w-fit mb-4">
                <f.icon className="h-5 w-5 text-accent-foreground" />
              </div>
              <h3 className="font-semibold text-foreground">{f.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-border/50 px-6 py-8 text-center text-sm text-muted-foreground">
        © 2026 AI Health Companion. Built for a healthier tomorrow.
      </footer>
    </div>
  );
};

export default Index;
