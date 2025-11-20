import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HiLogout, HiUser, HiCog } from 'react-icons/hi';

interface DashboardHeaderProps {
  userName?: string;
  userEmail?: string;
  userRole?: 'LEADERSHIP' | 'EMPLOYEE';
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  userName = 'Jane Smith',
  userEmail = 'jane@bain.com',
  userRole = 'LEADERSHIP'
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSignOut = async () => {
    // In real app, this would clear session
    navigate('/login');
  };

  return (
    <header className="bg-white border-b border-gray-200 h-20 flex items-center px-8 sticky top-0 z-10">
      <div className="flex items-center justify-between w-full">
        {/* Left: Logo */}
        <Link to="/dashboard" className="flex items-center">
          <img
            src="/AI Aspire Logo.png"
            alt="AI Aspire"
            className="h-10 w-auto"
          />
        </Link>

        {/* Right: User Menu */}
        <div className="flex items-center space-x-6">
          {/* User Role Badge */}
          <div className="hidden md:flex items-center space-x-2">
            <span className="text-sm text-gray-600">
              {userName || userEmail}
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              userRole === 'LEADERSHIP'
                ? 'bg-[#FF6A13] text-white'
                : 'bg-gray-200 text-gray-700'
            }`}>
              {userRole === 'LEADERSHIP' ? 'Leadership' : 'Employee'}
            </span>
          </div>

          {/* User Dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-[#003865] text-white hover:bg-[#002847] transition-colors"
            >
              <HiUser className="w-5 h-5" />
            </button>

            {showMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-20">
                {/* User Info */}
                <div className="px-4 py-3 border-b border-gray-200">
                  <p className="text-sm font-semibold text-gray-900">
                    {userName || 'User'}
                  </p>
                  <p className="text-xs text-gray-600 mt-1">
                    {userEmail}
                  </p>
                  <p className="text-xs text-[#FF6A13] mt-1 font-medium">
                    {userRole === 'LEADERSHIP' ? 'Leadership Account' : 'Employee Account'}
                  </p>
                </div>

                {/* Menu Items */}
                <Link
                  to="/dashboard/settings"
                  className="flex items-center px-4 py-3 hover:bg-gray-50 transition-colors"
                  onClick={() => setShowMenu(false)}
                >
                  <HiCog className="w-5 h-5 text-gray-500 mr-3" />
                  <span className="text-sm text-gray-700">Settings</span>
                </Link>

                <button
                  onClick={handleSignOut}
                  className="w-full flex items-center px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                >
                  <HiLogout className="w-5 h-5 text-gray-500 mr-3" />
                  <span className="text-sm text-gray-700">Sign Out</span>
                </button>

                {/* Security Badge */}
                <div className="px-4 py-3 border-t border-gray-200 mt-2">
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <span>🔒 Secure Session</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;