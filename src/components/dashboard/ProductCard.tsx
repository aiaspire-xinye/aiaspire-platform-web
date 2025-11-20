import React, { useState } from 'react';
import { HiLockClosed, HiClock, HiArrowRight } from 'react-icons/hi';

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  iconUrl?: string;
  hasAccess: boolean;
  status: 'available' | 'locked' | 'coming-soon';
  productUrl?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  description,
  iconUrl,
  hasAccess,
  status,
  productUrl
}) => {
  const [isLaunching, setIsLaunching] = useState(false);

  const handleClick = async () => {
    if (status === 'available') {
      setIsLaunching(true);

      // Simulate launching product
      setTimeout(() => {
        console.log(`Launching product: ${id}`);
        window.open(productUrl || 'https://example.com', '_blank');
        setIsLaunching(false);
      }, 1000);
    }
  };

  return (
    <div
      className={`relative rounded-xl border-2 p-6 transition-all duration-200 ${
        status === 'available'
          ? 'border-[#003865] bg-white shadow-md hover:shadow-2xl hover:border-[#002847] cursor-pointer hover:scale-[1.03] hover:-translate-y-1'
          : status === 'locked'
          ? 'border-gray-300 bg-gray-50 hover:shadow-lg hover:border-[#FF6A13] transition-all duration-200'
          : 'border-gray-300 bg-gray-50'
      }`}
      onClick={handleClick}
    >
      {/* Status Badge */}
      {status !== 'available' && (
        <div className="absolute top-4 right-4">
          {status === 'locked' && (
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-gray-200 text-gray-700 text-xs font-semibold">
              <HiLockClosed className="w-3 h-3 mr-1" />
              Locked
            </span>
          )}
          {status === 'coming-soon' && (
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">
              <HiClock className="w-3 h-3 mr-1" />
              Coming Soon
            </span>
          )}
        </div>
      )}

      {/* Icon (if provided) or Gradient Background */}
      <div className={`w-16 h-16 rounded-lg flex items-center justify-center mb-4 transition-all duration-200 ${
        status === 'available'
          ? iconUrl
            ? 'bg-white border-2 border-[#003865] hover:border-[#002847]'
            : 'bg-gradient-to-br from-[#003865] to-[#FF6A13] hover:shadow-lg'
          : 'bg-gray-300'
      }`}>
        {iconUrl ? (
          <img src={iconUrl} alt={name} className="w-12 h-12 object-contain" />
        ) : (
          <span className="text-2xl font-bold text-white">
            {name.charAt(name.lastIndexOf(' ') + 1)}
          </span>
        )}
      </div>

      {/* Product Name */}
      <h3 className={`text-xl font-bold mb-2 ${
        status === 'available' ? 'text-[#003865]' : 'text-gray-600'
      }`}>
        {name}
      </h3>

      {/* Description */}
      <p className={`text-sm mb-4 ${
        status === 'available' ? 'text-gray-700' : 'text-gray-500'
      }`}>
        {description}
      </p>

      {/* Action Button */}
      <div className="mt-4">
        {status === 'available' && (
          <button
            className="w-full bg-[#003865] hover:bg-[#002847] text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={(e) => {
              e.stopPropagation();
              handleClick();
            }}
            disabled={isLaunching}
          >
            <span>{isLaunching ? 'Launching...' : 'Launch'}</span>
            {!isLaunching && <HiArrowRight className="w-4 h-4" />}
          </button>
        )}
        {status === 'locked' && (
          <a
            href="/contact"
            className="w-full bg-[#FF6A13] hover:bg-[#E55A0A] text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center"
          >
            Contact Sales
          </a>
        )}
        {status === 'coming-soon' && (
          <button
            className="w-full bg-blue-100 text-blue-700 font-semibold py-3 px-4 rounded-lg cursor-not-allowed"
            disabled
          >
            Coming Soon
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;