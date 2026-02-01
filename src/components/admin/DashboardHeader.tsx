'use client';

import React from 'react';

interface DashboardHeaderProps {
  systemHealth: 'good' | 'warning' | 'error';
  onRefresh: () => void;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ systemHealth, onRefresh }) => {
  const getHealthColor = (health: string) => {
    switch (health) {
      case 'good': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      case 'error': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-1">Monitor and manage your application</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${getHealthColor(systemHealth)} bg-opacity-10`}>
              <div className={`w-3 h-3 rounded-full ${getHealthColor(systemHealth).replace('text-', 'bg-')}`}></div>
              <span className="text-sm font-medium capitalize">{systemHealth}</span>
            </div>
            <button 
              onClick={onRefresh}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Refresh
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
