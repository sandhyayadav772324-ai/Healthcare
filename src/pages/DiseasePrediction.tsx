import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertCircle, Heart, Activity } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const DiseasePrediction = () => {
  const [formData, setFormData] = useState({
    age: "",
    height: "",
    weight: "",
    systolicBP: "",
    diastolicBP: "",
    fastingGlucose: "",
    lifestyle: "sedentary",
  });

  const [predictions, setPredictions] = useState<any>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value: string) => {
    setFormData(prev => ({ ...prev, lifestyle: value }));
  };

  const calculateBMI = () => {
    const height = parseFloat(formData.height) / 100;
    const weight = parseFloat(formData.weight);
    return (weight / (height * height)).toFixed(1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate prediction calculation
    const bmi = calculateBMI();
    const diabetesRisk = Math.min(95, Math.max(15, parseInt(formData.age) * 0.8 + parseFloat(formData.fastingGlucose) * 0.5));
    const heartDiseaseRisk = Math.min(90, Math.max(10, parseInt(formData.age) * 0.6 + (parseInt(formData.systolicBP) - 120) * 0.3));
    const hypertensionRisk = Math.min(85, Math.max(20, (parseInt(formData.systolicBP) - 120) * 0.8 + parseInt(formData.age) * 0.2));

    setPredictions({
      bmi,
      conditions: [
        { name: "Type 2 Diabetes", risk: Math.round(diabetesRisk), recommendation: "Reduce sugar intake, increase exercise, monitor blood glucose" },
        { name: "Heart Disease", risk: Math.round(heartDiseaseRisk), recommendation: "Monitor blood pressure, reduce salt, regular cardio exercise" },
        { name: "Hypertension", risk: Math.round(hypertensionRisk), recommendation: "Regular physical activity, stress management, limit sodium" },
      ]
    });
    setSubmitted(true);
  };

  const diseaseData = predictions?.conditions.map((cond: any) => ({
    name: cond.name.split(" ")[0],
    risk: cond.risk,
  })) || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Disease Risk Prediction</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Get AI-powered predictions based on your health metrics. This helps identify early warning signs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <Card className="lg:col-span-1 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle>Enter Your Health Data</CardTitle>
            <CardDescription>All fields are required for accurate prediction</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="age">Age (years)</Label>
                <Input
                  id="age"
                  name="age"
                  type="number"
                  placeholder="30"
                  value={formData.age}
                  onChange={handleInputChange}
                  required
                  className="border-slate-200 dark:border-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input
                    id="height"
                    name="height"
                    type="number"
                    placeholder="170"
                    value={formData.height}
                    onChange={handleInputChange}
                    required
                    className="border-slate-200 dark:border-slate-800"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input
                    id="weight"
                    name="weight"
                    type="number"
                    placeholder="70"
                    value={formData.weight}
                    onChange={handleInputChange}
                    required
                    className="border-slate-200 dark:border-slate-800"
                  />
                </div>
              </div>

              {formData.height && formData.weight && (
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <p className="text-sm text-blue-900 dark:text-blue-200">
                    <strong>BMI:</strong> {calculateBMI()} <span className="text-xs">(Normal: 18.5-24.9)</span>
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="systolicBP">Systolic BP (mmHg)</Label>
                  <Input
                    id="systolicBP"
                    name="systolicBP"
                    type="number"
                    placeholder="120"
                    value={formData.systolicBP}
                    onChange={handleInputChange}
                    required
                    className="border-slate-200 dark:border-slate-800"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="diastolicBP">Diastolic BP (mmHg)</Label>
                  <Input
                    id="diastolicBP"
                    name="diastolicBP"
                    type="number"
                    placeholder="80"
                    value={formData.diastolicBP}
                    onChange={handleInputChange}
                    required
                    className="border-slate-200 dark:border-slate-800"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="glucose">Fasting Blood Glucose (mg/dL)</Label>
                <Input
                  id="glucose"
                  name="fastingGlucose"
                  type="number"
                  placeholder="100"
                  value={formData.fastingGlucose}
                  onChange={handleInputChange}
                  required
                  className="border-slate-200 dark:border-slate-800"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="lifestyle">Lifestyle Activity</Label>
                <Select value={formData.lifestyle} onValueChange={handleSelectChange}>
                  <SelectTrigger id="lifestyle" className="border-slate-200 dark:border-slate-800">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sedentary">Sedentary (little exercise)</SelectItem>
                    <SelectItem value="lightly_active">Lightly Active (1-3 days/week)</SelectItem>
                    <SelectItem value="moderately_active">Moderately Active (3-5 days/week)</SelectItem>
                    <SelectItem value="very_active">Very Active (6-7 days/week)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-emerald-500 text-white hover:opacity-90 font-semibold mt-6">
                Generate Prediction
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="lg:col-span-2 space-y-6">
          {submitted && predictions && (
            <>
              {/* Risk Chart */}
              <Card className="border-slate-200 dark:border-slate-800">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-red-500" />
                    Disease Risk Assessment
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={diseaseData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="name" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip formatter={(value) => `${value}%`} />
                      <Bar dataKey="risk" fill="#f87171" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Individual Predictions */}
              <div className="space-y-3">
                {predictions.conditions.map((condition: any, idx: number) => {
                  const getRiskColor = (risk: number) => {
                    if (risk >= 70) return "from-red-500 to-red-600";
                    if (risk >= 50) return "from-orange-500 to-orange-600";
                    return "from-yellow-500 to-yellow-600";
                  };

                  const getRiskLevel = (risk: number) => {
                    if (risk >= 70) return "High Risk";
                    if (risk >= 50) return "Moderate Risk";
                    return "Low Risk";
                  };

                  return (
                    <Card key={idx} className="border-slate-200 dark:border-slate-800 overflow-hidden">
                      <CardContent className="p-0">
                        <div className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <h3 className="font-bold text-lg">{condition.name}</h3>
                            <div className={`px-3 py-1 rounded-full text-sm font-semibold text-white bg-gradient-to-r ${getRiskColor(condition.risk)}`}>
                              {condition.risk}% • {getRiskLevel(condition.risk)}
                            </div>
                          </div>
                          
                          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 mb-3">
                            <div
                              className={`h-2 rounded-full bg-gradient-to-r ${getRiskColor(condition.risk)}`}
                              style={{ width: `${condition.risk}%` }}
                            />
                          </div>

                          <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border border-blue-200 dark:border-blue-800 flex gap-2">
                            <AlertCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="text-sm font-semibold text-blue-900 dark:text-blue-200 mb-1">Recommendation:</p>
                              <p className="text-sm text-blue-800 dark:text-blue-300">{condition.recommendation}</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Important Note */}
              <Card className="border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20">
                <CardContent className="p-4 flex gap-3">
                  <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-amber-900 dark:text-amber-200 mb-1">Medical Disclaimer</p>
                    <p className="text-sm text-amber-800 dark:text-amber-300">
                      These predictions are for informational purposes only and should not replace professional medical advice. Please consult with a healthcare provider for accurate diagnosis and treatment.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {!submitted && (
            <Card className="border-slate-200 dark:border-slate-800">
              <CardContent className="pt-8 pb-8 text-center">
                <Activity className="h-12 w-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
                <p className="text-slate-600 dark:text-slate-400">Fill in your health data and click "Generate Prediction" to see disease risk assessments.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default DiseasePrediction;