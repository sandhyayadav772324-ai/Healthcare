import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Pill, AlertTriangle, Info, Plus, Trash2 } from "lucide-react";

const Prescriptions = () => {
	const [medicines, setMedicines] = useState([
		{ id: 1, name: "Metformin", dosage: "500mg", frequency: "2x daily", warnings: ["May cause nausea", "Avoid with alcohol"] },
		{ id: 2, name: "Lisinopril", dosage: "10mg", frequency: "Once daily", warnings: ["May cause dry cough"] },
		{ id: 3, name: "Aspirin", dosage: "100mg", frequency: "Once daily", warnings: ["Can cause stomach upset"] },
	]);
	const [newMed, setNewMed] = useState("");

	const interactions = [
		{ med1: "Metformin", med2: "Aspirin", level: "Moderate", description: "May increase risk of lactic acidosis" },
	];

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-3xl font-bold">Prescription Analyzer</h1>
				<p className="text-slate-600 dark:text-slate-400 mt-2">
					Manage your medicines and check for interactions, warnings, and conflicts with allergies.
				</p>
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* Add Medicine */}
				<Card className="lg:col-span-1 border-slate-200 dark:border-slate-800">
					<CardHeader>
						<CardTitle className="text-lg">Add Medicine</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<div className="space-y-2">
							<Label htmlFor="medicine">Medicine Name</Label>
							<Input
								id="medicine"
								placeholder="e.g., Aspirin"
								value={newMed}
								onChange={(e) => setNewMed(e.target.value)}
								className="border-slate-200 dark:border-slate-800"
							/>
						</div>
						<Button className="w-full bg-gradient-to-r from-blue-500 to-emerald-500 text-white hover:opacity-90">
							<Plus className="h-4 w-4 mr-2" /> Add Medicine
						</Button>
					</CardContent>
				</Card>

				{/* Medicines List */}
				<div className="lg:col-span-2 space-y-4">
					<h2 className="text-2xl font-bold mb-4">Your Medicines</h2>
					{medicines.map((med) => (
						<Card key={med.id} className="border-slate-200 dark:border-slate-800">
							<CardContent className="p-6">
								<div className="flex items-start justify-between mb-4">
									<div className="flex items-start gap-3">
										<div className="h-10 w-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
											<Pill className="h-5 w-5 text-purple-600 dark:text-purple-400" />
										</div>
										<div>
											<h3 className="font-bold">{med.name}</h3>
											<p className="text-sm text-slate-500">
												{med.dosage} - {med.frequency}
											</p>
										</div>
									</div>
									<Button
										variant="ghost"
										size="sm"
										className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
									>
										<Trash2 className="h-4 w-4" />
									</Button>
								</div>

								{med.warnings.length > 0 && (
									<div className="space-y-2">
										{med.warnings.map((warning, idx) => (
											<div
												key={idx}
												className="flex gap-2 items-start p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded border border-yellow-200 dark:border-yellow-800"
											>
												<AlertTriangle className="h-4 w-4 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
												<p className="text-sm text-yellow-800 dark:text-yellow-300">{warning}</p>
											</div>
										))}
									</div>
								)}
							</CardContent>
						</Card>
					))}
				</div>
			</div>

			{/* Drug Interactions */}
			<Card className="border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20">
				<CardHeader>
					<CardTitle className="flex items-center gap-2 text-red-700 dark:text-red-400">
						<AlertTriangle className="h-5 w-5" />
						Drug Interactions Detected
					</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					{interactions.map((inter, idx) => (
						<Alert key={idx} className="border-red-300 dark:border-red-700">
							<AlertDescription className="text-red-900 dark:text-red-200">
								<strong>{inter.med1}</strong> + <strong>{inter.med2}</strong>: {inter.description}
								<br />
								<span className="text-xs mt-1 inline-block">
									Risk Level: <strong>{inter.level}</strong>
								</span>
							</AlertDescription>
						</Alert>
					))}
				</CardContent>
			</Card>

			{/* Allergy Conflicts */}
			<Card className="border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20">
				<CardHeader>
					<CardTitle className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
						<AlertTriangle className="h-5 w-5" />
						Allergy Alerts
					</CardTitle>
				</CardHeader>
				<CardContent>
					<Alert className="border-amber-300 dark:border-amber-700">
						<Info className="h-4 w-4 text-amber-600 dark:text-amber-400" />
						<AlertDescription className="text-amber-900 dark:text-amber-200">
							<strong>None of your current medicines</strong> conflict with your known allergies.
						</AlertDescription>
					</Alert>
				</CardContent>
			</Card>
		</div>
	);
};

export default Prescriptions;
