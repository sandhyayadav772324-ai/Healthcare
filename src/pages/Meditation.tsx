import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle, Wind, Waves, Volume2 } from "lucide-react";

const Meditation = () => {
  const [playing, setPlaying] = useState<number | null>(null);
  const exercises = [
    { id: 1, title: "5-Min Breathing", duration: "5 mins", level: "Beginner" },
    { id: 2, title: "10-Min Guided Meditation", duration: "10 mins", level: "Beginner" },
    { id: 3, title: "15-Min Body Scan", duration: "15 mins", level: "Intermediate" },
    { id: 4, title: "20-Min Deep Relaxation", duration: "20 mins", level: "Intermediate" },
    { id: 5, title: "Anxiety Relief", duration: "12 mins", level: "Beginner" },
    { id: 6, title: "Sleep Meditation", duration: "25 mins", level: "All Levels" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Meditation & Relaxation</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Guided exercises to reduce stress and improve mental wellness.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {exercises.map((ex) => (
          <Card key={ex.id} className="border-slate-200 dark:border-slate-800 hover:shadow-lg transition-all">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold">{ex.title}</h3>
                  <p className="text-sm text-slate-500 mt-1">{ex.duration}</p>
                </div>
                <Wind className="h-5 w-5 text-teal-600 dark:text-teal-400" />
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">Level: {ex.level}</p>
              <Button
                onClick={() => setPlaying(playing === ex.id ? null : ex.id)}
                variant={playing === ex.id ? "default" : "outline"}
                className={`w-full ${playing === ex.id ? "bg-gradient-to-r from-blue-500 to-emerald-500 text-white" : ""}`}
              >
                <PlayCircle className="h-4 w-4 mr-2" />
                {playing === ex.id ? "Playing..." : "Start"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Meditation;
