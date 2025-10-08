import React from 'react';
import { Link, useLocation } from 'react-router-dom';
// 1. Import all necessary icons, including ChevronFirst for the toggle button
import {
  LayoutGrid,
  FileText,
  Search,
  Mail,
  Map,
  Settings,
  LogOut,
  Sparkles,
  ChevronFirst,
} from 'lucide-react';

// 2. The component now accepts props to control its state
export default function Sidebar({ isSidebarOpen, setIsSidebarOpen }) {
  const location = useLocation();

  const mainNavLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutGrid },
    { name: 'Resume Builder', path: '/resume-builder', icon: FileText },
    { name: 'Resume Analyzer', path: '/resume-analyzer', icon: Search },
    { name: 'Cover Letter', path: '/cover-letter', icon: Mail },
    { name: 'Career Roadmap', path: '/career-roadmap', icon: Map },
  ];

  const bottomNavLinks = [
    { name: 'Settings', path: '/settings', icon: Settings },
    { name: 'Logout', path: '/logout', icon: LogOut },
  ];

  const NavLink = ({ name, icon: Icon, path }) => {
    const isActive = location.pathname.startsWith(path);

    return (
      <Link
        to={path}
        className={`flex items-center p-3 my-1 rounded-lg font-medium text-sm transition-colors duration-200 ${
          isActive
            ? 'bg-teal-700 text-white'
            : 'text-teal-100 hover:bg-teal-700'
        } ${!isSidebarOpen && 'justify-center'}`} // Center icon when collapsed
      >
        {Icon && <Icon className={`${isSidebarOpen && 'mr-3'}`} size={20} />}
        {isSidebarOpen && <span>{name}</span>}
      </Link>
    );
  };

  return (
    // 3. The width of the sidebar is now dynamic
    <aside className={`h-screen bg-teal-800 text-white flex flex-col fixed transition-all duration-300 ease-in-out ${isSidebarOpen ? 'w-64' : 'w-20'}`}>
      <div className={`p-4 pb-2 flex ${isSidebarOpen ? 'justify-between' : 'justify-center'} items-center`}>
        {/* The logo's visibility is controlled */}
        <div className={`flex items-center text-2xl font-bold overflow-hidden transition-all ${isSidebarOpen ? 'w-auto' : 'w-0'}`}>
          <Sparkles className="mr-2 text-teal-300" />
          <span className={`${!isSidebarOpen && 'opacity-0'}`}>AI Coach</span>
        </div>
        {/* 4. This button now correctly uses the prop to toggle the state */}
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 rounded-lg bg-teal-700 hover:bg-teal-600">
          <ChevronFirst className={`transition-transform duration-300 ${!isSidebarOpen && 'rotate-180'}`} />
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-between p-4">
        <nav className="flex flex-col">
          {mainNavLinks.map((link) => (
            <NavLink key={link.name} {...link} />
          ))}
        </nav>
        <div>
          <nav className="flex flex-col">
            {bottomNavLinks.map((link) => (
              <NavLink key={link.name} {...link} />
            ))}
          </nav>
          {/* 5. The footer text fades out when collapsed */}
          <div className={`mt-6 pt-4 border-t border-teal-700 text-center text-xs text-teal-300 transition-opacity ${!isSidebarOpen && 'opacity-0'}`}>
            <p>AI Career Coach</p>
            <p>© 2025 All Rights Reserved</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

