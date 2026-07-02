import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Wand2, ArrowRight, ShieldCheck } from "lucide-react";
import { ProjectRecommendation } from "@/src/types";

const MOCK_CLUSTERS = [
  { id: "c1", category: "Road", submissionsCount: 142, urgencyScore: 85, location: "North District" },
  { id: "c2", category: "Water", submissionsCount: 89, urgencyScore: 92, location: "South Village" },
  { id: "c3", category: "Healthcare", submissionsCount: 56, urgencyScore: 78, location: "East Zone" }
];

export default function Recommendations() {
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<ProjectRecommendation[]>([]);

  const generateRecommendations = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/generate-recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clusters: MOCK_CLUSTERS }),
      });
      const data = await res.json();
      if (Array.isArray(data)) {
        setRecommendations(data);
      }
    } catch (error) {
      console.error("Failed to generate recommendations", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Priority Recommendation Engine</h2>
          <p className="text-sm text-slate-500 mt-1 max-w-xl">
            AI-driven project proposals based on citizen demand, infrastructure gaps, and urgency calculations.
          </p>
        </div>
        <Button onClick={generateRecommendations} disabled={loading} className="bg-blue-600 hover:bg-blue-700 text-white h-11 px-6 shadow-sm whitespace-nowrap">
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
          Run Priority Engine
        </Button>
      </div>

      {recommendations.length > 0 ? (
        <div className="space-y-6">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="col-span-3 bg-blue-50 border border-blue-100 rounded-2xl p-6 shadow-sm flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-xl shrink-0">
                <ShieldCheck className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-800">Explainable AI Recommendations</h3>
                <p className="text-xs text-slate-600 mt-1">
                  These recommendations are synthesized using Gemini 1.5 Pro from {MOCK_CLUSTERS.reduce((acc, c) => acc + c.submissionsCount, 0)} recent citizen submissions.
                </p>
              </div>
            </div>

            {recommendations.map((rec, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 flex flex-col shadow-sm relative overflow-hidden transition-all hover:shadow-md hover:border-slate-300">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500" />
                <div className="p-5 border-b border-slate-100">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                      {rec.type}
                    </span>
                    <div className="flex flex-col items-end">
                      <span className="text-2xl font-bold text-blue-600 leading-none">{rec.priorityScore}</span>
                      <span className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold mt-1">Score</span>
                    </div>
                  </div>
                  <h4 className="text-base font-bold text-slate-800 leading-tight">{rec.title}</h4>
                </div>
                <div className="flex-1 p-5 space-y-4">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">Why (Explainable AI)</span>
                    <p className="text-xs text-slate-600 leading-relaxed">{rec.reason}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <div>
                      <span className="text-[9px] text-slate-500 uppercase block font-semibold mb-0.5">Impact</span>
                      <span className="text-xs font-bold text-slate-800">{rec.expectedBeneficiaries?.toLocaleString()} people</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-500 uppercase block font-semibold mb-0.5">Est. Cost</span>
                      <span className="text-xs font-bold text-green-600">₹{rec.estimatedCost?.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2">Evidence</span>
                    <ul className="space-y-1.5">
                      {rec.evidence?.map((ev, j) => (
                         <li key={j} className="text-[11px] text-slate-600 flex items-start">
                           <span className="mr-2 mt-1 w-1 h-1 rounded-full bg-blue-400 flex-shrink-0" />
                           {ev}
                         </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="p-4 border-t border-slate-100 bg-slate-50/50">
                  <button className="w-full text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center justify-center gap-1 py-1 transition-colors">
                    Review Proposal <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="h-[300px] border border-dashed border-slate-300 rounded-2xl flex items-center justify-center flex-col text-slate-400 p-8 text-center bg-slate-50">
          <div className="w-16 h-16 bg-white shadow-sm rounded-full flex items-center justify-center mb-4">
            <Wand2 className="h-6 w-6 text-slate-400" />
          </div>
          <h3 className="text-sm font-bold text-slate-700">Ready to Analyze</h3>
          <p className="max-w-sm mt-1 text-xs text-slate-500">Click "Run Priority Engine" to process the latest issue clusters and generate actionable recommendations.</p>
        </div>
      )}
    </div>
  );
}
