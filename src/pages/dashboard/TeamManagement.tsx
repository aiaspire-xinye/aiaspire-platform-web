import React from 'react';
import { HiUserCircle, HiMail, HiShieldCheck } from 'react-icons/hi';

const TeamManagement: React.FC = () => {
  // Mock team members data
  const teamMembers = [
    { id: 1, name: 'Jane Smith', email: 'jane@bain.com', role: 'LEADERSHIP', launches: 147, joinedDate: '2024-01-01' },
    { id: 2, name: 'John Doe', email: 'john@bain.com', role: 'EMPLOYEE', launches: 85, joinedDate: '2024-01-05' },
  ];

  // Mock products data
  const purchasedProducts = [
    { id: 'deeplearning', name: 'DeepLearning.AI', description: 'World-class AI education platform' },
    { id: 'chat', name: 'AI Aspire Chat', description: 'Enterprise AI, responsibly deployed' },
    { id: 'vision', name: 'AI Aspire Vision', description: 'Enterprise-grade data extraction' },
    { id: 'voice', name: 'AI Aspire Voice', description: 'Conversational AI for enterprise' },
  ];

  const lockedProducts = [
    { id: 'data', name: 'AI Aspire Data', description: 'Transform unstructured data into insights' },
    { id: 'code', name: 'AI Aspire Code', description: 'Coding for everyone' },
  ];

  const companyName = 'Bain & Company';
  const totalUsers = teamMembers.length;
  const activeProductsCount = purchasedProducts.length;
  const planType = 'Enterprise';

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#003865] mb-2">
            Team Management
          </h1>
          <p className="text-gray-600">
            Manage users and their access to AI products
          </p>
        </div>
        <button className="bg-[#003865] hover:bg-[#002847] text-white px-6 py-3 rounded-lg font-semibold transition-colors">
          + Invite User
        </button>
      </div>

      {/* Company Overview */}
      <div className="bg-gradient-to-r from-[#003865] to-[#002847] text-white rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">{companyName}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-gray-200 text-sm mb-1">Total Users</p>
            <p className="text-3xl font-bold">{totalUsers}</p>
          </div>
          <div>
            <p className="text-gray-200 text-sm mb-1">Active Products</p>
            <p className="text-3xl font-bold">{activeProductsCount}</p>
          </div>
          <div>
            <p className="text-gray-200 text-sm mb-1">Plan Type</p>
            <p className="text-2xl font-semibold capitalize">{planType}</p>
          </div>
        </div>
      </div>

      {/* Product Access Management */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-[#003865] mb-4">Purchased Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {purchasedProducts.map((product) => (
            <div
              key={product.id}
              className="border-2 border-green-200 bg-green-50 rounded-lg p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-800">{product.name}</h3>
                <span className="text-xs bg-green-600 text-white px-2 py-1 rounded">Active</span>
              </div>
              <p className="text-sm text-gray-600">{product.description}</p>
            </div>
          ))}
        </div>

        {lockedProducts.length > 0 && (
          <>
            <h3 className="text-lg font-semibold text-gray-700 mt-6 mb-3">Available for Purchase</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {lockedProducts.map((product) => (
                <div
                  key={product.id}
                  className="border-2 border-gray-200 bg-gray-50 rounded-lg p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-600">{product.name}</h3>
                    <span className="text-xs bg-gray-400 text-white px-2 py-1 rounded">Locked</span>
                  </div>
                  <p className="text-sm text-gray-500">{product.description}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Team Members Table */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-[#003865] mb-4">Team Members</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">User</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Email</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Role</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Activity</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Joined</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {teamMembers.map((member) => (
                <tr key={member.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      <HiUserCircle className="w-8 h-8 text-gray-400" />
                      <span className="font-medium text-gray-800">
                        {member.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2 text-gray-600">
                      <HiMail className="w-4 h-4" />
                      <span className="text-sm">{member.email}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                      member.role === 'LEADERSHIP'
                        ? 'bg-purple-100 text-purple-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {member.role === 'LEADERSHIP' && <HiShieldCheck className="w-3 h-3 mr-1" />}
                      {member.role}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-600">
                    {member.launches} launches
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-500">
                    {new Date(member.joinedDate).toLocaleDateString()}
                  </td>
                  <td className="py-4 px-4">
                    <button className="text-[#003865] hover:text-[#002847] text-sm font-medium">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">Team Management Features</h3>
        <ul className="space-y-2 text-blue-800 text-sm">
          <li>• Invite new users to join your organization</li>
          <li>• Assign roles and permissions (Leadership vs Employee)</li>
          <li>• Track user activity and product adoption</li>
          <li>• All users in your company have access to purchased products</li>
          <li>• Contact support to purchase additional products</li>
        </ul>
      </div>
    </div>
  );
};

export default TeamManagement;