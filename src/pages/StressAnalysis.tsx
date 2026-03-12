import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { AlertCircle, TrendingUp } from "lucide-react";

const StressAnalysis = () => {
  const stressData = [
    { time: "6 AM", level: 2 },
    { time: "9 AM", level: 5 },
    { time: "12 PM", level: 6 },
    { time: "3 PM", level: 7 },
    { time: "6 PM", level: 5 },
    { time: "9 PM", level: 3 },
    { time: "12 AM", level: 1 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Stress Analysis</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Monitor your stress levels throughout the day and learn coping strategies.
        </p>
      </div>

      <Card className="border-slate-200 dark:border-slate-800">
        <CardHeader>
          <CardTitle>Today's Stress Levels</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stressData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" />
              <YAxis domain={[0, 10]} />
              <Tooltip />
              <Bar dataKey="level" fill="#f97316" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            Stress Peaks Identified
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-amber-900 dark:text-amber-200">
          <p>• Highest stress: 3 PM (Level 7) - Post-lunch energy dip</p>
          <p>• Recommend: Take a 10-minute break, do breathing exercises</p>
          <p>• Evening relaxation helps: Meditation at 9 PM reduced stress to Level 3</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default StressAnalysis;
