import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutGrid,
    FileText,
    Search,
    Mail,
    Map,
    LogOut,
    Sparkles,
    ChevronFirst,
    History as HistoryIcon
} from 'lucide-react';

export default function Sidebar({ isSidebarOpen, setIsSidebarOpen }) {
    const location = useLocation();

    const mainNavLinks = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutGrid },
        { name: 'Resume Builder', path: '/resume-builder', icon: FileText },
        { name: 'Resume Analyzer', path: '/resume-analyzer', icon: Search },
        { name: 'Cover Letter', path: '/cover-letter', icon: Mail },
        { name: 'Career Roadmap', path: '/career-roadmap', icon: Map },
        { name: 'History', path: '/history', icon: HistoryIcon },
    ];

    const bottomNavLinks = [
        { name: 'Logout', path: '/logout', icon: LogOut },
    ];

    const NavLink = ({ name, icon: Icon, path }) => {
        const isActive = location.pathname.startsWith(path);
        return (
            <Link
                to={path}
                className={`flex items-center py-2.5 px-4 my-1 rounded-lg transition-colors duration-200 ${
                    isActive
                        ? 'bg-teal-700 text-white'
                        : 'text-teal-100 hover:bg-teal-700 hover:text-white'
                } ${
                    !isSidebarOpen && "justify-center" // This is the key change to center the icon
                }`}
            >
                <Icon size={20} />
                <span className={`overflow-hidden transition-all ${isSidebarOpen ? "w-52 ml-3" : "w-0"}`}>
                    {name}
                </span>
            </Link>
        );
    };

    return (
        <aside className={`h-screen fixed transition-all duration-300 ${isSidebarOpen ? "w-64" : "w-20"}`}>
            <nav className="h-full flex flex-col bg-teal-800 border-r shadow-sm">
                <div className={`p-4 pb-2 flex ${isSidebarOpen ? 'justify-between' : 'justify-center'} items-center`}>
                    <Link to="/dashboard" className={`flex items-center text-2xl font-bold overflow-hidden transition-all ${isSidebarOpen ? "w-48" : "w-0"}`}>
                        <Sparkles className="mr-2 text-teal-300 flex-shrink-0" />
                        <span className="text-white">AI Career Coach</span>
                    </Link>
                    <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 rounded-lg bg-teal-700 hover:bg-teal-600">
                        <ChevronFirst className={`transition-transform duration-300 text-white ${!isSidebarOpen && 'rotate-180'}`} />
                    </button>
                </div>

                <ul className="flex-1 px-3">
                    {mainNavLinks.map((link) => (
                        <NavLink key={link.name} {...link} />
                    ))}
                </ul>

                <div className="border-t border-teal-700 flex flex-col p-3">
                    {bottomNavLinks.map((link) => (
                        <NavLink key={link.name} {...link} />
                    ))}
                    <div className={`flex items-center overflow-hidden transition-all mt-4 ${isSidebarOpen ? "w-52" : "w-0"}`}>
                        <div className="text-center text-xs text-teal-300">
                            <p>AI Career Coach</p>
                            <p>© 2025 All Rights Reserved</p>
                        </div>
                    </div>
                </div>
            </nav>
        </aside>
    );
}

