'use client';

import React from 'react';
import StatsCard from './StatsCard';
import RecentActivity from './RecentActivity';
import SystemMetrics from './SystemMetrics';

interface OverviewTabProps {
  stats: {
    totalUsers: number;
    totalProjects: number;
    totalMedia: number;
    activeUsers: number;
    publishedProjects: number;
    pendingProjects: number;
  };
  recentActivity: Array<{
    id: string;
    type: 'user' | 'project' | 'media' | 'system';
    action: string;
    description: string;
    timestamp: string;
    status: 'success' | 'pending' | 'error';
  }>;
  systemMetrics: {
    cpuUsage: number;
    memoryUsage: number;
    diskUsage: number;
    responseTime: number;
    uptime: string;
  };
}

const OverviewTab: React.FC<OverviewTabProps> = ({ stats, recentActivity, systemMetrics }) => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Users"
          value={stats.totalUsers}
          icon="U"
          bgColor="bg-blue-500"
        />
        <StatsCard
          title="Total Projects"
          value={stats.totalProjects}
          icon="P"
          bgColor="bg-green-500"
        />
        <StatsCard
          title="Active Users"
          value={stats.activeUsers}
          icon="A"
          bgColor="bg-purple-500"
        />
        <StatsCard
          title="Published Projects"
          value={stats.publishedProjects}
          icon="✓"
          bgColor="bg-indigo-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <RecentActivity activities={recentActivity} />
        <SystemMetrics
          cpuUsage={systemMetrics.cpuUsage}
          memoryUsage={systemMetrics.memoryUsage}
          diskUsage={systemMetrics.diskUsage}
          responseTime={systemMetrics.responseTime}
          uptime={systemMetrics.uptime}
        />
      </div>
    </div>
  );
};

export default OverviewTab;
