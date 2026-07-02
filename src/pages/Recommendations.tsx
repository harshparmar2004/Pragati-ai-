import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Wand2, ArrowRight, ShieldCheck, AlertCircle, PlaySquare } from "lucide-react";
import { ProjectRecommendation } from "@/src/types";

const MOCK_CLUSTERS = [
  { id: "c1", category: "Road", submissionsCount: 142, urgencyScore: 85, location: "North District" },
  { id: "c2", category: "Water", submissionsCount: 89, urgencyScore: 92, location: "South Village" },
  { id: "c3", category: "Healthcare", submissionsCount: 56, urgencyScore: 78, location: "East Zone" }
];

export default function Recommendations() {
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<ProjectRecommendation[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const generateRecommendations = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/generate-recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clusters: MOCK_CLUSTERS }),
      });
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Failed to generate recommendations");
      }
      
      if (Array.isArray(data)) {
        setRecommendations(data);
      }
    } catch (error: any) {
      console.error("Failed to generate recommendations", error);
      setErrorMsg(error.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Intelligence Center</h2>
          <p className="text-sm text-slate-500 mt-2 max-w-2xl leading-relaxed">
            AI-driven executive decisions based on citizen demand, infrastructure gaps, and urgency calculations. 
            Review, simulate, or approve projects directly.
          </p>
        </div>
        <Button onClick={generateRecommendations} disabled={loading} className="bg-orange-600 hover:bg-orange-700 text-white h-12 px-8 shadow-sm whitespace-nowrap rounded-xl font-semibold">
          {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Wand2 className="mr-2 h-5 w-5" />}
          Run Priority Engine
        </Button>
      </div>

      {errorMsg && (
        <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-sm font-medium flex gap-3 items-start border border-red-100 shadow-sm">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <p>{errorMsg}</p>
        </div>
      )}

      {recommendations.length > 0 ? (
        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 shadow-sm flex items-center gap-4">
            <div className="p-2 bg-blue-100 rounded-lg shrink-0">
              <ShieldCheck className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-slate-600 font-medium">
                These recommendations are synthesized using <span className="font-bold text-slate-800">Gemini 1.5 Pro</span> from {MOCK_CLUSTERS.reduce((acc, c) => acc + c.submissionsCount, 0)} recent citizen submissions.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recommendations.map((rec, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 flex flex-col shadow-sm relative overflow-hidden transition-all hover:shadow-md">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 to-red-500" />
                <div className="p-6 border-b border-slate-100">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded-md font-bold uppercase tracking-wider">
                      {rec.type}
                    </span>
                    <div className="flex flex-col items-end">
                      <span className="text-3xl font-bold text-orange-600 leading-none">{rec.priorityScore}</span>
                      <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold mt-1">Priority Score</span>
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-slate-800 leading-tight mb-2">{rec.title}</h4>
                  
                  <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase block font-bold mb-0.5">Impact</span>
                      <span className="font-medium text-slate-800">{rec.expectedBeneficiaries?.toLocaleString()} citizens</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase block font-bold mb-0.5">Est. Budget</span>
                      <span className="font-medium text-green-600">₹{rec.estimatedCost?.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                <div className="flex-1 p-6 space-y-5 bg-slate-50">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2 flex items-center gap-1">
                      <Wand2 className="w-3 h-3 text-orange-500" /> Why AI Recommended
                    </span>
                    <p className="text-sm text-slate-700 leading-relaxed font-medium">{rec.reason}</p>
                  </div>
                  
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2">Evidence & Reasoning</span>
                    <ul className="space-y-2">
                      {rec.evidence?.map((ev, j) => (
                         <li key={j} className="text-xs text-slate-600 flex items-start leading-snug">
                           <span className="mr-2 mt-1 w-1.5 h-1.5 rounded-full bg-slate-300 flex-shrink-0" />
                           {ev}
                         </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                     <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2">Confidence Score</span>
                     <div className="flex items-center gap-3">
                       <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                         <div className="h-full bg-green-500" style={{ width: `${rec.confidence}%` }} />
                       </div>
                       <span className="text-xs font-bold text-slate-700">{rec.confidence}%</span>
                     </div>
                  </div>
                </div>
                <div className="p-4 border-t border-slate-100 bg-white grid grid-cols-2 gap-2">
                  <Button variant="outline" className="w-full text-xs font-semibold h-10 border-slate-200 text-slate-700 hover:bg-slate-50">
                    <PlaySquare className="w-4 h-4 mr-1.5" /> Simulate
                  </Button>
                  <Button className="w-full text-xs font-semibold h-10 bg-slate-900 text-white hover:bg-slate-800">
                    Approve <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="h-[400px] border border-dashed border-slate-300 rounded-2xl flex items-center justify-center flex-col text-slate-400 p-8 text-center bg-white shadow-sm">
          <div className="w-20 h-20 bg-slate-50 shadow-sm rounded-full flex items-center justify-center mb-6 border border-slate-100">
            <Wand2 className="h-8 w-8 text-orange-400" />
          </div>
          <h3 className="text-lg font-bold text-slate-700 mb-2">Ready for Analysis</h3>
          <p className="max-w-md text-sm text-slate-500 leading-relaxed">
            Click "Run Priority Engine" to process the latest issue clusters, analyze infrastructure data, and generate actionable executive decisions.
          </p>
        </div>
      )}
    </div>
  );
}
