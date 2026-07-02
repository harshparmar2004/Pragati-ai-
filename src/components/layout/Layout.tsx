import { Outlet, Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Bot, 
  LineChart, 
  Map as MapIcon, 
  Users, 
  Wallet, 
  FlaskConical,
  Search, 
  Bell 
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function Layout() {
  const location = useLocation();

  const navigation = [
    { name: "Overview", href: "/", icon: LayoutDashboard },
    { name: "AI Copilot", href: "/copilot", icon: Bot },
    { name: "Intelligence Center", href: "/recommendations", icon: LineChart },
    { name: "Constituency Map", href: "/map", icon: MapIcon },
    { name: "Citizen Intelligence", href: "/portal", icon: Users },
    { name: "Budget Optimizer", href: "/budget", icon: Wallet },
    { name: "Scenario Simulator", href: "/simulator", icon: FlaskConical },
  ];

  return (
    <div className="flex h-screen w-full bg-[#f8f9fa] font-sans text-slate-800 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1a1c1e] text-white flex flex-col shrink-0">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center font-bold text-lg">J</div>
            <h1 className="text-lg font-semibold tracking-tight">JanVikas AI</h1>
          </div>
          <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest">Intelligence Platform</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href || (location.pathname === '/' && item.href === '/');
            return (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "flex items-center gap-3 text-sm transition-colors cursor-pointer p-2 rounded-md",
                  isActive
                    ? "bg-orange-500/10 text-orange-400 font-medium border-l-4 border-orange-500"
                    : "text-slate-400 hover:text-white"
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 mt-auto">
          <div className="bg-slate-800/50 rounded-lg p-3 border border-white/5">
            <p className="text-[10px] text-slate-500 mb-2 uppercase">Gemini Engine Status</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-mono text-slate-300">v1.5-pro connected</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-4">
            <span className="text-xs bg-slate-100 px-3 py-1 rounded-full text-slate-600 font-medium">Constituency: Nagpur North-East</span>
            <span className="text-xs text-slate-400 italic">Last synced: Just now</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:text-slate-700 transition-colors">
              <Search className="w-4 h-4" />
            </button>
            <button className="p-2 text-slate-500 hover:text-slate-700 transition-colors">
              <Bell className="w-4 h-4" />
            </button>
            <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300"></div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8 space-y-6 overflow-y-auto flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
