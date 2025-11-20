import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiHome, HiChartBar, HiUserGroup, HiCog, HiClipboardList } from 'react-icons/hi';

interface SidebarProps {
  role: 'LEADERSHIP' | 'EMPLOYEE';
}

const Sidebar: React.FC<SidebarProps> = ({ role }) => {
  const location = useLocation();
  const pathname = location.pathname;

  const navItems = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: HiHome,
      roles: ['LEADERSHIP', 'EMPLOYEE']
    },
    {
      name: 'Analytics',
      href: '/dashboard/analytics',
      icon: HiChartBar,
      roles: ['LEADERSHIP']
    },
    {
      name: 'Team Management',
      href: '/dashboard/team',
      icon: HiUserGroup,
      roles: ['LEADERSHIP']
    },
    {
      name: 'Audit Logs',
      href: '/dashboard/audit',
      icon: HiClipboardList,
      roles: ['LEADERSHIP']
    },
    {
      name: 'Settings',
      href: '/dashboard/settings',
      icon: HiCog,
      roles: ['LEADERSHIP', 'EMPLOYEE']
    }
  ];

  const filteredItems = navItems.filter(item => item.roles.includes(role));

  return (
    <aside className="w-64 bg-[#003865] text-white min-h-screen sticky top-0 overflow-y-auto">
      <div className="p-6">
        <nav className="space-y-2">
          {filteredItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                to={item.href}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-[#FF6A13] text-white shadow-lg'
                    : 'text-gray-300 hover:bg-[#002847] hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Enterprise Features Badge */}
        <div className="mt-12 pt-6 border-t border-[#004d8c]">
          <div className="bg-[#002847] rounded-lg p-4">
            <h3 className="text-sm font-semibold mb-2">Enterprise Features</h3>
            <ul className="text-xs space-y-1 text-gray-300">
              <li>✓ SOC 2 Type II</li>
              <li>✓ GDPR Compliant</li>
              <li>✓ FedRAMP Ready</li>
              <li>✓ SSO Integration</li>
            </ul>
          </div>
        </div>

        {/* Help Link */}
        <div className="mt-6">
          <Link
            to="/contact"
            className="block text-center px-4 py-2 bg-[#002847] rounded-lg hover:bg-[#FF6A13] transition-colors text-sm"
          >
            Need Help?
          </Link>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;