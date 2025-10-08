import React, { useState } from 'react';
import { History as HistoryIcon, FileText, Map, Search, Mail, Eye } from 'lucide-react';

// --- Enhanced Dummy Data with details for the preview ---
const dummyHistoryData = [
  {
    id: 1,
    type: 'Roadmap Generated',
    title: 'Roadmap for React Development',
    timestamp: new Date('2025-10-08T14:30:00Z'),
    details: {
        description: "A comprehensive step-by-step guide to mastering React, from fundamentals to advanced concepts.",
        steps: ["Learn JSX and Components", "Understand State and Props", "Master React Hooks", "Explore React Router", "Advanced State Management with Redux/Zustand"]
    }
  },
  {
    id: 2,
    type: 'Resume Created',
    title: 'Resume: Product Designer',
    timestamp: new Date('2025-10-08T11:15:00Z'),
    details: {
        template: "Modern",
        summary: "A creative and user-focused Product Designer with experience in delivering end-to-end UX/UI design for digital products."
    }
  },
  {
    id: 3,
    type: 'Analysis Viewed',
    title: 'Analysis for Senior Developer Resume',
    timestamp: new Date('2025-10-07T09:05:00Z'),
    details: {
        score: "88%",
        feedback: "Excellent use of action verbs and quantifiable achievements. Consider adding a 'Projects' section to highlight personal work."
    }
  },
  {
    id: 4,
    type: 'Cover Letter Created',
    title: 'Cover Letter for Google',
    timestamp: new Date('2025-10-06T18:00:00Z'),
    details: {
        company: "Google",
        position: "Software Engineer",
        opening: "Opened with a strong statement connecting personal projects to Google's mission."
    }
  },
];

// Helper to get an icon based on activity type
const getActivityIcon = (type) => {
    switch (type) {
        case 'Resume Created': return <FileText className="text-blue-500" />;
        case 'Roadmap Generated': return <Map className="text-green-500" />;
        case 'Analysis Viewed': return <Search className="text-purple-500" />;
        case 'Cover Letter Created': return <Mail className="text-orange-500" />;
        default: return <HistoryIcon className="text-gray-500" />;
    }
};

export default function History() {
    // State to track the currently selected activity
    const [selectedActivity, setSelectedActivity] = useState(dummyHistoryData[0]);

    return (
        <div>
            <div className="text-center mb-10">
                <HistoryIcon size={48} className="mx-auto text-teal-500 mb-2" />
                <h1 className="text-4xl font-bold text-gray-800">Your Activity History</h1>
                <p className="text-gray-500 mt-2">Select an item from the list to view its details.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Panel: Activity List */}
                <div className="md:col-span-1 h-[60vh] overflow-y-auto pr-2">
                    <div className="space-y-4">
                        {dummyHistoryData.map(item => (
                            <button 
                                key={item.id} 
                                onClick={() => setSelectedActivity(item)}
                                className={`w-full flex items-center space-x-4 p-3 rounded-lg border transition-all text-left ${selectedActivity && selectedActivity.id === item.id ? 'bg-teal-50 border-teal-500 shadow-md' : 'bg-white border-gray-200 hover:bg-gray-50'}`}
                            >
                                <div className="p-2 bg-gray-100 rounded-full">
                                    {getActivityIcon(item.type)}
                                </div>
                                <div className="flex-1">
                                    <p className="font-semibold text-sm text-gray-800">{item.title}</p>
                                    <p className="text-xs text-gray-500">
                                        {item.timestamp.toLocaleDateString()}
                                    </p>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right Panel: Big Preview Box */}
                <div className="md:col-span-2">
                    <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm h-full">
                        {selectedActivity ? (
                            <div>
                                <div className="flex items-center space-x-3 pb-4 border-b mb-4">
                                    <div className="p-3 bg-gray-100 rounded-full">
                                      {getActivityIcon(selectedActivity.type)}
                                    </div>
                                    <div>
                                      <h2 className="text-2xl font-bold text-gray-800">{selectedActivity.title}</h2>
                                      <p className="text-sm text-gray-500">{selectedActivity.type} on {selectedActivity.timestamp.toLocaleString()}</p>
                                    </div>
                                </div>
                                <div className="text-gray-700 space-y-4">
                                  {/* Conditionally render details based on activity type */}
                                  {selectedActivity.type === 'Roadmap Generated' && (
                                    <>
                                      <p>{selectedActivity.details.description}</p>
                                      <h3 className="font-semibold pt-2">Roadmap Steps:</h3>
                                      <ul className="list-decimal list-inside space-y-1">
                                          {selectedActivity.details.steps.map(step => <li key={step}>{step}</li>)}
                                      </ul>
                                    </>
                                  )}
                                  {selectedActivity.type === 'Resume Created' && (
                                    <>
                                      <p><span className="font-semibold">Template:</span> {selectedActivity.details.template}</p>
                                      <p><span className="font-semibold">Summary:</span> "{selectedActivity.details.summary}"</p>
                                    </>
                                  )}
                                  {selectedActivity.type === 'Analysis Viewed' && (
                                    <>
                                      <p className="text-3xl font-bold text-teal-600">Score: {selectedActivity.details.score}</p>
                                      <p><span className="font-semibold">Key Feedback:</span> {selectedActivity.details.feedback}</p>
                                    </>
                                  )}
                                  {selectedActivity.type === 'Cover Letter Created' && (
                                      <p><span className="font-semibold">Note:</span> {selectedActivity.details.opening}</p>
                                  )}
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
                                <Eye size={40} className="mb-2" />
                                <p>Select an activity from the left to see the details.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

