import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Simple Login Component
const SimpleLogin = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h1 className="text-2xl font-bold mb-6">AI Aspire Platform</h1>
        <form>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
              Email
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="email"
              type="email"
              placeholder="andrew@aiaspire.com"
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
              Password
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
              id="password"
              type="password"
              placeholder="demo123"
            />
          </div>
          <div className="flex items-center justify-between">
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
              type="button"
            >
              Sign In
            </button>
          </div>
        </form>
        <div className="mt-4 text-sm text-gray-600">
          <p>Demo credentials:</p>
          <p>• andrew@aiaspire.com / demo123</p>
          <p>• jane@bain.com / demo123</p>
        </div>
      </div>
    </div>
  );
};

// Simple Dashboard Component
const SimpleDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow">
        <div className="px-4 py-4">
          <h1 className="text-2xl font-bold">Dashboard</h1>
        </div>
      </div>
      <div className="p-4">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Welcome to AI Aspire Platform</h2>
          <p>This is the dashboard page.</p>
        </div>
      </div>
    </div>
  );
};

// Main App Component
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<SimpleLogin />} />
        <Route path="/dashboard" element={<SimpleDashboard />} />
        <Route path="/" element={<SimpleLogin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;