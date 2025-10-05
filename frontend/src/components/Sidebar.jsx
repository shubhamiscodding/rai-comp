// components/Sidebar.jsx

import React from 'react';
import { Link, useLocation } from 'react-router-dom';

// --- Placeholder for Icons ---
const Icon = ({ name }) => (
  <div className="w-5 h-5 bg-teal-400 mr-3 rounded-sm"></div>
);

export default function Sidebar() {
  const location = useLocation();

  const mainNavLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: 'grid' },
    { name: 'Resume Builder', path: '/resume-builder', icon: 'file-text' },
    { name: 'Find Jobs', path: '/find-jobs', icon: 'briefcase' },
    { name: 'Cover Letter', path: '/cover-letter', icon: 'mail' },
    { name: 'Interview AI', path: '/interview-ai', icon: 'message-square' },
    { name: 'Billing', path: '/billing', icon: 'credit-card' },
  ];

  const bottomNavLinks = [
    { name: 'Settings', path: '/settings', icon: 'settings' },
    { name: 'Logout', path: '/logout', icon: 'log-out' },
  ];

  const NavLink = ({ name, icon, path }) => {
    const isActive = location.pathname === path;

    return (
      <Link
        to={path}
        className={`flex items-center px-4 py-2.5 rounded-lg font-medium text-sm transition-colors duration-200 ${
          isActive
            ? 'bg-teal-700 text-white'
            : 'text-teal-100 hover:bg-teal-700'
        }`}
      >
        <Icon name={icon} />
        <span>{name}</span>
      </Link>
    );
  };

  return (
    <aside className="w-64 h-screen bg-teal-800 text-white flex flex-col fixed">
      {/* Logo Section */}
      <div className="px-6 py-5 border-b border-teal-700">
        <h1 className="text-2xl font-bold flex items-center">
          <span className="w-4 h-4 bg-white rounded-full mr-2"></span>
          resume.ai
        </h1>
      </div>

      <div className="flex-1 flex flex-col justify-between p-4">
        {/* Main Navigation */}
        <nav className="flex flex-col space-y-2">
          {mainNavLinks.map((link) => (
            <NavLink key={link.name} {...link} />
          ))}
        </nav>

        {/* Bottom Section */}
        <div>
          <nav className="flex flex-col space-y-2">
            {bottomNavLinks.map((link) => (
              <NavLink key={link.name} {...link} />
            ))}
          </nav>
          <div className="mt-6 pt-4 border-t border-teal-700 text-center text-xs text-teal-300">
            <p>resume.ai</p>
            <p>© 2025 All Rights Reserved</p>
          </div>
        </div>
      </div>
    </aside>
  );
}