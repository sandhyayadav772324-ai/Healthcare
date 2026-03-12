import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, FileText, AlertCircle, CheckCircle, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const MedicalReports = () => {
  const { toast } = useToast();
  const [uploadedReports, setUploadedReports] = useState([
    {
      id: 1,
      name: "Blood Test Report - March 2026",
      date: "2026-03-10",
      status: "Analyzed",
      values: [
        { name: "Hemoglobin", value: "13.5 g/dL", normal: "12-17 g/dL", status: "normal" },
        { name: "Blood Sugar", value: "125 mg/dL", normal: "70-100 mg/dL", status: "high" },
        { name: "Cholesterol", value: "210 mg/dL", normal: "<200 mg/dL", status: "high" },
        { name: "HDL", value: "48 mg/dL", normal: ">40 mg/dL", status: "normal" },
      ]
    },
    {
      id: 2,
      name: "Thyroid Panel - March 2026",
      date: "2026-03-05",
      status: "Analyzed",
      values: [
        { name: "TSH", value: "2.5 mIU/L", normal: "0.4-4.0 mIU/L", status: "normal" },
        { name: "T3", value: "4.2 pmol/L", normal: "3.1-6.8 pmol/L", status: "normal" },
        { name: "T4", value: "15 pmol/L", normal: "10-20 pmol/L", status: "normal" },
      ]
    }
  ]);

  const [selectedReport, setSelectedReport] = useState<any>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      toast({
        title: "Report Uploaded",
        description: `${file.name} has been uploaded and is being analyzed.`,
      });

      const newReport = {
        id: uploadedReports.length + 1,
        name: file.name,
        date: new Date().toISOString().split('T')[0],
        status: "Analyzing...",
        values: []
      };

      setTimeout(() => {
        newReport.status = "Analyzed";
        newReport.values = [
          { name: "Glucose", value: "110 mg/dL", normal: "70-100 mg/dL", status: "high" },
          { name: "Blood Pressure", value: "130/85 mmHg", normal: "<120/80 mmHg", status: "high" },
        ];
        setUploadedReports(prev => [newReport, ...prev]);
        toast({
          title: "Analysis Complete",
          description: "Your report has been analyzed. Click to view details.",
        });
      }, 2000);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Medical Reports</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Upload and analyze your medical test reports. We'll highlight abnormal values and provide insights.
        </p>
      </div>

      {/* Upload Section */}
      <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-br from-blue-50 to-emerald-50 dark:from-slate-800 dark:to-slate-900">
        <CardContent className="p-8">
          <label className="flex flex-col items-center justify-center gap-4 cursor-pointer">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center shadow-lg">
              <Upload className="h-8 w-8 text-white" />
            </div>
            <div className="text-center">
              <p className="font-semibold text-lg">Upload Medical Report</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">PDF or image file (PNG, JPG)</p>
            </div>
            <input
              type="file"
              accept=".pdf,.png,.jpg,.jpeg"
              onChange={handleFileUpload}
              className="hidden"
            />
            <Button className="bg-gradient-to-r from-blue-500 to-emerald-500 text-white hover:opacity-90">
              Choose File
            </Button>
          </label>
        </CardContent>
      </Card>

      {/* Uploaded Reports */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Your Reports</h2>

        {uploadedReports.length === 0 ? (
          <Card className="border-slate-200 dark:border-slate-800">
            <CardContent className="text-center py-8">
              <FileText className="h-12 w-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
              <p className="text-slate-600 dark:text-slate-400">No reports uploaded yet</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {uploadedReports.map((report) => (
              <Card
                key={report.id}
                className="border-slate-200 dark:border-slate-800 cursor-pointer hover:shadow-lg transition-all"
                onClick={() => setSelectedReport(selectedReport?.id === report.id ? null : report)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                        <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{report.name}</h3>
                        <p className="text-sm text-slate-500">{report.date}</p>
                      </div>
                    </div>
                    <span className="text-sm px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full font-medium">
                      {report.status}
                    </span>
                  </div>

                  {selectedReport?.id === report.id && report.values.length > 0 && (
                    <div className="mt-6 space-y-3 border-t border-slate-200 dark:border-slate-800 pt-6">
                      <p className="font-semibold text-sm mb-4">Test Values:</p>
                      {report.values.map((value, idx) => (
                        <div
                          key={idx}
                          className={`p-4 rounded-lg border ${
                            value.status === "high"
                              ? "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
                              : "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
                          }`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              {value.status === "high" ? (
                                <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                              ) : (
                                <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                              )}
                              <span className="font-semibold">{value.name}</span>
                            </div>
                            <span className={`font-bold ${
                              value.status === "high"
                                ? "text-red-600 dark:text-red-400"
                                : "text-green-600 dark:text-green-400"
                            }`}>
                              {value.value}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            Normal range: {value.normal}
                          </p>
                          {value.status === "high" && (
                            <p className="text-sm mt-2 text-red-700 dark:text-red-300">
                              ⚠️ This value is outside the normal range. Please consult with your doctor.
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* AI Insights */}
      <Card className="border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            AI Insights
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-amber-900 dark:text-amber-200">
          <p>• Blood sugar levels are elevated. Consider reducing sugar intake and increasing physical activity.</p>
          <p>• Cholesterol levels are slightly high. Regular cardio exercise and a balanced diet can help.</p>
          <p>• Thyroid function is normal. Continue regular monitoring.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default MedicalReports;
