import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertTriangle } from "lucide-react";

const AllergyDetection = () => {
	const commonAllergens = [
		{ name: "Penicillin", type: "Antibiotic", risk: "High" },
		{ name: "Shellfish", type: "Food", risk: "Severe" },
		{ name: "Latex", type: "Material", risk: "Moderate" },
		{ name: "Peanuts", type: "Food", risk: "Severe" },
	];

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-3xl font-bold">Allergy Detection</h1>
				<p className="text-slate-600 dark:text-slate-400 mt-2">
					Manage your allergies and get alerts when medicines contain allergens.
				</p>
			</div>

			<Card className="border-slate-200 dark:border-slate-800">
				<CardHeader>
					<CardTitle>Your Allergies</CardTitle>
				</CardHeader>
				<CardContent className="space-y-3">
					{commonAllergens.map((allergen) => (
						<div
							key={allergen.name}
							className={`p-4 rounded-lg border flex items-start justify-between ${
								allergen.risk === "Severe"
									? "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
									: allergen.risk === "High"
									? "bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800"
									: "bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800"
							}`}
						>
							<div>
								<p className="font-semibold">{allergen.name}</p>
								<p className="text-sm text-slate-600 dark:text-slate-400">
									{allergen.type}
								</p>
							</div>
							<span
								className={`text-xs px-3 py-1 rounded-full font-semibold ${
									allergen.risk === "Severe"
										? "bg-red-200 dark:bg-red-700 text-red-900 dark:text-red-100"
										: allergen.risk === "High"
										? "bg-orange-200 dark:bg-orange-700 text-orange-900 dark:text-orange-100"
										: "bg-yellow-200 dark:bg-yellow-700 text-yellow-900 dark:text-yellow-100"
								}`}
							>
								{allergen.risk}
							</span>
						</div>
					))}
				</CardContent>
			</Card>

			<Card className="border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20">
				<CardHeader>
					<CardTitle className="flex items-center gap-2 text-red-700 dark:text-red-400">
						<AlertTriangle className="h-5 w-5" />
						Allergen Alerts
					</CardTitle>
				</CardHeader>
				<CardContent className="text-sm text-red-900 dark:text-red-200">
					<p>
						• Avoid medications containing penicillin or related antibiotics
					</p>
					<p>
						• Check all supplements for shellfish or fish-derived ingredients
					</p>
					<p>• Request latex-free gloves at medical appointments</p>
				</CardContent>
			</Card>
		</div>
	);
};

export default AllergyDetection;
