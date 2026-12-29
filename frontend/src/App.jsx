import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./styles/tokens.css";
import DashboardLayout from "./layouts/DashboardLayout";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import PromptScanner from "./pages/PromptScanner";
import BehaviourAnalysis from "./pages/BehaviourAnalysis";
import ModelPerformance from "./pages/ModelPerformance";
import Research from "./pages/Research";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/scanner" element={<PromptScanner />} />
          <Route path="/behaviour" element={<BehaviourAnalysis />} />
          <Route path="/performance" element={<ModelPerformance />} />
          <Route path="/research" element={<Research />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
