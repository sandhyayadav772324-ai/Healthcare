import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Heart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Signup = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    password: "", 
    confirmPassword: "",
    age: "", 
    gender: "", 
    allergies: "", 
    conditions: "" 
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (form.password !== form.confirmPassword) {
      toast({
        title: "Password Mismatch",
        description: "Passwords do not match",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    
    // Simulate registration
    setTimeout(() => {
      localStorage.setItem('authToken', 'mock-token-' + Date.now());
      localStorage.setItem('userProfile', JSON.stringify({
        name: form.name,
        email: form.email,
        age: form.age,
        gender: form.gender,
        allergies: form.allergies,
        conditions: form.conditions,
      }));
      
      toast({
        title: "Account Created",
        description: "Welcome to AI Health Companion!",
      });
      navigate("/dashboard");
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-4">
      <div className="w-full max-w-lg">
        {/* Logo and Title */}
        <div className="text-center mb-6">
          <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center shadow-lg mx-auto mb-4">
            <Heart className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
            AI Health Companion
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">Start your wellness journey</p>
        </div>

        <Card className="border-slate-200 dark:border-slate-800 shadow-xl">
          <CardHeader className="text-center border-b border-slate-200 dark:border-slate-800">
            <CardTitle className="text-2xl font-bold">Create Your Account</CardTitle>
            <CardDescription>Fill in your health details to get started</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="font-semibold">Full Name</Label>
                  <Input 
                    id="name"
                    placeholder="John Doe" 
                    className="border-slate-200 dark:border-slate-800"
                    value={form.name} 
                    onChange={(e) => setForm({ ...form, name: e.target.value })} 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="font-semibold">Email</Label>
                  <Input 
                    id="email"
                    type="email" 
                    placeholder="you@example.com" 
                    className="border-slate-200 dark:border-slate-800"
                    value={form.email} 
                    onChange={(e) => setForm({ ...form, email: e.target.value })} 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password" className="font-semibold">Password</Label>
                  <Input 
                    id="password"
                    type="password" 
                    placeholder="••••••••" 
                    className="border-slate-200 dark:border-slate-800"
                    value={form.password} 
                    onChange={(e) => setForm({ ...form, password: e.target.value })} 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="font-semibold">Confirm Password</Label>
                  <Input 
                    id="confirmPassword"
                    type="password" 
                    placeholder="••••••••" 
                    className="border-slate-200 dark:border-slate-800"
                    value={form.confirmPassword} 
                    onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="age" className="font-semibold">Age</Label>
                  <Input 
                    id="age"
                    type="number" 
                    placeholder="25" 
                    className="border-slate-200 dark:border-slate-800"
                    value={form.age} 
                    onChange={(e) => setForm({ ...form, age: e.target.value })} 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender" className="font-semibold">Gender</Label>
                  <Select onValueChange={(v) => setForm({ ...form, gender: v })}>
                    <SelectTrigger id="gender" className="border-slate-200 dark:border-slate-800">
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="allergies" className="font-semibold">Known Allergies</Label>
                <Textarea 
                  id="allergies"
                  placeholder="e.g., Penicillin, Peanuts, Latex..." 
                  className="border-slate-200 dark:border-slate-800 resize-none"
                  value={form.allergies} 
                  onChange={(e) => setForm({ ...form, allergies: e.target.value })} 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="conditions" className="font-semibold">Existing Medical Conditions</Label>
                <Textarea 
                  id="conditions"
                  placeholder="e.g., Diabetes, Asthma, Hypertension..." 
                  className="border-slate-200 dark:border-slate-800 resize-none"
                  value={form.conditions} 
                  onChange={(e) => setForm({ ...form, conditions: e.target.value })} 
                />
              </div>

              <Button 
                type="submit" 
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-500 to-emerald-500 text-white border-0 hover:opacity-90 font-semibold mt-6"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </Button>
            </form>
            <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">Sign In</Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Signup;
