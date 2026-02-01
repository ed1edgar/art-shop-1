'use client';

import React from 'react';

interface SystemMetricsProps {
  cpuUsage: number;
  memoryUsage: number;
  diskUsage: number;
  responseTime: number;
  uptime: string;
}

const SystemMetrics: React.FC<SystemMetricsProps> = ({ 
  cpuUsage, 
  memoryUsage, 
  diskUsage, 
  responseTime, 
  uptime 
}) => {
  const getMetricColor = (value: number) => {
    if (value < 50) return 'text-green-600';
    if (value < 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getProgressBarColor = (value: number) => {
    if (value < 50) return 'bg-green-500';
    if (value < 80) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">System Metrics</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm font-medium text-gray-700 mb-1">
              <span>CPU Usage</span>
              <span className={getMetricColor(cpuUsage)}>{cpuUsage.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${getProgressBarColor(cpuUsage)}`}
                style={{ width: `${cpuUsage}%` }}
              ></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm font-medium text-gray-700 mb-1">
              <span>Memory Usage</span>
              <span className={getMetricColor(memoryUsage)}>{memoryUsage.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${getProgressBarColor(memoryUsage)}`}
                style={{ width: `${memoryUsage}%` }}
              ></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm font-medium text-gray-700 mb-1">
              <span>Disk Usage</span>
              <span className={getMetricColor(diskUsage)}>{diskUsage.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${getProgressBarColor(diskUsage)}`}
                style={{ width: `${diskUsage}%` }}
              ></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-500">Response Time</p>
              <p className="text-lg font-semibold text-gray-900">{responseTime.toFixed(0)}ms</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-gray-500">Uptime</p>
              <p className="text-lg font-semibold text-gray-900">{uptime}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemMetrics;
