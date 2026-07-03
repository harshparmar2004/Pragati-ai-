import { Wand2, AlertTriangle, Activity, CheckCircle } from "lucide-react";

export default function DashboardAI() {
  return (
    <div className="space-y-8">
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
    </div>
  );
}
