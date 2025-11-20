import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import DashboardHeader from './DashboardHeader';

interface DashboardLayoutProps {
  userRole?: 'LEADERSHIP' | 'EMPLOYEE';
  userName?: string;
  userEmail?: string;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  userRole = 'LEADERSHIP',
  userName = 'Jane Smith',
  userEmail = 'jane@bain.com'
}) => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar role={userRole} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <DashboardHeader
          userName={userName}
          userEmail={userEmail}
          userRole={userRole}
        />

        {/* Page Content */}
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;