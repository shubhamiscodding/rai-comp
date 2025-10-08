import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import all your page components
import LandingPage from './components/LandingPage.jsx';
import ResumeBuilderEditorPage from './pages/ResumeBuilderEditorPage.jsx';
import CareerRoadmapPage from './pages/CareerRoadmapPage.jsx';
import ResumeAnalyzerPage from './pages/ResumeAnalyzerPage.jsx';
import CoverLetterPage from './pages/CoverLetterPage.jsx';
// Import the new results page
import ResumeAnalysisResultPage from './pages/ResumeAnalysisResultPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/dashboard" element={<ResumeBuilderEditorPage />} />
      <Route path="/resume-builder" element={<ResumeBuilderEditorPage />} />
      <Route path="/career-roadmap" element={<CareerRoadmapPage />} />      
      <Route path="/resume-analyzer" element={<ResumeAnalyzerPage />} />
      <Route path="/resume-analyzer/results" element={<ResumeAnalysisResultPage />} />      
      <Route path="/cover-letter" element={<CoverLetterPage />} />
    </Routes>
  );
}

