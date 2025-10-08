import React from 'react';
import { Link } from 'react-router-dom';
// 1. Import all the necessary icons from lucide-react
import { CheckCircle2, Goal, Lightbulb, FileText, Route, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';


// ## 1. Hero Section (Updated)
const HeroSection = () => (
  <section className="text-center py-20 px-4">
    <div className="bg-blue-100 text-blue-700 font-semibold py-1 px-3 rounded-full inline-block text-sm mb-4">
      ✨ Your Complete AI Career Co-Pilot
    </div>
    <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
      Navigate Your Career Path with <br />
      <span className="text-blue-600">AI-Powered Confidence</span>
    </h1>
    <p className="text-gray-600 max-w-2xl mx-auto mb-8">
      Go beyond the resume. We help you define your goals, test your skills with AI quizzes, build the perfect resume, and get a personalized roadmap to your dream job.
    </p>
    <div>
      <Link to="/resume-builder">
        <button className="bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg mr-4 hover:bg-blue-700 transition">
          Start Your Journey
        </button>
      </Link>
      <button className="bg-white text-gray-700 font-semibold py-3 px-6 rounded-lg border border-gray-300 hover:bg-gray-50 transition">
        See How It Works
      </button>
    </div>
    <div className="mt-12">
      <img
        src="https://res.cloudinary.com/dqhn4dq02/image/upload/v1759926763/Gemini_Generated_Image_nck7nenck7nenck7_tjflkg.png"
        alt="AI Career Coach graphic showing the entire process"
        className="mx-auto max-w-3xl"
      />
    </div>
  </section>
);

// ## 2. How It Works Section (Icons Updated)
const HowItWorksSection = () => (
  <section className="py-20 px-4 bg-gray-50">
    <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Your Path to Success in 4 Steps</h2>
    <div className="max-w-5xl mx-auto grid md:grid-cols-4 gap-8 text-center">
      <div className="p-4">
        <div className="flex justify-center mb-4 text-teal-600"><Goal size={48} strokeWidth={1.5} /></div>
        <h3 className="font-bold text-lg mb-2">1. Share Your Goals</h3>
        <p className="text-gray-600">Start with our interactive form to tell us about your ambitions and current stage.</p>
      </div>
      <div className="p-4">
        <div className="flex justify-center mb-4 text-teal-600"><Lightbulb size={48} strokeWidth={1.5} /></div>
        <h3 className="font-bold text-lg mb-2">2. Test Your Skills</h3>
        <p className="text-gray-600">Take dynamic AI-generated quizzes to pinpoint your strengths and skill gaps.</p>
      </div>
      <div className="p-4">
        <div className="flex justify-center mb-4 text-teal-600"><FileText size={48} strokeWidth={1.5} /></div>
        <h3 className="font-bold text-lg mb-2">3. Build Your Resume</h3>
        <p className="text-gray-600">Craft a winning, ATS-friendly resume with our powerful AI builder and templates.</p>
      </div>
      <div className="p-4">
        <div className="flex justify-center mb-4 text-teal-600"><Route size={48} strokeWidth={1.5} /></div>
        <h3 className="font-bold text-lg mb-2">4. Get Your AI Roadmap</h3>
        <p className="text-gray-600">Receive a personalized step-by-step guide with learning resources to land your job.</p>
      </div>
    </div>
  </section>
);

// ## 3. Core Features Section (Icons Updated)
const CoreFeaturesSection = () => (
    <section className="py-20 px-4">
        <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">All The Tools You Need To Succeed</h2>
            <p className="text-gray-600 mb-12">
                From self-discovery to application, our AI-powered suite is designed to support you at every step of your career journey.
            </p>
        </div>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg flex flex-col items-center text-center">
                <FileText className="mb-4 text-blue-600" size={40} strokeWidth={1.5} />
                <h3 className="font-bold text-xl mb-2">AI-Powered Resume Builder</h3>
                <p className="text-gray-600">Build and optimize professional resumes that get past automated screeners and catch the eye of recruiters.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg flex flex-col items-center text-center">
                <Lightbulb className="mb-4 text-blue-600" size={40} strokeWidth={1.5} />
                <h3 className="font-bold text-xl mb-2">Adaptive Skill Quizzes</h3>
                <p className="text-gray-600">Gauge your expertise with intelligent quizzes that adapt in difficulty, giving you a true measure of your progress.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg flex flex-col items-center text-center">
                <Route className="mb-4 text-blue-600" size={40} strokeWidth={1.5} />
                <h3 className="font-bold text-xl mb-2">Personalized Career Roadmaps</h3>
                <p className="text-gray-600">Get a custom learning path generated by AI, complete with resources to help you close your skill gaps efficiently.</p>
            </div>
        </div>
    </section>
);

// ## 4. Templates Section
const TemplatesSection = () => (
  <section className="py-20 px-4 text-center bg-gray-50">
    <h2 className="text-4xl font-bold text-gray-800 mb-4">Professional Templates</h2>
    <p className="text-gray-600 max-w-xl mx-auto mb-12">
      Simple, elegant design that works for any industry.
    </p>
    <div className="flex justify-center gap-8 flex-wrap">
      <img
        src="https://res.cloudinary.com/dqhn4dq02/image/upload/v1759928416/Gemini_Generated_Image_ny3rcsny3rcsny3r_1_avax1c.png"
        alt="Minimal Clean Template"
        className="max-w-sm rounded-lg shadow-lg"
      />
      <img
        src="https://res.cloudinary.com/dqhn4dq02/image/upload/v1759928415/geoorvfwwhx81_mgnzre.webp"
        alt="Bold Professional Template"
        className="max-w-sm rounded-lg shadow-lg"
      />
    </div>
    <button className="mt-12 bg-white text-gray-700 font-semibold py-3 px-6 rounded-lg border border-gray-300 hover:bg-gray-50 transition">
      View All Templates
    </button>
  </section>
);

// ## 5. Pricing Section (Icons Updated)
// const PricingSection = () => (
//   <section className="py-20 px-4">
//     <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">Choose Your Plan</h2>
//     <div className="flex justify-center items-center my-8">
//       <span className="mr-3 font-semibold">Monthly Billing</span>
//       <label className="relative inline-block w-12 h-6 cursor-pointer">
//         <input type="checkbox" className="sr-only peer" />
//         <div className="w-full h-full bg-gray-300 rounded-full peer-checked:bg-blue-600 transition"></div>
//         <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full transition transform peer-checked:translate-x-full"></div>
//       </label>
//       <span className="ml-3 font-semibold text-blue-600">Yearly Billing</span>
//     </div>
//     <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-center gap-8">
//       <div className="border-2 border-blue-600 rounded-lg p-8 w-full md:w-1/2 relative">
//         <span className="absolute top-0 -translate-y-1/2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">BEST SELLER</span>
//         <h3 className="text-2xl font-bold">PRO</h3>
//         <p className="text-5xl font-bold my-4">$49<span className="text-lg font-normal text-gray-500">/Month</span></p>
//         <ul className="space-y-3 text-left text-gray-700">
//           <li className="flex items-center"><CheckCircle2 className="text-blue-500 mr-2" /><span>Unlimited Resume Builds</span></li>
//           <li className="flex items-center"><CheckCircle2 className="text-blue-500 mr-2" /><span>AI Cover Letter Generator</span></li>
//           <li className="flex items-center"><CheckCircle2 className="text-blue-500 mr-2" /><span>Unlimited AI Skill Quizzes</span></li>
//           <li className="flex items-center"><CheckCircle2 className="text-blue-500 mr-2" /><span>Personalized AI Roadmaps</span></li>
//           <li className="flex items-center"><CheckCircle2 className="text-blue-500 mr-2" /><span>Priority Support</span></li>
//         </ul>
//         <Link to="/resume-builder">
//             <button className="w-full mt-8 bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition">Get Started</button>
//         </Link>
//       </div>
//       <div className="border border-gray-300 rounded-lg p-8 w-full md:w-1/2">
//         <h3 className="text-2xl font-bold">Business / HR</h3>
//         <p className="text-5xl font-bold my-4">$34<span className="text-lg font-normal text-gray-500">/Month</span></p>
//         <ul className="space-y-3 text-left text-gray-700">
//           <li className="flex items-center"><CheckCircle2 className="text-blue-500 mr-2" /><span>Manage Team Resumes</span></li>
//           <li className="flex items-center"><CheckCircle2 className="text-blue-500 mr-2" /><span>AI Candidate Matching</span></li>
//           <li className="flex items-center"><CheckCircle2 className="text-blue-500 mr-2" /><span>Analytics Dashboard</span></li>
//           <li className="flex items-center"><CheckCircle2 className="text-blue-500 mr-2" /><span>Custom Branding & Integrations</span></li>
//           <li className="flex items-center"><CheckCircle2 className="text-blue-500 mr-2" /><span>API Access</span></li>
//         </ul>
//         <Link to="/resume-builder">
//             <button className="w-full mt-8 bg-white text-gray-700 font-semibold py-3 rounded-lg border border-gray-300 hover:bg-gray-50 transition">Get Started</button>
//         </Link>
//       </div>
//     </div>
//   </section>
// );

// // ## 6. Testimonials Section
// const TestimonialsSection = () => {
//     const testimonials = [
//         { name: 'Sarah L.', role: 'Marketing Manager', text: 'The career roadmap was a game-changer. It showed me exactly what skills I was missing and the AI quizzes helped me track my learning.', avatar: 'https://placehold.co/48x48/d1d5db/1f2937?text=SL' },
//         { name: 'James R.', role: 'Software Developer', text: 'I thought my resume was good, but the AI suggestions took it to another level. The whole platform is like having a personal career coach.', avatar: 'https://placehold.co/48x48/d1d5db/1f2937?text=JR' },
//         { name: 'Emily K.', role: 'Recent Graduate', text: 'As a recent grad, I was lost. The interactive form helped me focus my goals, and building my first real resume was so easy!', avatar: 'https://placehold.co/48x48/d1d5db/1f2937?text=EK' },
//         { name: 'Michael T.', role: 'Data Analyst', text: 'The templates are beautiful and ATS-friendly. After following my AI roadmap for a month, I started getting way more interview requests.', avatar: 'https://placehold.co/48x48/d1d5db/1f2937?text=MT' },
//         { name: 'Priya S.', role: 'UI/UX Designer', text: 'I didn\'t realize how many mistakes were in my old resume. The combination of skill quizzes and resume optimization is brilliant.', avatar: 'https://placehold.co/48x48/d1d5db/1f2937?text=PS' },
//         { name: 'Daniel H.', role: 'Product Manager', text: 'I used to dread updating my resume. Now, the whole process from skill assessment to final PDF takes minutes.', avatar: 'https://placehold.co/48x48/d1d5db/1f2937?text=DH' },
//     ];
//     return (
//         <section className="py-20 px-4 bg-gray-50">
//             <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Success Stories</h2>
//             <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//                 {testimonials.map((testimonial, index) => (
//                     <div key={index} className="bg-white p-6 rounded-lg shadow">
//                         <p className="text-gray-600 mb-4">"{testimonial.text}"</p>
//                         <div className="flex items-center">
//                             <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" />
//                             <div>
//                                 <p className="font-bold text-gray-800">{testimonial.name}</p>
//                                 <p className="text-gray-500 text-sm">{testimonial.role}</p>
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </section>
//     );
// };

// ## 7. Call to Action Section
const CtaSection = () => (
    <section className="bg-blue-600 text-white text-center py-20 px-4">
        <h2 className="text-4xl font-bold mb-4">Your dream career starts here</h2>
        <p className="mb-8">Stop guessing. Start building your future with a clear, AI-powered plan.</p>
        <Link to="/resume-builder">
            <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition">
                Start Your Journey For Free
            </button>
        </Link>
    </section>
);

// ## 8. Footer (Icons Updated)
const Footer = () => (
    <footer className="py-12 px-4 text-gray-600">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
                <h3 className="text-xl font-bold text-gray-800">AI Career Coach</h3>
            </div>
            <div className="flex gap-6 my-4 md:my-0">
                <a href="#" className="hover:text-blue-600">Features</a>
                <a href="#" className="hover:text-blue-600">How it works</a>
                <a href="#" className="hover:text-blue-600">Templates</a>
                <a href="#" className="hover:text-blue-600">Pricing</a>
            </div>
            <div>
                <Link to="/resume-builder">
                   <button className="bg-blue-600 text-white font-semibold py-2 px-5 rounded-lg hover:bg-blue-700 transition">
                       Get Started
                   </button>
                </Link>
            </div>
        </div>
        <div className="border-t border-gray-200 mt-8 pt-8 max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; 2025 AI Career Coach. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
                <a href="#" className="text-gray-400 hover:text-blue-600"><Facebook size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-blue-600"><Twitter size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-blue-600"><Instagram size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-blue-600"><Linkedin size={20} /></a>
            </div>
        </div>
    </footer>
);


// ## Main App Component
export default function LandingPage() {
  return (
    <main>
      <HeroSection />
      <HowItWorksSection />
      <CoreFeaturesSection />
      <TemplatesSection />
      {/* <PricingSection />
      <TestimonialsSection /> */}
      <CtaSection />
      <Footer />
    </main>
  );
}

