import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import {
  Activity, FileText, Salad, Stethoscope, Pill, AlertTriangle,
  Smile, BarChart3, Wind, MessageCircle, TrendingUp, Heart, Brain,
  Zap, Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

// Mock data for charts
const healthTrendData = [
  { date: "Mon", score: 75 },
  { date: "Tue", score: 78 },
  { date: "Wed", score: 80 },
  { date: "Thu", score: 79 },
  { date: "Fri", score: 82 },
  { date: "Sat", score: 81 },
  { date: "Sun", score: 82 },
];

const moodData = [
  { name: "😊 Happy", value: 35, color: "#10b981" },
  { name: "😐 Neutral", value: 30, color: "#3b82f6" },
  { name: "😔 Sad", value: 20, color: "#f59e0b" },
  { name: "😟 Stressed", value: 15, color: "#ef4444" },
];

const stressData = [
  { day: "Mon", stress: 4 },
  { day: "Tue", stress: 5 },
  { day: "Wed", stress: 6 },
  { day: "Thu", stress: 5 },
  { day: "Fri", stress: 7 },
  { day: "Sat", stress: 3 },
  { day: "Sun", stress: 3 },
];

const statCards = [
  { label: "Health Risk Score", value: "82/100", subtitle: "Good", color: "from-green-500 to-emerald-500", icon: Heart },
  { label: "Mood Today", value: "Happy", subtitle: "😊", color: "from-blue-500 to-cyan-500", icon: Smile },
  { label: "Stress Level", value: "3/10", subtitle: "Low", color: "from-purple-500 to-pink-500", icon: Brain },
  { label: "Reports", value: "5", subtitle: "Analyzed", color: "from-orange-500 to-red-500", icon: FileText },
];

const modules = [
  { title: "Disease Prediction", desc: "AI-powered risk assessment for diabetes, heart disease & more", icon: Activity, url: "/prediction", color: "text-red-500" },
  { title: "Medical Reports", desc: "Upload & analyze your medical test reports", icon: FileText, url: "/reports", color: "text-blue-500" },
  { title: "Lifestyle & Diet", desc: "Personalized diet and exercise plans", icon: Salad, url: "/lifestyle", color: "text-green-500" },
  { title: "Doctor Referral", desc: "Find specialist doctors near you", icon: Stethoscope, url: "/doctors", color: "text-indigo-500" },
  { title: "Prescription Analyzer", desc: "Check drug interactions & side effects", icon: Pill, url: "/prescriptions", color: "text-purple-500" },
  { title: "Allergy Detection", desc: "Alerts for allergens in medicines", icon: AlertTriangle, url: "/allergy-detection", color: "text-yellow-500" },
  { title: "Mood Tracker", desc: "Track your emotional well-being daily", icon: Smile, url: "/mood-tracker", color: "text-pink-500" },
  { title: "Stress Analysis", desc: "Monitor and reduce stress levels", icon: BarChart3, url: "/stress-analysis", color: "text-orange-500" },
  { title: "Meditation & Wellness", desc: "Guided relaxation & mindfulness exercises", icon: Wind, url: "/meditation", color: "text-teal-500" },
  { title: "Mental Health Support", desc: "Comprehensive mental wellness page", icon: Brain, url: "/mental-health", color: "text-cyan-500" },
];

const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-xl bg-gradient-to-r from-blue-500 to-emerald-500 p-6 md:p-8 text-white shadow-lg">
        <h1 className="text-3xl md:text-4xl font-bold">Welcome to AI Health Companion</h1>
        <p className="mt-2 text-white/90 max-w-2xl text-lg">
          Your personal AI-powered health assistant. Predict disease risks, analyze medical reports, track mental wellness, and receive personalized health recommendations.
        </p>
        <div className="mt-4 flex gap-3">
          <Button className="bg-white text-blue-600 hover:bg-white/90 font-semibold">
            Get Started
          </Button>
          <Button variant="outline" className="border-white text-white hover:bg-white/10">
            Learn More
          </Button>
        </div>
      </div>

      {/* Health Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <Card key={card.label} className="border-slate-200 dark:border-slate-800 overflow-hidden">
            <CardContent className="p-0">
              <div className={`bg-gradient-to-br ${card.color} p-4 text-white`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold opacity-90">{card.label}</p>
                    <p className="text-2xl font-bold mt-1">{card.value}</p>
                    <p className="text-xs mt-1 opacity-75">{card.subtitle}</p>
                  </div>
                  <card.icon className="h-10 w-10 opacity-20" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Health Score Trend */}
        <Card className="border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-500" />
              Health Score Trend
            </CardTitle>
            <CardDescription>Your health improvement over the past week</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={healthTrendData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Area type="monotone" dataKey="score" stroke="#10b981" fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Stress Level Chart */}
        <Card className="border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-purple-500" />
              Weekly Stress Level
            </CardTitle>
            <CardDescription>Monitor your stress patterns</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={stressData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" />
                <YAxis domain={[0, 10]} />
                <Tooltip />
                <Line type="monotone" dataKey="stress" stroke="#a855f7" strokeWidth={2} dot={{ fill: '#a855f7', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Mood Distribution */}
        <Card className="border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Smile className="h-5 w-5 text-pink-500" />
              Mood Distribution
            </CardTitle>
            <CardDescription>Your emotional well-being breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={moodData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {moodData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <Card className="border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-500" />
              Recent Medical Reports
            </CardTitle>
            <CardDescription>Your latest uploaded documents</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { name: "Blood Test Report", date: "2 days ago", status: "Analyzed" },
              { name: "BP & Heart Rate", date: "5 days ago", status: "Normal" },
              { name: "Monthly Checkup", date: "1 week ago", status: "Good" },
            ].map((report, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <FileText className="h-4 w-4 text-blue-500" />
                  <div>
                    <p className="font-medium text-sm">{report.name}</p>
                    <p className="text-xs text-slate-500">{report.date}</p>
                  </div>
                </div>
                <span className="text-xs px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded">
                  {report.status}
                </span>
              </div>
            ))}
            <Link to="/reports">
              <Button variant="outline" className="w-full mt-4">View All Reports</Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Modules Grid */}
      <div>
        <div className="mb-4">
          <h2 className="text-2xl font-bold">Health Tools & Features</h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">Access all your health management tools</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.map((module) => (
            <Link key={module.url} to={module.url}>
              <Card className="border-slate-200 dark:border-slate-800 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-700 transition-all cursor-pointer h-full">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <module.icon className={`h-6 w-6 mb-3 ${module.color}`} />
                      <h3 className="font-semibold text-foreground">{module.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">{module.desc}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center text-blue-600 dark:text-blue-400 text-sm font-medium">
                    Access Tool
                    <Zap className="h-3 w-3 ml-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-r from-blue-50 to-emerald-50 dark:from-slate-800 dark:to-slate-900">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-amber-500" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/reports" className="flex-1">
            <Button variant="outline" className="w-full">Upload Report</Button>
          </Link>
          <Link to="/mood-tracker" className="flex-1">
            <Button variant="outline" className="w-full">Log Mood</Button>
          </Link>
          <Link to="/meditation" className="flex-1">
            <Button variant="outline" className="w-full">Start Meditation</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
