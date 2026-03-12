import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Heart, Wind, TrendingDown } from "lucide-react";

const MentalHealth = () => {
  const resources = [
    {
      icon: Brain,
      title: "Stress Management",
      desc: "Learn techniques to manage daily stress",
      color: "text-purple-600 dark:text-purple-400"
    },
    {
      icon: Heart,
      title: "Emotional Wellness",
      desc: "Track and understand your emotions",
      color: "text-red-600 dark:text-red-400"
    },
    {
      icon: Wind,
      title: "Relaxation Techniques",
      desc: "Guided breathing and meditation exercises",
      color: "text-teal-600 dark:text-teal-400"
    },
    {
      icon: TrendingDown,
      title: "Anxiety Relief",
      desc: "Evidence-based methods to reduce anxiety",
      color: "text-blue-600 dark:text-blue-400"
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Mental Health Support</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Comprehensive mental wellness support with tools, resources, and guided exercises.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {resources.map((resource) => (
          <Card key={resource.title} className="border-slate-200 dark:border-slate-800 hover:shadow-lg transition-all cursor-pointer">
            <CardContent className="p-6">
              <resource.icon className={`h-8 w-8 ${resource.color} mb-4`} />
              <h3 className="font-bold text-lg mb-2">{resource.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">{resource.desc}</p>
              <Button variant="outline" size="sm">Explore Now</Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Crisis Support */}
      <Card className="border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20">
        <CardHeader>
          <CardTitle className="text-red-700 dark:text-red-400">Need Help?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm text-red-900 dark:text-red-200">
            If you're experiencing a mental health crisis, please reach out to a professional immediately.
          </p>
          <p className="text-sm font-semibold text-red-900 dark:text-red-200">
            National Mental Health Hotline: 1-800-950-NAMI (6264)
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default MentalHealth;
