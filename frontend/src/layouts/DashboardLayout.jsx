import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';

export default function DashboardLayout({ children }) {
  // 1. State to manage the sidebar's open/closed status
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />

      <main
        className={`flex-1 p-8 transition-all duration-300 ease-in-out ${
          isSidebarOpen ? 'ml-62' : 'ml-20'
        }`}
      >
        {children}
      </main>
    </div>
  );
}
