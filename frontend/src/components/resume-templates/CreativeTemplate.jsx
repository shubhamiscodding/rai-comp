import React from 'react';

// This template is based on the second image you provided.
export default function CreativeTemplate({ resumeData }) {
  // This guard clause prevents the component from crashing if resumeData is not yet available.
  if (!resumeData) {
    return null; // Or you could return a loading spinner here
  }

  return (
    <div className="bg-white p-10 rounded-lg shadow-lg h-full font-sans">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold tracking-widest uppercase">{resumeData.fullName}</h1>
        <p className="text-gray-500 mt-2">
          {resumeData.phone} | {resumeData.email} | {resumeData.linkedin}
        </p>
      </div>
      
      <div className="mb-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-2">Objective</h2>
        <p className="text-gray-700">{resumeData.summary}</p>
      </div>

      <div className="mb-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-2">Experience</h2>
        {resumeData.experience.map((exp, index) => (
          <div key={index} className="mb-4">
            <div className="flex justify-between items-baseline">
              <h3 className="text-lg font-bold text-teal-700">{exp.company}</h3>
              <p className="text-xs text-gray-500">{exp.date}</p>
            </div>
            <p className="font-semibold text-gray-600">{exp.title}</p>
            <p className="text-gray-700 mt-1">{exp.description}</p>
          </div>
        ))}
      </div>
      
      <div className="mb-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-2">Education</h2>
        <p className="font-bold text-lg">{resumeData.education.school}</p>
        <p className="text-gray-600">{resumeData.education.degree}</p>
      </div>
    </div>
  );
}

