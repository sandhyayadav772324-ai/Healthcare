import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, Pill } from "lucide-react";

const DrugChecker = () => {
  const commonDrugs = [
    { name: "Aspirin", class: "NSAID", warnings: ["Blood thinner", "Stomach upset risk"] },
    { name: "Ibuprofen", class: "NSAID", warnings: ["Avoid with blood thinners", "May cause ulcers"] },
    { name: "Metformin", class: "Antidiabetic", warnings: ["Monitor kidney function", "Lactic acidosis risk"] },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Drug Checker</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Check medicines for interactions, side effects, and warnings.
        </p>
      </div>

      <Card className="border-slate-200 dark:border-slate-800">
        <CardHeader>
          <CardTitle>Search Medicine</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="drug">Enter Medicine Name</Label>
            <Input id="drug" placeholder="e.g., Aspirin..." className="border-slate-200 dark:border-slate-800" />
          </div>
          <Button className="w-full bg-gradient-to-r from-blue-500 to-emerald-500 text-white hover:opacity-90">
            Search
          </Button>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {commonDrugs.map((drug) => (
          <Card key={drug.name} className="border-slate-200 dark:border-slate-800">
            <CardContent className="p-6">
              <Pill className="h-6 w-6 text-purple-600 dark:text-purple-400 mb-3" />
              <h3 className="font-bold mb-1">{drug.name}</h3>
              <p className="text-sm text-slate-500 mb-3">{drug.class}</p>
              {drug.warnings.map((w, idx) => (
                <div key={idx} className="flex gap-2 items-start text-sm mb-2">
                  <AlertCircle className="h-3 w-3 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                  <span className="text-yellow-800 dark:text-yellow-200">{w}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DrugChecker;
