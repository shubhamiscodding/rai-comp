import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle, XCircle, Sparkles, RefreshCw } from 'lucide-react';

// Reusable UI Components
const ResultCard = ({ title, children, icon }) => (
  <div className="bg-white p-6 rounded-lg border border-gray-200">
    <div className="flex items-center mb-3">
      {icon}
      <h3 className="text-lg font-semibold text-gray-800 ml-2">{title}</h3>
    </div>
    <div className="text-gray-600 space-y-2">{children}</div>
  </div>
);

const KeywordBadge = ({ keyword }) => (
  <span className="inline-block bg-teal-50 text-teal-700 text-sm font-medium px-3 py-1 rounded-full">
    {keyword}
  </span>
);

export default function ResumeAnalysisResult() {
  const location = useLocation();
  const analysisResult = location.state?.analysisResult;

  // Handle case where user navigates directly to this page without data
  if (!analysisResult) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-700">No analysis data found.</h2>
        <p className="text-gray-500 mt-2">Please go back and analyze a resume first.</p>
        <Link to="/resume-analyzer">
          <button className="mt-6 bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition">
            Go to Analyzer
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800">Analysis Complete</h1>
        <p className="text-gray-500 mt-2">Here's your AI-powered feedback.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 flex flex-col items-center justify-center bg-white p-6 rounded-lg border border-gray-200">
          <p className="font-semibold text-gray-600 mb-2">Overall Score</p>
          <div className="relative w-40 h-40">
            <svg className="w-full h-full" viewBox="0 0 36 36">
              <path className="text-gray-200" strokeWidth="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path className="text-teal-500" strokeWidth="3" strokeDasharray={`${analysisResult.matchScore}, 100`} strokeLinecap="round" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            </svg>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl font-bold text-teal-600">
              {analysisResult.matchScore}%
            </div>
          </div>
          <p className="text-center text-gray-500 mt-3 text-sm">This score reflects the quality and structure of your resume.</p>
        </div>
        <div className="md:col-span-2 space-y-6">
          <ResultCard title="Strengths" icon={<CheckCircle className="text-green-500" />}>
            <ul className="list-disc list-inside">{analysisResult.strengths.map((item, i) => <li key={i}>{item}</li>)}</ul>
          </ResultCard>
          <ResultCard title="Areas for Improvement" icon={<XCircle className="text-yellow-500" />}>
            <ul className="list-disc list-inside">{analysisResult.improvements.map((item, i) => <li key={i}>{item}</li>)}</ul>
          </ResultCard>
        </div>
      </div>
      <div className="mt-8">
        <ResultCard title="Suggested Keywords" icon={<Sparkles className="text-blue-500" />}>
          <p className="mb-4">Consider incorporating these high-impact keywords to attract recruiters.</p>
          <div className="flex flex-wrap gap-2">{analysisResult.suggestedKeywords.map((keyword, i) => <KeywordBadge key={i} keyword={keyword} />)}</div>
        </ResultCard>
      </div>
      <div className="text-center mt-8">
        <Link to="/resume-analyzer">
          <button className="bg-gray-700 text-white font-bold py-3 px-8 rounded-lg hover:bg-gray-800 transition flex items-center gap-2 mx-auto">
            <RefreshCw size={18} /> Analyze Another Resume
          </button>
        </Link>
      </div>
    </div>
  );
}
