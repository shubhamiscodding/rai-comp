import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, FileText, Bot, Loader, ChevronRight, X } from 'lucide-react';

export default function ResumeAnalyzer() {
  const [resumeText, setResumeText] = useState('');
  const [fileName, setFileName] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate(); // Hook for navigation

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      // Simulate reading the file content for the demo.
      // In a real app, you might send the file object directly.
      setResumeText(`File uploaded: ${file.name}`);
      setError('');
    }
  };

  const clearFile = () => {
    setFileName(null);
    setResumeText('');
  };

  const handleAnalyzeClick = () => {
    if (!resumeText) {
      setError('Please upload or paste your resume.');
      return;
    }
    setError('');
    setIsLoading(true);

    // --- Simulate AI Analysis (Replace with a real API call) ---
    setTimeout(() => {
      const dummyResult = {
        matchScore: Math.floor(Math.random() * 25) + 70,
        strengths: [
          'Excellent use of action verbs like "managed", "developed", and "optimized".',
          'Quantifiable achievements are clearly stated (e.g., "increased efficiency by 15%").',
          'The layout is clean and easy for recruiters to scan.',
        ],
        improvements: [
          'Consider tailoring the professional summary to better match the target role.',
          'The skills section could be expanded with more specific software or technical abilities.',
        ],
        suggestedKeywords: ['Project Management', 'Agile', 'Data Analysis', 'Leadership', 'SaaS'],
      };
      
      setIsLoading(false);
      // Navigate to the results page, passing the analysis data in the state.
      navigate('/resume-analyzer/results', { state: { analysisResult: dummyResult } });
    }, 2500);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center">
        <Bot size={48} className="mx-auto text-teal-500 mb-2" />
        <h1 className="text-4xl font-bold text-gray-800">AI Resume Analyzer</h1>
        <p className="text-gray-500 mt-2">Upload or paste your resume to get instant, AI-powered feedback.</p>
      </div>

      <div className="mt-10 space-y-6">
        <div>
          <label className="flex items-center text-lg font-semibold text-gray-700 mb-2">
            <UploadCloud className="mr-2" /> Upload Resume
          </label>
          <div className="flex justify-center items-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
            <div className="space-y-1 text-center">
              <FileText className="mx-auto h-12 w-12 text-gray-400" />
              <div className="flex text-sm text-gray-600">
                <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-teal-600 hover:text-teal-500">
                  <span>Upload a file</span>
                  <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".pdf,.doc,.docx" />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs text-gray-500">PDF, DOC, DOCX up to 10MB</p>
            </div>
          </div>
          {fileName && (
            <div className="mt-3 flex justify-between items-center bg-gray-100 p-3 rounded-lg">
              <p className="text-sm font-medium text-gray-700">File: {fileName}</p>
              <button onClick={clearFile} className="p-1 rounded-full hover:bg-gray-200">
                <X size={16} className="text-gray-500"/>
              </button>
            </div>
          )}
        </div>
        
        <div className="relative">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-300" /></div>
          <div className="relative flex justify-center text-sm"><span className="px-2 bg-gray-50 text-gray-500">OR</span></div>
        </div>

        <div>
          <label className="flex items-center text-lg font-semibold text-gray-700 mb-2">
            <FileText className="mr-2" /> Paste Resume
          </label>
          <textarea
            value={resumeText}
            onChange={(e) => { setResumeText(e.target.value); setFileName(null); }}
            className="w-full h-48 p-4 border border-gray-200 rounded-lg bg-gray-50 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
            placeholder="Paste your resume content here..."
          ></textarea>
        </div>
      </div>

      {error && <p className="text-red-500 text-center mt-4">{error}</p>}

      <div className="text-center mt-8">
        <button 
          onClick={handleAnalyzeClick} 
          disabled={isLoading}
          className="bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition disabled:bg-gray-400 flex items-center gap-2 mx-auto"
        >
          {isLoading ? (
            <>
              <Loader className="animate-spin" /> Analyzing...
            </>
          ) : (
            <>
              Analyze My Resume <ChevronRight />
            </>
          )}
        </button>
      </div>
    </div>
  );
}

