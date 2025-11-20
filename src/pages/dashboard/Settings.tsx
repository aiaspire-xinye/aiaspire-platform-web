import React, { useState } from 'react';
import { HiUser, HiMail, HiLockClosed, HiShieldCheck, HiBell } from 'react-icons/hi';

const Settings: React.FC = () => {
  // Mock user data
  const user = {
    name: 'Jane Smith',
    email: 'jane@bain.com',
    role: 'LEADERSHIP',
    companyName: 'Bain & Company'
  };

  const [notifications, setNotifications] = useState({
    email: true,
    productUpdates: true,
    securityAlerts: true,
    weeklyReports: user.role === 'LEADERSHIP'
  });

  const handleToggle = (key: keyof typeof notifications) => {
    if (key === 'securityAlerts') return; // Security alerts cannot be disabled
    if (key === 'weeklyReports' && user.role !== 'LEADERSHIP') return; // Weekly reports only for leadership
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#003865] mb-2">
          Settings
        </h1>
        <p className="text-gray-600">
          Manage your account preferences and security settings
        </p>
      </div>

      {/* Profile Settings */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center space-x-3 mb-6">
          <HiUser className="w-6 h-6 text-[#003865]" />
          <h2 className="text-xl font-bold text-[#003865]">Profile Information</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              defaultValue={user.name}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003865]"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <HiMail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="email"
                defaultValue={user.email}
                disabled
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Email cannot be changed. Contact support if you need to update it.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Role
            </label>
            <div className="relative">
              <HiShieldCheck className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={user.role}
                disabled
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed capitalize"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Role is assigned by your organization administrator
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Company
            </label>
            <input
              type="text"
              value={user.companyName}
              disabled
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
            />
          </div>

          <div className="pt-4">
            <button className="bg-[#003865] hover:bg-[#002847] text-white px-6 py-2 rounded-lg font-semibold transition-colors">
              Save Changes
            </button>
          </div>
        </div>
      </div>

      {/* Security Settings */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center space-x-3 mb-6">
          <HiLockClosed className="w-6 h-6 text-[#003865]" />
          <h2 className="text-xl font-bold text-[#003865]">Security</h2>
        </div>

        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Change Password</h3>
            <div className="space-y-3">
              <input
                type="password"
                placeholder="Current Password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003865]"
              />
              <input
                type="password"
                placeholder="New Password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003865]"
              />
              <input
                type="password"
                placeholder="Confirm New Password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003865]"
              />
            </div>
            <button className="mt-3 bg-[#003865] hover:bg-[#002847] text-white px-6 py-2 rounded-lg font-semibold transition-colors">
              Update Password
            </button>
          </div>

          <div className="pt-6 border-t border-gray-200">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Two-Factor Authentication</h3>
            <p className="text-sm text-gray-600 mb-3">
              Add an extra layer of security to your account
            </p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">2FA Status</span>
              <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-xs font-semibold">
                Disabled
              </span>
            </div>
            <button className="mt-3 border border-[#003865] text-[#003865] hover:bg-[#003865] hover:text-white px-6 py-2 rounded-lg font-semibold transition-colors">
              Enable 2FA
            </button>
          </div>

          <div className="pt-6 border-t border-gray-200">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Active Sessions</h3>
            <p className="text-sm text-gray-600 mb-3">
              You are currently signed in on this device
            </p>
            <button className="text-red-600 hover:text-red-700 text-sm font-medium">
              Sign out all other sessions
            </button>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center space-x-3 mb-6">
          <HiBell className="w-6 h-6 text-[#003865]" />
          <h2 className="text-xl font-bold text-[#003865]">Notifications</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <h3 className="text-sm font-medium text-gray-700">Email Notifications</h3>
              <p className="text-xs text-gray-500">Receive email updates about your account</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={notifications.email}
                onChange={() => handleToggle('email')}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#003865]"></div>
            </label>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <h3 className="text-sm font-medium text-gray-700">Product Updates</h3>
              <p className="text-xs text-gray-500">Get notified about new features and products</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={notifications.productUpdates}
                onChange={() => handleToggle('productUpdates')}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#003865]"></div>
            </label>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <div>
              <h3 className="text-sm font-medium text-gray-700">Security Alerts</h3>
              <p className="text-xs text-gray-500">Important notifications about your account security</p>
            </div>
            <label className="relative inline-flex items-center">
              <input type="checkbox" className="sr-only peer" checked disabled />
              <div className="w-11 h-6 bg-gray-400 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gray-500 cursor-not-allowed"></div>
            </label>
          </div>
          <p className="text-xs text-gray-500">
            Security alerts cannot be disabled
          </p>

          <div className="flex items-center justify-between py-3">
            <div>
              <h3 className="text-sm font-medium text-gray-700">Weekly Reports</h3>
              <p className="text-xs text-gray-500">Receive weekly usage summaries (Leadership only)</p>
            </div>
            <label className={`relative inline-flex items-center ${user.role === 'LEADERSHIP' ? 'cursor-pointer' : ''}`}>
              <input
                type="checkbox"
                className="sr-only peer"
                checked={notifications.weeklyReports}
                disabled={user.role !== 'LEADERSHIP'}
                onChange={() => handleToggle('weeklyReports')}
              />
              <div className={`w-11 h-6 ${user.role === 'LEADERSHIP' ? 'bg-gray-200 peer-checked:bg-[#003865]' : 'bg-gray-300'} rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all ${user.role !== 'LEADERSHIP' ? 'cursor-not-allowed' : 'cursor-pointer'}`}></div>
            </label>
          </div>
        </div>
      </div>

      {/* Danger Zone - Leadership Only */}
      {user.role === 'LEADERSHIP' && (
        <div className="bg-white rounded-lg shadow p-6 border-2 border-red-200">
          <h2 className="text-xl font-bold text-red-600 mb-4">Danger Zone</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-700">Delete Account</h3>
                <p className="text-xs text-gray-500">
                  Permanently delete your account and all associated data
                </p>
              </div>
              <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors text-sm">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;