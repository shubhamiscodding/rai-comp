import React from 'react';
import { Routes, Route } from 'react-router-dom';

import LandingPage from '../components/LandingPage.jsx';
import ResumeBuilderStartPage from './ResumeBuilderStartPage.jsx';
import ResumeBuilderEditorPage from './ResumeBuilderPage.jsx';
// 1. Import the new pages
import CareerRoadmapPage from './CareerRoadmapPage.jsx';
import ResumeAnalyzerPage from './ResumeAnalyzerPage.jsx';
import CoverLetterPage from './CoverLetterPage.jsx';

import DashboardLayout from '../layouts/DashboardLayout.jsx';

// A simple dashboard placeholder
const DashboardPage = () => <h1 className="text-4xl font-bold">Welcome to your Dashboard!</h1>;


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      {/* Resume Builder Routes */}
      <Route path="/resume-builder" element={<ResumeBuilderStartPage />} />
      <Route path="/resume-builder/create" element={<ResumeBuilderEditorPage />} />

      {/* 2. Add the new routes */}
      <Route path="/career-roadmap" element={<CareerRoadmapPage />} />
      <Route path="/resume-analyzer" element={<ResumeAnalyzerPage />} />
      <Route path="/cover-letter" element={<CoverLetterPage />} />
      
      {/* A placeholder for the main dashboard link */}
      <Route path="/dashboard" element={<DashboardLayout><DashboardPage /></DashboardLayout>} />

    </Routes>
  );
}
