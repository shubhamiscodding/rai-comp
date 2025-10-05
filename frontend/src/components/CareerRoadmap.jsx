import React from 'react';

// --- Placeholder for Icons ---
const CheckCircleIcon = () => (
  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

// Dummy Data for the Roadmap
const roadmapSteps = [
  {
    step: 1,
    title: 'Master HTML & CSS Fundamentals',
    description: 'Build a solid foundation by learning the core languages of the web. Focus on semantic HTML and modern CSS layouts like Flexbox and Grid.',
    resources: ['FreeCodeCamp', 'MDN Web Docs', 'Codecademy'],
  },
  {
    step: 2,
    title: 'Learn JavaScript Core Concepts',
    description: 'Understand variables, data types, functions, and the DOM. This is crucial for adding interactivity to your websites.',
    resources: ['Eloquent JavaScript', 'JavaScript.info'],
  },
  {
    step: 3,
    title: 'Choose a Frontend Framework: React',
    description: 'Learn React for building dynamic user interfaces. Focus on components, state management (useState), and hooks (useEffect).',
    resources: ['Official React Docs', 'Scrimba', 'Egghead.io'],
  },
  {
    step: 4,
    title: 'Build & Deploy 3 Portfolio Projects',
    description: 'Apply your knowledge. Build a personal portfolio, a to-do list app, and a small e-commerce site to showcase your skills.',
    resources: ['GitHub Pages', 'Netlify', 'Vercel'],
  },
];

export default function CareerRoadmap() {
  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800">Your AI-Generated Career Roadmap</h1>
        <p className="text-gray-500 mt-2">Your personalized step-by-step guide to becoming a Frontend Developer.</p>
      </div>

      {/* Timeline Container */}
      <div className="relative container mx-auto px-6 flex flex-col space-y-8">
        <div className="absolute z-0 w-2 h-full bg-teal-200 shadow-md inset-0 left-1/2 -translate-x-1/2"></div>

        {roadmapSteps.map((item, index) => (
          <div key={item.step} className="relative z-10">
            <div className={`flex items-center ${index % 2 === 0 ? 'flex-row-reverse' : ''} w-full`}>
              {/* Card */}
              <div className={`w-1/2 ${index % 2 === 0 ? 'pl-14' : 'pr-14'}`}>
                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <span className="font-bold text-teal-600">Step {item.step}</span>
                  <h3 className="text-xl font-bold text-gray-800 mt-1">{item.title}</h3>
                  <p className="text-gray-600 my-2">{item.description}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {item.resources.map(resource => (
                       <span key={resource} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">{resource}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dot on the timeline */}
              <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center">
                <CheckCircleIcon />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
