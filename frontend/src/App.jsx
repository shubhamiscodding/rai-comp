// src/App.jsx

import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import your page components
import LandingPage from './components/LandingPage.jsx';
import ResumeBuilderPage from './pages/ResumeBuilderPage.jsx';
import ResumeBuilderStartPage from './pages/ResumeBuilderStartPage.jsx';

export default function App() {
  return (
    <Routes>
      {/* The Landing Page will show at the root URL "/" */}
      <Route path="/" element={<LandingPage />} />

      <Route path="/resume-builder" element={<ResumeBuilderStartPage />} />

      {/* The Resume Builder will show at "/resume-builder" */}
      <Route path="/resume-builder/create" element={<ResumeBuilderPage />} />

      {/* You can add more routes for other pages here in the future */}
      {/* Example: <Route path="/cover-letter" element={<CoverLetterPage />} /> */}
    </Routes>
  );
}