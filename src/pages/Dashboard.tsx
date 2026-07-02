import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { db } from "@/src/db/firebase";
import { collection, query, orderBy, limit, onSnapshot } from "firebase/firestore";
import { CitizenSubmission } from "@/src/types";
import { 
  AlertCircle, 
  CheckCircle2, 
  MapPin, 
  Activity, 
  TrendingUp,
  Droplets,
  Lightbulb,
  Stethoscope,
  BookOpen,
  Wand2,
  AlertTriangle,
  CheckCircle
} from "lucide-react";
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

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Welcome Section - Intelligence First */}
      <div className="space-y-4">
        <h2 className="text-3xl font-light text-slate-800 tracking-tight">
          Good Morning, <span className="font-medium text-slate-900">MP Sharma</span>.
        </h2>
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex gap-4 items-start">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center shrink-0">
              <Wand2 className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-lg text-slate-700 leading-relaxed">
                Gemini has analyzed <span className="font-semibold text-slate-900">14,245 citizen submissions</span>, 
                government datasets, development plans, and infrastructure updates overnight. 
                Today's most important findings are below.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Critical */}
        <div className="bg-white rounded-2xl border border-red-100 shadow-sm p-6 flex flex-col relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute top-0 left-0 w-full h-1 bg-red-500" />
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <span className="text-sm font-bold text-red-700 uppercase tracking-wider">Critical</span>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-2 leading-tight">Road demand increased by 24% across Ward 7.</h3>
          <p className="text-sm text-slate-600 mb-6 flex-1">Accident hotspots identified near Mankapur junction.</p>
          <button className="text-sm font-semibold text-red-600 hover:text-red-700 flex items-center transition-colors">
            View Details <span className="ml-1">→</span>
          </button>
        </div>

        {/* Emerging */}
        <div className="bg-white rounded-2xl border border-orange-100 shadow-sm p-6 flex flex-col relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute top-0 left-0 w-full h-1 bg-orange-500" />
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
              <Activity className="w-4 h-4" />
            </div>
            <span className="text-sm font-bold text-orange-700 uppercase tracking-wider">Emerging</span>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-2 leading-tight">Water scarcity predicted in three villages next month.</h3>
          <p className="text-sm text-slate-600 mb-6 flex-1">Groundwater depletion patterns match historical summer data.</p>
          <button className="text-sm font-semibold text-orange-600 hover:text-orange-700 flex items-center transition-colors">
            Simulate Solutions <span className="ml-1">→</span>
          </button>
        </div>

        {/* Opportunity */}
        <div className="bg-white rounded-2xl border border-green-100 shadow-sm p-6 flex flex-col relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute top-0 left-0 w-full h-1 bg-green-500" />
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
              <CheckCircle className="w-4 h-4" />
            </div>
            <span className="text-sm font-bold text-green-700 uppercase tracking-wider">Opportunity</span>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-2 leading-tight">Upgrade School Cluster B.</h3>
          <p className="text-sm text-slate-600 mb-6 flex-1">Highest citizen impact within current budget allocations.</p>
          <button className="text-sm font-semibold text-green-600 hover:text-green-700 flex items-center transition-colors">
            Approve Recommendation <span className="ml-1">→</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Constituency Health Score */}
        <div className="lg:col-span-1 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h3 className="text-sm font-bold text-slate-800 mb-4">Constituency Health Score</h3>
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
            <div className="w-20 h-20 rounded-full border-4 border-orange-500 flex items-center justify-center">
              <span className="text-3xl font-bold text-slate-800">74</span>
            </div>
            <div>
              <p className="text-sm text-slate-500">Overall Development Score</p>
              <p className="text-[10px] text-green-600 font-bold mt-1">+2.4 from last quarter</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-slate-400" /><span className="text-sm text-slate-700">Roads</span></div>
              <span className="text-sm font-bold text-slate-800">62</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-1.5"><div className="bg-orange-500 h-1.5 rounded-full" style={{width: '62%'}}></div></div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><Stethoscope className="w-4 h-4 text-slate-400" /><span className="text-sm text-slate-700">Healthcare</span></div>
              <span className="text-sm font-bold text-slate-800">78</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-1.5"><div className="bg-green-500 h-1.5 rounded-full" style={{width: '78%'}}></div></div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><BookOpen className="w-4 h-4 text-slate-400" /><span className="text-sm text-slate-700">Education</span></div>
              <span className="text-sm font-bold text-slate-800">83</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-1.5"><div className="bg-green-500 h-1.5 rounded-full" style={{width: '83%'}}></div></div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><Droplets className="w-4 h-4 text-slate-400" /><span className="text-sm text-slate-700">Water</span></div>
              <span className="text-sm font-bold text-slate-800">59</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-1.5"><div className="bg-red-500 h-1.5 rounded-full" style={{width: '59%'}}></div></div>
          </div>
        </div>

        {/* Digital Twin Map Placeholder */}
        <div className="lg:col-span-2 bg-slate-200 rounded-2xl relative overflow-hidden border border-slate-300 min-h-[400px]">
          <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(#64748b 0.5px, transparent 0.5px)', backgroundSize: '16px 16px' }}></div>
          <div className="absolute top-1/3 left-1/4 w-32 h-32 bg-red-500/30 blur-3xl rounded-full"></div>
          <div className="absolute bottom-1/4 right-1/3 w-48 h-48 bg-orange-500/20 blur-3xl rounded-full"></div>
          
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur p-4 rounded-xl shadow-sm z-10 w-64 border border-slate-200">
            <h4 className="text-sm font-bold mb-1">Digital Twin</h4>
            <p className="text-[10px] text-slate-500 mb-3">Live constituency mapping</p>
            <div className="space-y-2 text-[10px]">
              <div className="flex justify-between items-center"><span className="text-slate-600">Active Hotspots</span><span className="font-bold">12</span></div>
              <div className="flex justify-between items-center"><span className="text-slate-600">Ongoing Projects</span><span className="font-bold">34</span></div>
              <div className="flex justify-between items-center"><span className="text-slate-600">Predicted Issues</span><span className="font-bold text-orange-600">5</span></div>
            </div>
          </div>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 font-medium bg-slate-100/50 backdrop-blur-sm z-0">
             <MapPin className="h-8 w-8 mb-2 opacity-50 text-slate-400" />
             <span className="text-sm">Interactive Map</span>
             <span className="text-xs text-slate-400 mt-1">Requires Google Maps configuration</span>
          </div>
        </div>
      </div>

      {/* Recent AI Activity & KPIs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col">
          <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4 text-orange-500" /> Recent AI Activity
          </h3>
          <div className="space-y-4 flex-1">
            <div className="flex gap-3 items-start">
              <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0" />
              <div>
                <p className="text-sm text-slate-800 font-medium">Gemini detected 3 new issue clusters.</p>
                <p className="text-xs text-slate-500 mt-0.5">2 mins ago</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0" />
              <div>
                <p className="text-sm text-slate-800 font-medium">Budget optimization completed.</p>
                <p className="text-xs text-slate-500 mt-0.5">15 mins ago</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
              <div>
                <p className="text-sm text-slate-800 font-medium">Flood risk increased in Zone 4.</p>
                <p className="text-xs text-slate-500 mt-0.5">1 hour ago</p>
              </div>
            </div>
             <div className="flex gap-3 items-start">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
              <div>
                <p className="text-sm text-slate-800 font-medium">School demand rising consistently over 30 days.</p>
                <p className="text-xs text-slate-500 mt-0.5">2 hours ago</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
            <p className="text-xs text-slate-500 mb-1">Total Submissions</p>
            <h3 className="text-3xl font-bold text-slate-800">14,245</h3>
            <p className="text-[10px] text-green-600 font-medium mt-2">+12% vs last month</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
            <p className="text-xs text-slate-500 mb-1">AI Confidence</p>
            <h3 className="text-3xl font-bold text-slate-800">96.4%</h3>
            <p className="text-[10px] text-slate-400 mt-2">Decision accuracy</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
            <p className="text-xs text-slate-500 mb-1">Active Clusters</p>
            <h3 className="text-3xl font-bold text-slate-800">42</h3>
            <p className="text-[10px] text-slate-400 mt-2">Awaiting MP action</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
            <p className="text-xs text-slate-500 mb-1">Budget Utilized</p>
            <h3 className="text-3xl font-bold text-slate-800">34%</h3>
            <p className="text-[10px] text-slate-400 mt-2">₹6.4 Cr allocated</p>
          </div>
        </div>
      </div>
    </div>
  );
}
