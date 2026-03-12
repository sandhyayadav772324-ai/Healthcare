import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Apple, Dumbbell, Wind, Zap } from "lucide-react";

const Lifestyle = () => {
	const recommendations = [
		{
			category: "Exercise",
			icon: Dumbbell,
			suggestions: [
				{ title: "Morning Jog", desc: "30 mins of light running or walking", freq: "5x/week" },
				{ title: "Yoga", desc: "Flexibility and stress relief", freq: "3x/week" },
				{ title: "Swimming", desc: "Low-impact full body workout", freq: "2x/week" },
			],
		},
		{
			category: "Nutrition",
			icon: Apple,
			suggestions: [
				{ title: "Balanced Breakfast", desc: "Oats, fruits, and protein-rich foods", freq: "Daily" },
				{ title: "Meal Planning", desc: "Pre-plan meals to avoid unhealthy choices", freq: "Weekly" },
				{ title: "Water Intake", desc: "Drink 2-3 liters of water daily", freq: "Daily" },
			],
		},
		{
			category: "Mindfulness",
			icon: Wind,
			suggestions: [
				{ title: "Meditation", desc: "10 mins of guided meditation", freq: "Daily" },
				{ title: "Deep Breathing", desc: "5-minute breathing exercises", freq: "3x/day" },
				{ title: "Journaling", desc: "Reflect on your day", freq: "Daily" },
			],
		},
	];

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-3xl font-bold">Lifestyle & Diet Recommendations</h1>
				<p className="text-slate-600 dark:text-slate-400 mt-2">
					Personalized recommendations for exercise, nutrition, and wellness based on your health profile.
				</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{recommendations.map((rec) => (
					<Card key={rec.category} className="border-slate-200 dark:border-slate-800">
						<CardHeader>
							<CardTitle className="flex items-center gap-2">
								<rec.icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
								{rec.category}
							</CardTitle>
						</CardHeader>
						<CardContent className="space-y-4">
							{rec.suggestions.map((sugg, idx) => (
								<div
									key={idx}
									className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800"
								>
									<div className="flex items-start gap-3">
										<CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
										<div className="flex-1">
											<h4 className="font-semibold">{sugg.title}</h4>
											<p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{sugg.desc}</p>
											<p className="text-xs text-slate-500 mt-2">
												<strong>Frequency:</strong> {sugg.freq}
											</p>
										</div>
									</div>
								</div>
							))}
						</CardContent>
					</Card>
				))}
			</div>

			{/* Quick Tips */}
			<Card className="border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20">
				<CardHeader>
					<CardTitle className="flex items-center gap-2">
						<Zap className="h-5 w-5 text-blue-600 dark:text-blue-400" />
						Quick Health Tips
					</CardTitle>
				</CardHeader>
				<CardContent className="space-y-2 text-sm text-blue-900 dark:text-blue-200">
					<p>✓ Get 7-8 hours of sleep every night</p>
					<p>✓ Reduce sugar and processed foods</p>
					<p>✓ Increase fruits and vegetables to 5 servings/day</p>
					<p>✓ Practice stress management techniques</p>
					<p>✓ Stay consistent with your exercise routine</p>
				</CardContent>
			</Card>
		</div>
	);
};

export default Lifestyle;
