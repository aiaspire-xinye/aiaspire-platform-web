import React from 'react';
import { HiShieldCheck, HiClock, HiDocumentText } from 'react-icons/hi';

const AuditLogs: React.FC = () => {
  // Mock audit log data
  const auditLogs = [
    { id: 1, user: 'Jane Smith', email: 'jane@bain.com', role: 'LEADERSHIP', action: 'LOGIN', details: 'User logged in successfully', ipAddress: '192.168.1.100', createdAt: '2024-01-24 14:30:00' },
    { id: 2, user: 'John Doe', email: 'john@bain.com', role: 'EMPLOYEE', action: 'PRODUCT_LAUNCH', details: 'Launched AI Aspire Chat', ipAddress: '192.168.1.101', createdAt: '2024-01-24 13:15:00' },
    { id: 3, user: 'Jane Smith', email: 'jane@bain.com', role: 'LEADERSHIP', action: 'USER_INVITE', details: 'Invited user: sarah@bain.com', ipAddress: '192.168.1.100', createdAt: '2024-01-24 12:00:00' },
    { id: 4, user: 'John Doe', email: 'john@bain.com', role: 'EMPLOYEE', action: 'PRODUCT_LAUNCH', details: 'Launched DeepLearning.AI', ipAddress: '192.168.1.101', createdAt: '2024-01-24 11:45:00' },
    { id: 5, user: 'Jane Smith', email: 'jane@bain.com', role: 'LEADERSHIP', action: 'SETTINGS_UPDATE', details: 'Updated company settings', ipAddress: '192.168.1.100', createdAt: '2024-01-24 10:30:00' },
    { id: 6, user: 'John Doe', email: 'john@bain.com', role: 'EMPLOYEE', action: 'LOGOUT', details: 'User logged out', ipAddress: '192.168.1.101', createdAt: '2024-01-23 18:00:00' },
    { id: 7, user: 'Jane Smith', email: 'jane@bain.com', role: 'LEADERSHIP', action: 'PRODUCT_LAUNCH', details: 'Launched AI Aspire Vision', ipAddress: '192.168.1.100', createdAt: '2024-01-23 16:45:00' },
    { id: 8, user: 'John Doe', email: 'john@bain.com', role: 'EMPLOYEE', action: 'LOGIN', details: 'User logged in successfully', ipAddress: '192.168.1.101', createdAt: '2024-01-23 09:00:00' },
  ];

  // Action counts
  const actionCounts = {
    LOGIN: 2,
    LOGOUT: 1,
    PRODUCT_LAUNCH: 3,
    USER_INVITE: 1,
    SETTINGS_UPDATE: 1,
  };

  const totalEvents = auditLogs.length;
  const activeUsers = 2;
  const actionTypes = Object.keys(actionCounts).length;

  const getActionColor = (action: string) => {
    switch (action) {
      case 'LOGIN':
      case 'LOGOUT':
        return 'bg-blue-100 text-blue-700';
      case 'PRODUCT_LAUNCH':
        return 'bg-green-100 text-green-700';
      case 'USER_INVITE':
        return 'bg-purple-100 text-purple-700';
      case 'SETTINGS_UPDATE':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#003865] mb-2">
          Audit Logs
        </h1>
        <p className="text-gray-600">
          Track all security-relevant actions and events in your organization
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-600 mb-1">Total Events</h3>
              <p className="text-3xl font-bold text-[#003865]">{totalEvents}</p>
              <p className="text-xs text-gray-500 mt-1">Last 30 days</p>
            </div>
            <HiDocumentText className="w-12 h-12 text-blue-500 opacity-50" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-600 mb-1">Active Users</h3>
              <p className="text-3xl font-bold text-[#003865]">{activeUsers}</p>
              <p className="text-xs text-gray-500 mt-1">Performed actions</p>
            </div>
            <HiShieldCheck className="w-12 h-12 text-green-500 opacity-50" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-600 mb-1">Action Types</h3>
              <p className="text-3xl font-bold text-[#003865]">{actionTypes}</p>
              <p className="text-xs text-gray-500 mt-1">Different actions</p>
            </div>
            <HiClock className="w-12 h-12 text-purple-500 opacity-50" />
          </div>
        </div>
      </div>

      {/* Action Summary */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-[#003865] mb-4">Action Summary</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {Object.entries(actionCounts).map(([action, count]) => (
            <div key={action} className="border border-gray-200 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">{action.replace(/_/g, ' ')}</p>
              <p className="text-2xl font-bold text-[#003865]">{count}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Audit Logs Table */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-[#003865]">Recent Activity</h2>
          <button className="text-[#003865] hover:text-[#002847] text-sm font-medium">
            Export CSV
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">User</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Action</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Details</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">IP Address</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
              </tr>
            </thead>
            <tbody>
              {auditLogs.map((log) => (
                <tr key={log.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div>
                      <p className="text-sm font-medium text-gray-800">{log.user}</p>
                      <p className="text-xs text-gray-500">{log.email}</p>
                      <span className={`inline-block mt-1 px-2 py-0.5 rounded text-xs font-medium ${
                        log.role === 'LEADERSHIP' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {log.role}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getActionColor(log.action)}`}>
                      {log.action.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-700">
                    {log.details}
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-500">
                    {log.ipAddress}
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-500">
                    {log.createdAt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info Box */}
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-purple-900 mb-2">About Audit Logs</h3>
        <ul className="space-y-2 text-purple-800 text-sm">
          <li>• Audit logs track all security-relevant actions in your organization</li>
          <li>• Logs are retained for 90 days by default</li>
          <li>• Only Leadership users can access audit logs</li>
          <li>• Export logs to CSV for compliance and reporting</li>
          <li>• Contact support for extended retention or advanced filtering</li>
        </ul>
      </div>
    </div>
  );
};

export default AuditLogs;