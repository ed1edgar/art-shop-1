'use client';

import React from 'react';

interface PricingSectionProps {
  isForSale: boolean;
  price?: number;
  onIsForSaleChange: (isForSale: boolean) => void;
  onPriceChange: (price: number) => void;
}

const PricingSection: React.FC<PricingSectionProps> = ({
  isForSale,
  price,
  onIsForSaleChange,
  onPriceChange
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={isForSale}
            onChange={(e) => onIsForSaleChange(e.target.checked)}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="text-sm font-medium text-black">Available for sale</span>
        </label>
      </div>
      
      {isForSale && (
        <div>
          <label htmlFor="price" className="block text-sm font-medium text-black mb-2">
            Price ($)
          </label>
          <input
            type="number"
            id="price"
            value={price || ''}
            onChange={(e) => onPriceChange(parseFloat(e.target.value) || 0)}
            min="0"
            step="0.01"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            placeholder="0.00"
          />
        </div>
      )}
    </div>
  );
};

export default PricingSection;
