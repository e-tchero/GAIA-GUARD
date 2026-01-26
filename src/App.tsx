import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import SimulationStudio from "@/pages/SimulationStudio";
import AlertsHub from "@/pages/AlertsHub";
import VizEngine from "@/pages/VizEngine";
import Dashboard from "@/pages/Dashboard";

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/simulate" element={<SimulationStudio />} />
          <Route path="/alerts" element={<AlertsHub />} />
          <Route path="/visualize" element={<VizEngine />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Layout>
    </Router>
  );
}
