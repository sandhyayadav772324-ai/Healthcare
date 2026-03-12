import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Star, Award } from "lucide-react";

const DoctorReferral = () => {
  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      location: "Heart Care Clinic, New York",
      rating: 4.9,
      reviews: 245,
      phone: "+1-555-0101"
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "Endocrinologist",
      location: "Diabetes & Metabolism Clinic, NYC",
      rating: 4.8,
      reviews: 189,
      phone: "+1-555-0102"
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      specialty: "General Practitioner",
      location: "Community Health Center, Queens",
      rating: 4.7,
      reviews: 312,
      phone: "+1-555-0103"
    },
    {
      id: 4,
      name: "Dr. James Wilson",
      specialty: "Pulmonologist",
      location: "Respiratory Care Center, Manhattan",
      rating: 4.9,
      reviews: 167,
      phone: "+1-555-0104"
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Find a Doctor</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Connect with specialized healthcare professionals near you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {doctors.map((doctor) => (
          <Card key={doctor.id} className="border-slate-200 dark:border-slate-800 hover:shadow-lg transition-all">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{doctor.name}</h3>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-semibold">{doctor.specialty}</p>
                </div>
                <div className="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-bold">{doctor.rating}</span>
                </div>
              </div>

              <div className="space-y-2 mb-4 text-sm">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <MapPin className="h-4 w-4 flex-shrink-0" />
                  {doctor.location}
                </div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <Phone className="h-4 w-4 flex-shrink-0" />
                  {doctor.phone}
                </div>
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-500 text-xs">
                  <Award className="h-4 w-4 flex-shrink-0" />
                  {doctor.reviews} patient reviews
                </div>
              </div>

              <Button className="w-full bg-gradient-to-r from-blue-500 to-emerald-500 text-white hover:opacity-90">
                Book Appointment
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DoctorReferral;
