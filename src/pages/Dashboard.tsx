import React from 'react';
import { motion } from 'framer-motion';
import { HiUsers, HiCube, HiChartBar, HiLogout } from 'react-icons/hi';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../types/auth';

export const Dashboard: React.FC = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const stats = [
    { name: 'Total Users', value: '12', icon: HiUsers, color: 'bg-blue-500' },
    { name: 'Active Products', value: '3', icon: HiCube, color: 'bg-green-500' },
    { name: 'Monthly Usage', value: '156', icon: HiChartBar, color: 'bg-purple-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-sm text-gray-600 mt-1">
                Welcome back, {user?.name || user?.email}
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 transition-colors"
            >
              <HiLogout className="mr-2 h-5 w-5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Company Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow p-6 mb-8"
        >
          <h2 className="text-xl font-semibold mb-4">Company Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-600">Company</p>
              <p className="text-lg font-medium">{user?.company_name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Plan</p>
              <p className="text-lg font-medium capitalize">{user?.company_plan}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Your Role</p>
              <p className="text-lg font-medium capitalize">
                {user?.role === UserRole.LEADERSHIP ? 'Leadership' : 'Employee'}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Stats - Only for Leadership */}
        {user?.role === UserRole.LEADERSHIP && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
          >
            {stats.map((stat, index) => (
              <div key={stat.name} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Products Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-xl font-semibold mb-4">Available Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Sample Product Cards */}
            <ProductCard
              name="DeepLearning.AI"
              description="AI courses and certifications"
              available={true}
            />
            <ProductCard
              name="AI Chat Assistant"
              description="Enterprise chat solution"
              available={true}
            />
            <ProductCard
              name="Voice Interview"
              description="AI-powered interview platform"
              available={false}
            />
          </div>
        </motion.div>
      </main>
    </div>
  );
};

interface ProductCardProps {
  name: string;
  description: string;
  available: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ name, description, available }) => {
  return (
    <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="p-2 bg-primary/10 rounded-lg">
          <HiCube className="h-6 w-6 text-primary" />
        </div>
        {available ? (
          <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
            Available
          </span>
        ) : (
          <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full">
            Locked
          </span>
        )}
      </div>
      <h3 className="text-lg font-semibold mb-2">{name}</h3>
      <p className="text-sm text-gray-600 mb-4">{description}</p>
      <button
        className={`w-full py-2 px-4 rounded-md text-sm font-medium transition-colors ${
          available
            ? 'bg-primary text-white hover:bg-primary-dark'
            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
        }`}
        disabled={!available}
      >
        {available ? 'Launch' : 'Contact Sales'}
      </button>
    </div>
  );
};