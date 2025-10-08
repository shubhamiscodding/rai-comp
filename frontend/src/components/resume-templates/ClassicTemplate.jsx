import React from 'react';

// This is the default template you already had.
export default function ModernTemplate({ resumeData }) {
  // This guard clause prevents the component from crashing if resumeData is not yet available.
  if (!resumeData) {
    return null; // Or you could return a loading spinner here
  }
  
  return (
    <div className="bg-white p-12 rounded-lg shadow-lg h-full font-sans">
      <div className="text-center border-b pb-6 mb-6">
        <h1 className="text-4xl font-bold text-gray-800">{resumeData.fullName}</h1>
        <p className="text-xl text-gray-600">{resumeData.jobTitle}</p>
        <div className="flex justify-center gap-6 mt-4 text-sm text-blue-600">
          <span>{resumeData.phone}</span>
          <span>{resumeData.email}</span>
          <span>{resumeData.linkedin}</span>
        </div>
      </div>
      <div>
        <h3 className="text-lg font-bold uppercase text-gray-700 mb-2">Experience</h3>
        {resumeData.experience.map((exp, index) => (
          <div key={index} className="mb-4">
            <p className="font-bold text-gray-800">{exp.title}</p>
            <div className="flex justify-between text-sm text-gray-600">
              <p>{exp.company}</p>
              <p>{exp.date}</p>
            </div>
            <p className="text-sm text-gray-500 mt-1">{exp.description}</p>
          </div>
        ))}
      </div>
      <div className="mt-6">
        <h3 className="text-lg font-bold uppercase text-gray-700 mb-2">Education</h3>
        <div className="mb-4">
          <p className="font-bold text-gray-800">{resumeData.education.degree}</p>
          <div className="flex justify-between text-sm text-gray-600">
            <p>{resumeData.education.school}</p>
            <p>{resumeData.education.date}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

