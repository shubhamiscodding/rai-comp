import React from 'react';

export default function CoverLetterGenerator() {
  const dummyCoverLetter = `Dear Hiring Manager,\n\nI am writing to express my keen interest in the [Job Title] position at [Company Name], which I saw advertised on [Platform]. With my experience in [Skill 1] and [Skill 2], I am confident I possess the skills necessary to succeed in this role.\n\nI look forward to hearing from you soon.\n\nSincerely,\n[Your Name]`;

  return (
    <div className="grid grid-cols-12 gap-8">
      {/* Left Panel: Form */}
      <div className="col-span-5">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Cover Letter Generator</h2>
          <div className="space-y-4">
            <input type="text" placeholder="Your Full Name" className="w-full p-3 border rounded" />
            <input type="text" placeholder="Job Title You're Applying For" className="w-full p-3 border rounded" />
            <input type="text" placeholder="Company Name" className="w-full p-3 border rounded" />
            <textarea className="w-full p-3 border rounded h-32" placeholder="List 2-3 key skills or experiences..."></textarea>
            <button className="w-full bg-teal-600 text-white font-bold py-3 rounded-lg hover:bg-teal-700 transition">
              ✨ Generate with AI
            </button>
          </div>
        </div>
      </div>

      {/* Right Panel: Result */}
      <div className="col-span-7">
        <div className="bg-white p-8 rounded-lg shadow-lg h-full">
            <h3 className="font-bold text-lg mb-4">Generated Cover Letter</h3>
            <textarea
                readOnly
                className="w-full h-96 p-4 border bg-gray-50 rounded-md font-mono text-sm"
                value={dummyCoverLetter}
            ></textarea>
        </div>
      </div>
    </div>
  );
}
