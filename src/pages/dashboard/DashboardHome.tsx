import React from 'react';
import ProductCard from '../../components/dashboard/ProductCard';

const DashboardHome: React.FC = () => {
  // Mock data - in real app would come from API
  const userRole = 'LEADERSHIP';
  const userName = 'Jane Smith';
  const userEmail = 'jane@bain.com';
  const companyName = 'Bain & Company';

  // Product data - matching original URLs from ai_aspire_webapp
  const allProducts = [
    {
      id: 'deeplearning',
      name: 'DeepLearning.AI',
      description: 'World-class AI education platform offering courses, specializations, and certifications taught by Andrew Ng and industry leaders.',
      isActive: true,
      url: 'https://corporate.deeplearning.ai/aiaspire',
      iconUrl: '/images/partners/deeplearning.png'
    },
    {
      id: 'chat',
      name: 'AI Aspire Chat',
      description: 'Enterprise AI, responsibly deployed. Harness LLMs with enterprise-grade governance, control, and transparency.',
      isActive: true,
      url: 'https://chat.aiaspire.ai',
      iconUrl: null
    },
    {
      id: 'vision',
      name: 'AI Aspire Vision',
      description: 'Turning raw data into enterprise intelligence. Enterprise-grade data extraction from documents to images.',
      isActive: true,
      url: 'https://va.landing.ai/demo/doc-extraction',
      iconUrl: '/images/partners/landing.jpg'
    },
    {
      id: 'voice',
      name: 'AI Aspire Voice',
      description: 'Bring conversational AI to the enterprise. From customer service to internal ops.',
      isActive: true,
      url: '/products/voice',
      iconUrl: null
    },
    {
      id: 'data',
      name: 'AI Aspire Data',
      description: 'Transform unstructured data into high-value, structured insights—consistently and cohesively.',
      isActive: false,
      url: 'https://data.aiaspire.ai',
      iconUrl: null
    },
    {
      id: 'code',
      name: 'AI Aspire Code',
      description: 'Coding for everyone. You write it, we code it. Type what you want, AI Aspire Code builds it with real apps.',
      isActive: false,
      url: null,
      iconUrl: null
    }
  ];

  // Mock purchased products (all active products)
  const purchasedProducts = ['deeplearning', 'chat', 'vision', 'voice'];

  // Determine which products to display based on role
  let productsToDisplay = allProducts.map(product => {
    const hasAccess = purchasedProducts.includes(product.id);
    let status: 'available' | 'locked' | 'coming-soon';

    if (!product.isActive) {
      status = 'coming-soon';
    } else if (hasAccess) {
      status = 'available';
    } else {
      status = 'locked';
    }

    return {
      ...product,
      hasAccess,
      status,
      iconUrl: product.id === 'deeplearning' ? '/deeplearning-logo.png' : undefined,
      productUrl: product.url || undefined
    };
  });

  if (userRole === 'LEADERSHIP') {
    // Leadership sees all products
    productsToDisplay.sort((a, b) => {
      const statusOrder = { available: 0, locked: 1, 'coming-soon': 2 };
      return statusOrder[a.status] - statusOrder[b.status];
    });
  } else {
    // Employees only see purchased products
    productsToDisplay = productsToDisplay.filter(p => p.hasAccess);
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold text-[#003865] mb-2">
          Welcome back, {userName.split(' ')[0]}!
        </h1>
        <p className="text-gray-600">
          {userRole === 'LEADERSHIP'
            ? 'Access your analytics, team management, and all AI Aspire products.'
            : 'Access your AI Aspire products and tools.'}
        </p>
      </div>

      {/* Company Info */}
      <div className="bg-gradient-to-r from-[#003865] to-[#002847] text-white rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold mb-1">{companyName}</h2>
            <p className="text-gray-200">
              {purchasedProducts.length} {purchasedProducts.length === 1 ? 'product' : 'products'} available
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-200">Plan Type</p>
            <p className="text-lg font-semibold capitalize">Enterprise</p>
          </div>
        </div>
      </div>

      {/* Quick Stats (Leadership Only) */}
      {userRole === 'LEADERSHIP' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-[#FF6A13]">
            <h3 className="text-sm font-medium text-gray-600 mb-1">Total Users</h3>
            <p className="text-3xl font-bold text-[#003865]">2</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
            <h3 className="text-sm font-medium text-gray-600 mb-1">Active Products</h3>
            <p className="text-3xl font-bold text-[#003865]">
              {purchasedProducts.length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
            <h3 className="text-sm font-medium text-gray-600 mb-1">This Month</h3>
            <p className="text-3xl font-bold text-[#003865]">117</p>
            <p className="text-xs text-gray-500 mt-1">Product Launches</p>
          </div>
        </div>
      )}

      {/* Products Section */}
      <div>
        <h2 className="text-2xl font-bold text-[#003865] mb-6">
          {userRole === 'LEADERSHIP' ? 'AI Product Suite' : 'Your AI Products'}
        </h2>

        {userRole === 'LEADERSHIP' && (
          <p className="text-gray-600 mb-6">
            Manage your organization's AI product portfolio. Purchase additional products to expand your team's capabilities.
          </p>
        )}

        {productsToDisplay.length === 0 ? (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
            <p className="text-yellow-800">
              {userRole === 'LEADERSHIP'
                ? 'No products available. Contact AI Aspire sales to get started.'
                : 'No products available. Contact your administrator to purchase products.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productsToDisplay.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                description={product.description || ''}
                iconUrl={product.iconUrl}
                hasAccess={product.hasAccess}
                status={product.status}
                productUrl={product.productUrl}
              />
            ))}
          </div>
        )}
      </div>

      {/* Upgrade CTA (Leadership Only - if they don't have all products) */}
      {userRole === 'LEADERSHIP' && purchasedProducts.length < allProducts.length && (
        <div className="bg-gradient-to-r from-[#FF6A13] to-[#E55A0A] text-white rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-2">Unlock More AI Capabilities</h3>
          <p className="text-gray-100 mb-4">
            Your organization has access to {purchasedProducts.length} of {allProducts.length} available products.
            Expand your AI toolkit to empower your team with additional capabilities.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-[#FF6A13] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Contact Sales
          </a>
        </div>
      )}

      {/* Help Section */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">Need Help Getting Started?</h3>
        <p className="text-blue-800 mb-4">
          Explore our comprehensive guides and tutorials to make the most of your AI Aspire products.
        </p>
        <div className="flex gap-4">
          <a
            href="/contact"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
          >
            Contact Support
          </a>
          <a
            href="/white-paper"
            className="inline-block bg-white hover:bg-gray-50 text-blue-600 px-6 py-2 rounded-lg font-semibold border border-blue-600 transition-colors"
          >
            View Documentation
          </a>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;