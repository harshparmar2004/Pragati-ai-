import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Map, AdvancedMarker } from "@vis.gl/react-google-maps";
import { db } from "@/src/db/firebase";
import { collection, query, orderBy, limit, onSnapshot } from "firebase/firestore";
import { CitizenSubmission } from "@/src/types";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";
import { AlertCircle, FileText, CheckCircle2, Clock, MapPin, Activity, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const [submissions, setSubmissions] = useState<CitizenSubmission[]>([]);

  useEffect(() => {
    const q = query(collection(db, "submissions"), orderBy("timestamp", "desc"), limit(10));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data: CitizenSubmission[] = [];
      snapshot.forEach((doc) => {
        data.push(doc.data() as CitizenSubmission);
      });
      setSubmissions(data);
    });

    return () => unsubscribe();
  }, []);

  const chartData = [
    { name: "Road", requests: 420 },
    { name: "Water", requests: 310 },
    { name: "Electricity", requests: 150 },
    { name: "Healthcare", requests: 280 },
    { name: "Education", requests: 190 },
  ];

  return (
    <div className="space-y-6">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs text-slate-500 mb-1 flex justify-between items-center">
            Total Submissions
            <FileText className="w-3.5 h-3.5 text-slate-400" />
          </p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-bold">14,245</h3>
            <span className="text-green-500 text-xs">+12%</span>
          </div>
          <p className="text-[10px] text-slate-400 mt-2">Multimodal feedback analyzed</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs text-slate-500 mb-1 flex justify-between items-center">
            Active Hotspots
            <AlertCircle className="w-3.5 h-3.5 text-slate-400" />
          </p>
          <h3 className="text-2xl font-bold text-orange-600">42</h3>
          <p className="text-[10px] text-slate-400 mt-2">Urgent clusters detected</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs text-slate-500 mb-1 flex justify-between items-center">
            Priority Accuracy
            <CheckCircle2 className="w-3.5 h-3.5 text-slate-400" />
          </p>
          <h3 className="text-2xl font-bold text-blue-600">96.4%</h3>
          <p className="text-[10px] text-slate-400 mt-2">AI Model confidence score</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs text-slate-500 mb-1 flex justify-between items-center">
            Pending Clusters
            <Clock className="w-3.5 h-3.5 text-slate-400" />
          </p>
          <h3 className="text-2xl font-bold text-slate-800">45</h3>
          <p className="text-[10px] text-slate-400 mt-2">Awaiting MP action</p>
        </div>
      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[340px]">
        {/* Heatmap Area */}
        <div className="lg:col-span-2 bg-slate-200 rounded-2xl relative overflow-hidden border border-slate-300">
          <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(#64748b 0.5px, transparent 0.5px)', backgroundSize: '16px 16px' }}></div>
          <div className="absolute top-1/3 left-1/4 w-32 h-32 bg-red-500/30 blur-3xl rounded-full"></div>
          <div className="absolute bottom-1/4 right-1/3 w-48 h-48 bg-orange-500/20 blur-3xl rounded-full"></div>
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur p-3 rounded-lg shadow-sm z-10">
            <h4 className="text-xs font-bold uppercase mb-2">Impact Heatmap</h4>
            <div className="flex items-center gap-4 text-[10px]">
              <div className="flex items-center gap-1"><span className="w-2 h-2 bg-red-500 rounded-full"></span> Critical</div>
              <div className="flex items-center gap-1"><span className="w-2 h-2 bg-orange-500 rounded-full"></span> Moderate</div>
              <div className="flex items-center gap-1"><span className="w-2 h-2 bg-yellow-500 rounded-full"></span> Low</div>
            </div>
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 font-medium bg-slate-100/50 backdrop-blur-sm z-0">
             <MapPin className="h-8 w-8 mb-2 opacity-50 text-slate-400" />
             <span className="text-sm">Interactive Map requires API Key</span>
          </div>
        </div>

        {/* High Priority Recommendations / Chart */}
        <div className="bg-white rounded-2xl border border-slate-200 flex flex-col shadow-sm">
          <div className="p-4 border-b border-slate-100">
            <h4 className="text-sm font-bold flex items-center gap-2">
              <span className="text-blue-500">✧</span> AI Priority Queue
            </h4>
          </div>
          <div className="flex-1 overflow-hidden p-3 space-y-3 overflow-y-auto">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex justify-between items-start">
                <h5 className="text-xs font-bold">Mankapur Bridge Repair</h5>
                <span className="bg-red-100 text-red-700 text-[10px] px-2 py-0.5 rounded font-bold">94.2 Score</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">7.4k citizens affected • No repairs in 8yrs</p>
              <div className="mt-2 flex gap-1">
                <span className="text-[9px] bg-white border border-slate-200 rounded px-1.5 py-0.5 text-slate-600">Infrastructure</span>
                <span className="text-[9px] bg-white border border-slate-200 rounded px-1.5 py-0.5 text-slate-600">Safety Risk</span>
              </div>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 opacity-80">
              <div className="flex justify-between items-start">
                <h5 className="text-xs font-bold">Kalmeshwar Water Line</h5>
                <span className="bg-orange-100 text-orange-700 text-[10px] px-2 py-0.5 rounded font-bold">88.7 Score</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">Low-income cluster • Critical scarcity detected</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 opacity-60">
              <div className="flex justify-between items-start">
                <h5 className="text-xs font-bold">Smart School Upgrades</h5>
                <span className="bg-blue-100 text-blue-700 text-[10px] px-2 py-0.5 rounded font-bold">82.1 Score</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">Vocational demand • 12 villages covered</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: AI Agents Monitoring & Live Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#1e293b] rounded-2xl p-6 text-white h-[220px] flex gap-8">
          <div className="w-1/3">
            <h4 className="text-sm font-bold mb-4 flex items-center gap-2">
              <span className="animate-pulse w-2 h-2 bg-blue-400 rounded-full"></span>
              Active AI Agents
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between text-[11px] items-center">
                <span className="text-slate-400">Citizen Understanding</span>
                <span className="text-blue-400">Processing...</span>
              </div>
              <div className="flex justify-between text-[11px] items-center">
                <span className="text-slate-400">Issue Clustering</span>
                <span className="text-green-400">Idle (Synced)</span>
              </div>
              <div className="flex justify-between text-[11px] items-center">
                <span className="text-slate-400">Budget Optimizer</span>
                <span className="text-blue-400">Recalculating...</span>
              </div>
            </div>
          </div>
          <div className="flex-1 bg-black/20 rounded-xl p-4 font-mono text-[10px] overflow-hidden leading-relaxed">
            <p className="text-green-400 mb-1">[AI ENGINE] Processing Multimodal Input #4928...</p>
            <p className="text-slate-400">IMAGE DETECTED: Cracked bridge support pillar.</p>
            <p className="text-slate-400">URGENCY ESTIMATED: 9.2/10 (Safety Hazard).</p>
            <p className="text-slate-400">SPATIAL SYNC: Cross-referencing 2024 plan...</p>
            <p className="text-yellow-400">GAP FOUND: Project not in current government list.</p>
            <p className="text-green-400">PRIORITY SCORE UPDATED -&gt; 94.2.</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 flex flex-col shadow-sm h-[220px]">
           <div className="p-4 border-b border-slate-100 flex justify-between items-center">
            <h4 className="text-sm font-bold flex items-center gap-2">
               <Activity className="w-4 h-4 text-slate-400" /> Live Feed
            </h4>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            {submissions.length === 0 ? (
              <p className="text-slate-400 text-xs text-center py-8">No recent submissions found.</p>
            ) : (
              <div className="space-y-2 p-2">
                {submissions.map((sub, i) => (
                  <div key={sub.id || i} className="p-3 bg-slate-50 rounded-lg border border-slate-100 flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-slate-800">{sub.category}</span>
                        <span className="text-[10px] text-slate-500 bg-white border border-slate-200 px-1.5 py-0.5 rounded">{sub.location}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 line-clamp-1">{sub.summary}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className={cn(
                        "text-[9px] px-1.5 py-0.5 rounded font-bold",
                        sub.urgency === "Critical" ? "bg-red-100 text-red-700" :
                        sub.urgency === "High" ? "bg-orange-100 text-orange-700" :
                        "bg-slate-200 text-slate-700"
                      )}>
                        {sub.urgency}
                      </span>
                      <span className="text-[9px] text-slate-400">
                        {new Date(sub.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
