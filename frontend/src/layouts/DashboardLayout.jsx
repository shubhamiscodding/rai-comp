// layouts/DashboardLayout.jsx

import Sidebar from '../components/Sidebar';

export default function DashboardLayout({ children }) {
  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        {/* The router will place the current page's content here */}
        {children}
      </main>
    </div>
  );
}