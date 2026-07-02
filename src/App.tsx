import { Routes, Route, BrowserRouter } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import CitizenPortal from "./pages/CitizenPortal";
import Recommendations from "./pages/Recommendations";
import Copilot from "./pages/Copilot";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function App() {
  return (
    <TooltipProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="portal" element={<CitizenPortal />} />
            <Route path="recommendations" element={<Recommendations />} />
            <Route path="copilot" element={<Copilot />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  );
}
