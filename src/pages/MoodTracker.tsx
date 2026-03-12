import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const MoodTracker = () => {
  const [mood, setMood] = useState<string | null>(null);
  const moods = ["😢 Sad", "😟 Stressed", "😐 Neutral", "🙂 Good", "😊 Happy"];
  const moodData = [
    { day: "Mon", mood: 3 },
    { day: "Tue", mood: 4 },
    { day: "Wed", mood: 3 },
    { day: "Thu", mood: 5 },
    { day: "Fri", mood: 4 },
    { day: "Sat", mood: 5 },
    { day: "Sun", mood: 4 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Daily Mood Tracker</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Track your emotional well-being every day.
        </p>
      </div>

      {/* Mood Selection */}
      <Card className="border-slate-200 dark:border-slate-800">
        <CardHeader>
          <CardTitle>How are you feeling today?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 gap-3">
            {moods.map((m) => (
              <Button
                key={m}
                onClick={() => setMood(m)}
                variant={mood === m ? "default" : "outline"}
                className={`text-2xl py-6 ${mood === m ? "bg-gradient-to-r from-blue-500 to-emerald-500 text-white" : ""}`}
              >
                {m.split(" ")[0]}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Mood Chart */}
      <Card className="border-slate-200 dark:border-slate-800">
        <CardHeader>
          <CardTitle>Weekly Mood Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={moodData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" />
              <YAxis domain={[0, 5]} />
              <Tooltip />
              <Line type="monotone" dataKey="mood" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default MoodTracker;
