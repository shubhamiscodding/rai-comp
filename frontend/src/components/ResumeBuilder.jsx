import React, { useState, useRef } from 'react';
// 1. We only need jsPDF now
import { jsPDF } from 'jspdf';
import { X, Plus, Minus, PenSquare, PlusCircle, Download as DownloadIcon } from 'lucide-react';

// Import your template components
import ModernTemplate from './resume-templates/ModernTemplate';
import ClassicTemplate from './resume-templates/ClassicTemplate';
import CreativeTemplate from './resume-templates/CreativeTemplate';

// --- Components (InputField, AccordionSection) remain the same ---

const InputField = ({ label, name, value, onChange, placeholder }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-gray-600 mb-1">
            {label}
        </label>
        <input
            type="text"
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full p-2.5 border border-gray-200 bg-gray-50 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
        />
    </div>
);

const AccordionSection = ({ title, children, isOpen, setIsOpen }) => (
    <div className="border-b border-gray-200">
        <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full flex justify-between items-center py-4"
        >
            <h3 className="font-semibold text-lg text-gray-800">{title}</h3>
            {isOpen ? <Minus size={20} className="text-gray-500" /> : <Plus size={20} className="text-gray-500" />}
        </button>
        {isOpen && <div className="pb-4">{children}</div>}
    </div>
);


export default function ResumeBuilder() {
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

    const [activeTemplate, setActiveTemplate] = useState('modern');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [openSection, setOpenSection] = useState('Personal Information');
    
    // 2. The ref is no longer needed for downloading, but can be kept for other purposes if needed.

    // 3. --- New Programmatic PDF Download Handler ---
    const handleDownloadPdf = () => {
        const doc = new jsPDF('p', 'mm', 'a4');
        const margin = 15;
        const pageWidth = doc.internal.pageSize.getWidth();
        let yPos = margin;

        // --- Header ---
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(24);
        doc.text(resumeData.fullName, pageWidth / 2, yPos, { align: 'center' });
        yPos += 8;

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(14);
        doc.setTextColor(80, 80, 80);
        doc.text(resumeData.jobTitle, pageWidth / 2, yPos, { align: 'center' });
        yPos += 6;

        doc.setFontSize(10);
        doc.setTextColor(0, 102, 204);
        const contactInfo = `${resumeData.phone} | ${resumeData.email} | ${resumeData.linkedin}`;
        doc.text(contactInfo, pageWidth / 2, yPos, { align: 'center' });
        yPos += 10;

        // --- Summary Section ---
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
        doc.text('Professional Summary', margin, yPos);
        yPos += 5;
        doc.setLineWidth(0.5);
        doc.line(margin, yPos, pageWidth - margin, yPos);
        yPos += 5;

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        const summaryLines = doc.splitTextToSize(resumeData.summary, pageWidth - margin * 2);
        doc.text(summaryLines, margin, yPos);
        yPos += (summaryLines.length * 4) + 5;

        // --- Experience Section ---
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(12);
        doc.text('Experience', margin, yPos);
        yPos += 5;
        doc.line(margin, yPos, pageWidth - margin, yPos);
        yPos += 5;

        resumeData.experience.forEach(exp => {
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(10);
            doc.text(exp.title, margin, yPos);
            doc.setFont('helvetica', 'normal');
            doc.text(exp.date, pageWidth - margin, yPos, { align: 'right' });
            yPos += 5;
            
            doc.setFontSize(9);
            doc.setTextColor(100, 100, 100);
            doc.text(exp.company, margin, yPos);
            yPos += 5;

            doc.setTextColor(0, 0, 0);
            const expLines = doc.splitTextToSize(exp.description, pageWidth - margin * 2);
            doc.text(expLines, margin, yPos);
            yPos += (expLines.length * 4) + 5;
        });

        // --- Education Section ---
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(12);
        doc.text('Education', margin, yPos);
        yPos += 5;
        doc.line(margin, yPos, pageWidth - margin, yPos);
        yPos += 5;

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.text(resumeData.education.degree, margin, yPos);
        doc.setFont('helvetica', 'normal');
        doc.text(resumeData.education.date, pageWidth - margin, yPos, { align: 'right' });
        yPos += 5;

        doc.setFontSize(9);
        doc.setTextColor(100, 100, 100);
        doc.text(resumeData.education.school, margin, yPos);
        
        // --- Save the PDF ---
        doc.save(`${resumeData.fullName} - Resume.pdf`);
    };


    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setResumeData((prev) => ({ ...prev, [name]: value }));
    };

    const handleNewSection = () => {
        setResumeData((prev) => ({
            ...prev, experience: [...prev.experience,
            {
                title: 'New position',
                company: 'Company, Location',
                date: 'Start Date - End Date',
                description: 'Viverra diam ut focus Gorem ipsum dolor sit amet, consectetur adipiscing elit. Tortor, a cursus feugiat curabitur blandit.',
            },
            ]
        }));
    };

    const renderTemplate = () => {
        switch (activeTemplate) {
            case 'classic':
                return <ClassicTemplate resumeData={resumeData} />;
            case 'creative':
                return <CreativeTemplate resumeData={resumeData} />;
            case 'modern':
            default:
                return <ModernTemplate resumeData={resumeData} />;
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">CV</h2>
                <div className="flex items-center gap-2">
                    <button onClick={() => setIsModalOpen(true)} className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50">Change Template</button>
                    {/* 4. The onClick now calls the new, reliable download function */}
                    <button onClick={handleDownloadPdf} className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 flex items-center gap-2">
                        <DownloadIcon size={16}/> Download
                    </button>
                </div>
            </div>
            <div className="grid grid-cols-12 gap-8">
                <div className="col-span-5">
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <AccordionSection title="Personal Information" isOpen={openSection === 'Personal Information'} setIsOpen={() => setOpenSection(openSection === 'Personal Information' ? null : 'Personal Information')}>
                            <div className="space-y-4">
                                <InputField label="Full Name" name="fullName" value={resumeData.fullName} onChange={handleInputChange} placeholder="e.g. John Doe" />
                                <InputField label="Job Title" name="jobTitle" value={resumeData.jobTitle} onChange={handleInputChange} placeholder="e.g. Product Designer" />
                                <InputField label="Email" name="email" value={resumeData.email} onChange={handleInputChange} placeholder="e.g. john.doe@email.com" />
                                <InputField label="Phone" name="phone" value={resumeData.phone} onChange={handleInputChange} placeholder="e.g. 123-456-7890" />
                                <InputField label="LinkedIn" name="linkedin" value={resumeData.linkedin} onChange={handleInputChange} placeholder="e.g. linkedin.com/in/johndoe" />
                            </div>
                        </AccordionSection>
                        <AccordionSection title="Professional Summary" isOpen={openSection === 'Professional Summary'} setIsOpen={() => setOpenSection(openSection === 'Professional Summary' ? null : 'Professional Summary')}>
                            <textarea name="summary" value={resumeData.summary} onChange={handleInputChange} className="w-full p-2.5 border border-gray-200 bg-gray-50 rounded-md h-32 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition" placeholder="Write a brief summary..." />
                            <button className="mt-3 w-full flex items-center justify-center gap-2 bg-teal-50 text-teal-700 font-semibold px-4 py-2 rounded-lg hover:bg-teal-100 transition">
                                <PenSquare size={16} /> Write with AI
                            </button>
                        </AccordionSection>
                        <AccordionSection title="Experience" isOpen={openSection === 'Experience'} setIsOpen={() => setOpenSection(openSection === 'Experience' ? null : 'Experience')}>
                            <button onClick={handleNewSection} className="w-full flex items-center justify-center gap-2 bg-teal-50 text-teal-700 font-semibold px-4 py-2 rounded-lg hover:bg-teal-100 transition">
                                <PlusCircle size={16} /> Add new experience
                            </button>
                        </AccordionSection>
                    </div>
                </div>
                <div className="col-span-7">
                    {renderTemplate()}
                </div>
            </div>
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg shadow-2xl p-8 max-w-4xl w-full">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-bold">Choose a Template</h3>
                            <button onClick={() => setIsModalOpen(false)} className="p-2 rounded-full hover:bg-gray-200"><X size={24} /></button>
                        </div>
                        <div className="grid grid-cols-3 gap-6">
                            <div onClick={() => { setActiveTemplate('modern'); setIsModalOpen(false); }} className={`p-2 border-2 rounded-lg cursor-pointer transition-all ${activeTemplate === 'modern' ? 'border-teal-500' : 'border-gray-200 hover:border-teal-300'}`}>
                                <img src="https://storage.googleapis.com/aai-web-template-content/modern-resume-preview.png" alt="Modern Resume Template" className="rounded-md w-full h-auto" />
                                <p className="text-center font-semibold mt-2 text-gray-700">Modern</p>
                            </div>
                            <div onClick={() => { setActiveTemplate('classic'); setIsModalOpen(false); }} className={`p-2 border-2 rounded-lg cursor-pointer transition-all ${activeTemplate === 'classic' ? 'border-teal-500' : 'border-gray-200 hover:border-teal-300'}`}>
                                <img src="https://storage.googleapis.com/aai-web-template-content/classic-resume-preview.png" alt="Classic Resume Template" className="rounded-md w-full h-auto" />
                                <p className="text-center font-semibold mt-2 text-gray-700">Classic</p>
                            </div>
                            <div onClick={() => { setActiveTemplate('creative'); setIsModalOpen(false); }} className={`p-2 border-2 rounded-lg cursor-pointer transition-all ${activeTemplate === 'creative' ? 'border-teal-500' : 'border-gray-200 hover:border-teal-300'}`}>
                                <img src="https://storage.googleapis.com/aai-web-template-content/creative-resume-preview.png" alt="Creative Resume Template" className="rounded-md w-full h-auto" />
                                <p className="text-center font-semibold mt-2 text-gray-700">Creative</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

