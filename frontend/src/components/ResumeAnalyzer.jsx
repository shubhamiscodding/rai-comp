import React from 'react';

// Placeholder Icon
const UploadIcon = () => (
    <svg className="w-12 h-12 mx-auto text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);


export default function ResumeAnalyzer() {
  return (
    <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-gray-800">Resume Analyzer</h1>
        <p className="text-gray-500 mt-2 mb-8">
            Upload or paste your resume to get instant AI-powered feedback and suggestions.
        </p>

        <div className="mt-6">
            <div className="flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                    <UploadIcon />
                    <div className="flex text-sm text-gray-600">
                        <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-teal-600 hover:text-teal-500 focus-within:outline-none">
                            <span>Upload a file</span>
                            <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500">PDF, DOCX up to 10MB</p>
                </div>
            </div>
        </div>

        <div className="mt-6">
            <textarea
                className="w-full h-40 p-4 border border-gray-300 rounded-md"
                placeholder="Or paste your resume content here..."
            ></textarea>
        </div>

        <button className="mt-6 bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition">
            Analyze My Resume
        </button>
    </div>
  );
}
