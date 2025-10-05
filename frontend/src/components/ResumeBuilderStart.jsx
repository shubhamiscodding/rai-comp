// src/components/ResumeBuilderStart.jsx

import React from 'react';
import { Link } from 'react-router-dom';

// --- Placeholder for Icons ---
const ResumeIcon = () => <div className="w-10 h-10 bg-teal-100 rounded-lg"></div>;
const LinkedInIcon = () => <div className="w-10 h-10 bg-blue-100 rounded-lg"></div>;
const PlusIcon = () => <div className="w-10 h-10 bg-gray-100 rounded-lg"></div>;
const ArrowRightIcon = () => <span>&rarr;</span>;

const OptionCard = ({ icon, title, description, path }) => (
  <Link to={path} className="block border border-gray-200 rounded-lg p-6 hover:shadow-lg hover:border-teal-500 transition-all group">
    <div className="mb-4">{icon}</div>
    <h3 className="font-bold text-lg text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-500 mb-4">{description}</p>
    <div className="font-semibold text-teal-600 flex items-center gap-2 group-hover:gap-3 transition-all">
      Get Started <ArrowRightIcon />
    </div>
  </Link>
);

export default function ResumeBuilderStart() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <h1 className="text-4xl font-bold text-gray-800 mb-2">
        Build a resume that gets you picked for interviews
      </h1>
      <p className="text-gray-500 mb-12">
        Choose an option you prefer most and we will make you a resume in minutes
      </p>
      <div className="grid md:grid-cols-3 gap-8 max-w-4xl">
        <OptionCard
          icon={<ResumeIcon />}
          title="Import resume"
          description="Choose an existing resume to begin"
          path="/resume-builder/import" // This can be a future route
        />
        <OptionCard
          icon={<LinkedInIcon />}
          title="Import from LinkedIn"
          description="Save time and import from LinkedIn"
          path="/resume-builder/linkedin" // This can be a future route
        />
        <OptionCard
          icon={<PlusIcon />}
          title="Start from scratch"
          description="Build from scratch with AI"
          path="/resume-builder/create" // This links to the editor
        />
      </div>
    </div>
  );
}