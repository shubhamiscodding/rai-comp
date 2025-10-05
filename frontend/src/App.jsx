import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Corrected Imports
import LandingPage from './components/LandingPage.jsx';
import ResumeBuilderStartPage from './pages/ResumeBuilderStartPage.jsx';
import ResumeBuilderEditorPage from './pages/ResumeBuilderEditorPage.jsx';
import CareerRoadmapPage from './pages/CareerRoadmapPage.jsx';
import ResumeAnalyzerPage from './pages/ResumeAnalyzerPage.jsx';
import CoverLetterPage from './pages/CoverLetterPage.jsx';
// 1. Added the missing import for DashboardLayout
import DashboardLayout from './layouts/DashboardLayout.jsx';

// A simple dashboard placeholder component
const DashboardPage = () => (
    <div className="text-center">
        <h1 className="text-4xl font-bold">Welcome to your Dashboard!</h1>
        <p className="text-gray-600 mt-2">Select a tool from the sidebar to get started.</p>
    </div>
);


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      {/* Resume Builder Routes */}
      <Route path="/resume-builder" element={<ResumeBuilderStartPage />} />
      <Route path="/resume-builder/create" element={<ResumeBuilderEditorPage />} />

      {/* Other main routes */}
      <Route path="/career-roadmap" element={<CareerRoadmapPage />} />
      <Route path="/resume-analyzer" element={<ResumeAnalyzerPage />} />
      <Route path="/cover-letter" element={<CoverLetterPage />} />
      
      {/* The main dashboard route */}
      <Route path="/dashboard" element={<DashboardLayout><DashboardPage /></DashboardLayout>} />
    </Routes>
  );
}

