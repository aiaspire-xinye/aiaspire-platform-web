import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const Analytics: React.FC = () => {
  // Mock data for charts
  const dailyUsageData = [
    { date: '2024-01-15', launches: 12 },
    { date: '2024-01-16', launches: 18 },
    { date: '2024-01-17', launches: 25 },
    { date: '2024-01-18', launches: 22 },
    { date: '2024-01-19', launches: 30 },
    { date: '2024-01-20', launches: 28 },
    { date: '2024-01-21', launches: 35 },
    { date: '2024-01-22', launches: 42 },
    { date: '2024-01-23', launches: 38 },
    { date: '2024-01-24', launches: 45 },
  ];

  const productUsageData = [
    { name: 'DeepLearning.AI', launches: 85 },
    { name: 'AI Aspire Chat', launches: 72 },
    { name: 'AI Aspire Vision', launches: 45 },
    { name: 'AI Aspire Voice', launches: 30 },
  ];

  const recentActivity = [
    { user: 'Jane Smith', product: 'DeepLearning.AI', event: 'Product Launch', date: '2024-01-24 14:30' },
    { user: 'John Doe', product: 'AI Aspire Chat', event: 'Product Launch', date: '2024-01-24 13:15' },
    { user: 'Jane Smith', product: 'AI Aspire Vision', event: 'Product Launch', date: '2024-01-24 11:45' },
    { user: 'John Doe', product: 'AI Aspire Voice', event: 'Product Launch', date: '2024-01-24 10:20' },
    { user: 'Jane Smith', product: 'DeepLearning.AI', event: 'Product Launch', date: '2024-01-24 09:00' },
  ];

  // Summary stats
  const totalLaunches = 295;
  const activeUsers = 2;
  const totalUsers = 2;
  const adoptionRate = 100;
  const avgLaunchesPerUser = 147;

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#003865] mb-2">
          Analytics Dashboard
        </h1>
        <p className="text-gray-600">
          Track product usage and adoption across your organization
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
          <h3 className="text-sm font-medium text-gray-600 mb-1">Total Launches</h3>
          <p className="text-3xl font-bold text-[#003865]">{totalLaunches}</p>
          <p className="text-xs text-gray-500 mt-1">Last 30 days</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
          <h3 className="text-sm font-medium text-gray-600 mb-1">Active Users</h3>
          <p className="text-3xl font-bold text-[#003865]">{activeUsers}</p>
          <p className="text-xs text-gray-500 mt-1">of {totalUsers} total</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500">
          <h3 className="text-sm font-medium text-gray-600 mb-1">Adoption Rate</h3>
          <p className="text-3xl font-bold text-[#003865]">{adoptionRate}%</p>
          <p className="text-xs text-gray-500 mt-1">User engagement</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-[#FF6A13]">
          <h3 className="text-sm font-medium text-gray-600 mb-1">Avg per User</h3>
          <p className="text-3xl font-bold text-[#003865]">{avgLaunchesPerUser}</p>
          <p className="text-xs text-gray-500 mt-1">Launches per active user</p>
        </div>
      </div>

      {/* Daily Usage Chart */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-[#003865] mb-4">Daily Product Launches</h2>
        <p className="text-sm text-gray-600 mb-6">Track how often your team is using AI products over time</p>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={dailyUsageData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 12, fill: '#6b7280' }}
              tickFormatter={(value) => {
                const date = new Date(value);
                return `${date.getMonth() + 1}/${date.getDate()}`;
              }}
            />
            <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} />
            <Tooltip
              labelFormatter={(value) => {
                const date = new Date(value as string);
                return date.toLocaleDateString();
              }}
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '6px' }}
            />
            <Line
              type="monotone"
              dataKey="launches"
              stroke="#003865"
              strokeWidth={2}
              dot={{ fill: '#003865', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Product Usage Chart */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-[#003865] mb-4">Product Usage Breakdown</h2>
        <p className="text-sm text-gray-600 mb-6">See which products are most popular in your organization</p>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={productUsageData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12, fill: '#6b7280' }}
              angle={-20}
              textAnchor="end"
              height={80}
            />
            <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} />
            <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '6px' }} />
            <Bar dataKey="launches" fill="#FF6A13" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-[#003865] mb-4">Recent Activity</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">User</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Product</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Event</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentActivity.map((item, idx) => (
                <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-700">
                    {item.user}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">
                    {item.product}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">
                    <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                      {item.event}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-500">
                    {item.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Analytics;