import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import all your page components
import LandingPage from './components/LandingPage.jsx';
import ResumeBuilderStartPage from './pages/ResumeBuilderStartPage.jsx';
import ResumeBuilderEditorPage from './pages/ResumeBuilderEditorPage.jsx';
import CareerRoadmapPage from './pages/CareerRoadmapPage.jsx';
import ResumeAnalyzerPage from './pages/ResumeAnalyzerPage.jsx';
import CoverLetterPage from './pages/CoverLetterPage.jsx';
import HistoryPage from './pages/HistoryPage.jsx'; // 1. Import the new HistoryPage

export default function App() {
  return (
    <Routes>
      {/* --- Public Route --- */}
      <Route path="/" element={<LandingPage />} />

      {/* --- App Routes --- */}
      <Route path="/dashboard" element={<ResumeBuilderStartPage />} />
      <Route path="/resume-builder" element={<ResumeBuilderEditorPage />} />
      <Route path="/resume-builder/start" element={<ResumeBuilderStartPage />} />
      <Route path="/career-roadmap" element={<CareerRoadmapPage />} />
      <Route path="/resume-analyzer" element={<ResumeAnalyzerPage />} />
      <Route path="/cover-letter" element={<CoverLetterPage />} />
      
      {/* 2. Add the new route for the history page */}
      <Route path="/history" element={<HistoryPage />} />
    </Routes>
  );
}

