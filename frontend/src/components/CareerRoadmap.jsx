import React, { useState } from 'react';
import ReactFlow, { Background, Controls, MiniMap } from 'reactflow';
import 'reactflow/dist/style.css';
import { Bot, ChevronRight, Loader, ArrowLeft } from 'lucide-react';

// --- Dummy data to simulate AI response ---
const generateDummyRoadmap = (subject) => {
  const initialNodes = [
    { id: '1', position: { x: 0, y: 0 }, data: { label: `1. Fundamentals of ${subject}` }, type: 'input' },
    { id: '2', position: { x: 400, y: 150 }, data: { label: '2. Core Concepts & Tools' } },
    { id: '3', position: { x: 0, y: 300 }, data: { label: '3. Intermediate Skills' } },
    { id: '4', position: { x: 400, y: 450 }, data: { label: '4. Build a Project' } },
    { id: '5', position: { x: 0, y: 600 }, data: { label: '5. Advanced Topics' } },
    { id: '6', position: { x: 400, y: 750 }, data: { label: `6. Get Certified in ${subject}` }, type: 'output' },
  ];

  const initialEdges = [
    { id: 'e1-2', source: '1', target: '2', animated: true },
    { id: 'e2-3', source: '2', target: '3', animated: true },
    { id: 'e3-4', source: '3', target: '4', animated: true },
    { id: 'e4-5', source: '4', target: '5', animated: true },
    { id: 'e5-6', source: '5', target: '6', animated: true },
  ];
  return { nodes: initialNodes, edges: initialEdges };
};


export default function CareerRoadmap() {
  const [subject, setSubject] = useState('');
  const [roadmapData, setRoadmapData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerateRoadmap = (e) => {
    e.preventDefault();
    if (!subject) return;

    setIsLoading(true);
    // Simulate API call to generate roadmap
    setTimeout(() => {
      const data = generateDummyRoadmap(subject);
      setRoadmapData(data);
      setIsLoading(false);
    }, 2000);
  };

  const handleReset = () => {
    setRoadmapData(null);
    setSubject('');
  };

  // --- View 1: Input Form ---
  if (!roadmapData) {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <Bot size={48} className="mx-auto text-teal-500 mb-2" />
        <h1 className="text-4xl font-bold text-gray-800">Generate Your Career Roadmap</h1>
        <p className="text-gray-500 mt-2">
          Enter a skill or career path you want to master, and our AI will generate a step-by-step learning plan for you.
        </p>
        <form onSubmit={handleGenerateRoadmap} className="mt-8 flex flex-col items-center gap-4">
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g., React Development, UX Design, Data Science..."
            className="w-full max-w-lg p-3 border border-gray-300 rounded-lg text-center"
          />
          <button
            type="submit"
            disabled={isLoading || !subject}
            className="bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition disabled:bg-gray-400 flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader className="animate-spin" /> Generating...
              </>
            ) : (
              <>
                Generate Roadmap <ChevronRight />
              </>
            )}
          </button>
        </form>
      </div>
    );
  }

  // --- View 2: Roadmap Display ---
  return (
    <div className="w-full h-[80vh]">
        <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold text-gray-800">
                Your Roadmap to Master <span className="text-teal-600">{subject}</span>
            </h1>
            <button onClick={handleReset} className="flex items-center gap-2 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300">
                <ArrowLeft size={18}/>
                Start Over
            </button>
        </div>
      <ReactFlow
        nodes={roadmapData.nodes}
        edges={roadmapData.edges}
        fitView
        className="bg-gray-50 rounded-lg border"
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
}

