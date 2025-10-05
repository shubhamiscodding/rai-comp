// components/ResumeBuilder.jsx

import React, { useState } from 'react';

// --- Placeholder for Icons ---
// You would import these from 'react-icons'
const PlusIcon = () => <span>+</span>;
const MinusIcon = () => <span>-</span>;
const WriteWithAiIcon = () => <span className="text-sm">✨</span>;

// Reusable Accordion Component for form sections
const AccordionSection = ({ title, children, isOpen, setIsOpen }) => (
  <div className="border border-gray-200 rounded-lg mb-4">
    <button
      onClick={() => setIsOpen(!isOpen)}
      className="w-full flex justify-between items-center p-4 bg-gray-50 hover:bg-gray-100"
    >
      <h3 className="font-bold text-gray-700">{title}</h3>
      {isOpen ? <MinusIcon /> : <PlusIcon />}
    </button>
    {isOpen && <div className="p-4">{children}</div>}
  </div>
);

// The main component
export default function ResumeBuilder() {
  // --- Dummy Data and State Management ---
  const [resumeData, setResumeData] = useState({
    fullName: 'Bolanie Adebayo',
    jobTitle: 'Product Designer',
    email: 'bolanieadebayo@gmail.com',
    phone: '123-456-7890',
    linkedin: 'linkedin.com/in/bolanie',
    summary: 'Developed numerous marketing programs (logos, brochures, newsletters, infographics, presentations) and guaranteed that they exceeded the expectations of our clients.',
    experience: [
      {
        title: 'Product Designer',
        company: 'Company, Location',
        date: 'Start Date - End Date',
        description: 'Dolor Gorem ipsum dolor sit amet, consectetur adipiscing elit. Tortor, a cursus feugiat curabitur blandit. Fringilla praesent Erit et, nulla et, et, nulla et, nulla et, nulla.',
      },
      {
        title: 'UX Designer',
        company: 'Company, Location',
        date: 'Start Date - End Date',
        description: 'Viverra diam ut focus Gorem ipsum dolor sit amet, consectetur adipiscing elit. Tortor, a cursus feugiat curabitur blandit.',
      },
    ],
    education: {
      degree: 'BSc in Design',
      school: 'Location, School',
      date: 'End Date',
    },
  });

  // State to manage which accordion section is open
  const [openSection, setOpenSection] = useState('Personal Information');

  // --- Input Change Handler ---
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setResumeData((prev) => ({ ...prev, [name]: value }));
  };
  
  // A simple function to create a new section.
  const handleNewSection = () => {
	setResumeData((prev) => ({...prev, experience: [...prev.experience,
      {
        title: 'New position',
        company: 'Company, Location',
        date: 'Start Date - End Date',
        description: 'Viverra diam ut focus Gorem ipsum dolor sit amet, consectetur adipiscing elit. Tortor, a cursus feugiat curabitur blandit.',
      },
	]}))
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          {resumeData.fullName} - {resumeData.jobTitle} CV
        </h2>
        <div>
          <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg mr-2 hover:bg-gray-50">
            Change Template
          </button>
          <button className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700">
            Download
          </button>
        </div>
      </div>

      {/* Main Two-Panel Layout */}
      <div className="grid grid-cols-12 gap-8">
        {/* Left Panel: Form */}
        <div className="col-span-5">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            
            <AccordionSection
              title="Personal Information"
              isOpen={openSection === 'Personal Information'}
              setIsOpen={() => setOpenSection(openSection === 'Personal Information' ? null : 'Personal Information')}
            >
              <div className="space-y-4">
                <input name="fullName" value={resumeData.fullName} onChange={handleInputChange} placeholder="Full Name" className="w-full p-2 border rounded" />
                <input name="jobTitle" value={resumeData.jobTitle} onChange={handleInputChange} placeholder="Job Title" className="w-full p-2 border rounded" />
                <input name="email" value={resumeData.email} onChange={handleInputChange} placeholder="Email" className="w-full p-2 border rounded" />
                <input name="phone" value={resumeData.phone} onChange={handleInputChange} placeholder="Phone" className="w-full p-2 border rounded" />
                <input name="linkedin" value={resumeData.linkedin} onChange={handleInputChange} placeholder="LinkedIn Profile" className="w-full p-2 border rounded" />
              </div>
            </AccordionSection>

            <AccordionSection
              title="Professional Summary"
              isOpen={openSection === 'Professional Summary'}
              setIsOpen={() => setOpenSection(openSection === 'Professional Summary' ? null : 'Professional Summary')}
            >
              <textarea
                name="summary"
                value={resumeData.summary}
                onChange={handleInputChange}
                className="w-full p-2 border rounded h-32"
                placeholder="Write a brief summary about yourself..."
              />
              <button className="mt-2 w-full flex items-center justify-center gap-2 bg-blue-100 text-blue-700 font-semibold px-4 py-2 rounded-lg hover:bg-blue-200">
                <WriteWithAiIcon /> Write with AI
              </button>
            </AccordionSection>
			
			<AccordionSection
              title="Experience"
              isOpen={openSection === 'Experience'}
              setIsOpen={() => setOpenSection(openSection === 'Experience' ? null : 'Experience')}
            >
			<button onClick={handleNewSection} className="mt-2 w-full flex items-center justify-center gap-2 bg-blue-100 text-blue-700 font-semibold px-4 py-2 rounded-lg hover:bg-blue-200">
                <WriteWithAiIcon /> Add new experience
              </button>
            </AccordionSection>
            
            {/* Add other accordion sections for Experience, Education, etc. here */}

          </div>
        </div>

        {/* Right Panel: Live Preview */}
        <div className="col-span-7">
          <div className="bg-white p-12 rounded-lg shadow-lg h-full">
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
        </div>
      </div>
    </div>
  );
}