'use client';

import React from 'react';

interface DashboardTabsProps {
  activeTab: 'overview' | 'users' | 'projects' | 'media' | 'system' | 'upload';
  onTabChange: (tab: 'overview' | 'users' | 'projects' | 'media' | 'system' | 'upload') => void;
}

const DashboardTabs: React.FC<DashboardTabsProps> = ({ activeTab, onTabChange }) => {
  const tabs = ['overview', 'users', 'projects', 'media', 'upload', 'system'] as const;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default DashboardTabs;
