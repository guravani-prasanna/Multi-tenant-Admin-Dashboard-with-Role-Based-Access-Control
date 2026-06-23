'use client';

import { useAuthStore } from '@/stores/auth-store';
import { getDashboardStats } from '@/lib/mock-data';
import { usePermissions } from '@/hooks/use-permissions';
import { FiUsers, FiBox, FiActivity, FiHardDrive, FiTrendingUp } from 'react-icons/fi';

export default function DashboardPage() {
  const { currentTenantId, currentTenant, user } = useAuthStore();
  const { role } = usePermissions();

  // If no tenant is selected and user is not super admin (this shouldn't happen normally)
  if (!currentTenantId && role !== 'super_admin') {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">!</div>
        <h2 className="empty-state-title">No Organization Selected</h2>
        <p className="empty-state-text">Please select an organization to view its dashboard.</p>
      </div>
    );
  }

  const stats = getDashboardStats(currentTenantId);

  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      trend: '+12%',
      trendUp: true,
      icon: <FiUsers className="w-6 h-6" />,
      color: 'from-blue-500/20 to-blue-500/5',
      iconColor: 'text-blue-500',
    },
    {
      title: 'Active Projects',
      value: stats.activeProjects,
      trend: '+5%',
      trendUp: true,
      icon: <FiBox className="w-6 h-6" />,
      color: 'from-accent-primary/20 to-accent-primary/5',
      iconColor: 'text-accent-primary',
    },
    {
      title: 'Recent Activity',
      value: stats.recentActivity,
      trend: '-2%',
      trendUp: false,
      icon: <FiActivity className="w-6 h-6" />,
      color: 'from-success/20 to-success/5',
      iconColor: 'text-success',
    },
    {
      title: 'Storage Used',
      value: `${stats.storageUsed}%`,
      trend: '+1%',
      trendUp: true,
      icon: <FiHardDrive className="w-6 h-6" />,
      color: 'from-warning/20 to-warning/5',
      iconColor: 'text-warning',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-text-primary mb-1">
            {currentTenantId === null ? 'Global Overview' : `Welcome back, ${user?.name.split(' ')[0]}`}
          </h1>
          <p className="text-text-secondary text-sm">
            Here's what's happening {currentTenant ? `at ${currentTenant.name}` : 'across all organizations'} today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-text-secondary">Role:</span>
          <span className="badge badge-accent px-3 py-1 capitalize">
            {(currentTenantId ? user?.tenantRoles[currentTenantId] : user?.role)?.replace('_', ' ')}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, idx) => (
          <div 
            key={stat.title} 
            className={`glass-card p-6 relative overflow-hidden group stagger-${idx + 1}`}
            style={{ animationFillMode: 'both', animationName: 'slideUp', animationDuration: '400ms' }}
          >
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} rounded-full blur-3xl -mr-10 -mt-10 transition-transform group-hover:scale-110`}></div>
            
            <div className="flex items-start justify-between relative z-10">
              <div>
                <p className="text-text-secondary text-sm font-medium mb-1">{stat.title}</p>
                <h3 className="text-3xl font-bold text-text-primary">{stat.value}</h3>
              </div>
              <div className={`w-12 h-12 rounded-xl bg-bg-tertiary flex items-center justify-center ${stat.iconColor} shadow-sm border border-surface-border`}>
                {stat.icon}
              </div>
            </div>
            
            <div className="mt-4 flex items-center gap-2 relative z-10">
              <span className={`text-xs font-semibold flex items-center gap-1 ${stat.trendUp ? 'text-success' : 'text-error'}`}>
                {stat.trendUp ? <FiTrendingUp className="w-3 h-3" /> : <FiTrendingUp className="w-3 h-3 rotate-180" />}
                {stat.trend}
              </span>
              <span className="text-xs text-text-muted">vs last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="glass-card p-6 animate-slide-up stagger-5">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 p-3 rounded-lg bg-bg-tertiary border border-surface-border hover:border-accent-primary transition-colors group">
              <div className="w-8 h-8 rounded bg-accent-primary/10 text-accent-primary flex items-center justify-center group-hover:bg-accent-primary group-hover:text-white transition-colors">
                <FiUsers className="w-4 h-4" />
              </div>
              <div className="text-left flex-1">
                <p className="text-sm font-medium text-text-primary group-hover:text-accent-primary transition-colors">Invite Team Member</p>
                <p className="text-xs text-text-muted">Add a new user to {currentTenant?.name || 'an organization'}</p>
              </div>
            </button>
            
            <button className="w-full flex items-center gap-3 p-3 rounded-lg bg-bg-tertiary border border-surface-border hover:border-accent-primary transition-colors group">
              <div className="w-8 h-8 rounded bg-success/10 text-success flex items-center justify-center group-hover:bg-success group-hover:text-white transition-colors">
                <FiBox className="w-4 h-4" />
              </div>
              <div className="text-left flex-1">
                <p className="text-sm font-medium text-text-primary group-hover:text-success transition-colors">Create Project</p>
                <p className="text-xs text-text-muted">Initialize a new resource container</p>
              </div>
            </button>
            
            <button className="w-full flex items-center gap-3 p-3 rounded-lg bg-bg-tertiary border border-surface-border hover:border-accent-primary transition-colors group">
              <div className="w-8 h-8 rounded bg-warning/10 text-warning flex items-center justify-center group-hover:bg-warning group-hover:text-white transition-colors">
                <FiActivity className="w-4 h-4" />
              </div>
              <div className="text-left flex-1">
                <p className="text-sm font-medium text-text-primary group-hover:text-warning transition-colors">View Reports</p>
                <p className="text-xs text-text-muted">Generate analytics and audit exports</p>
              </div>
            </button>
          </div>
        </div>

        {/* System Status */}
        <div className="lg:col-span-2 glass-card p-6 animate-slide-up stagger-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-text-primary">System Health</h3>
            <span className="badge badge-success px-2 py-1">All Systems Operational</span>
          </div>
          
          <div className="flex-1 flex flex-col justify-center gap-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-text-secondary font-medium">API Response Time</span>
                <span className="text-sm text-text-primary font-bold">42ms</span>
              </div>
              <div className="progress-bar">
                <div className="progress-bar-fill w-[15%] bg-success"></div>
              </div>
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-text-secondary font-medium">Database Load</span>
                <span className="text-sm text-text-primary font-bold">28%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-bar-fill w-[28%] bg-info"></div>
              </div>
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-text-secondary font-medium">Storage Capacity</span>
                <span className="text-sm text-text-primary font-bold">{stats.storageUsed}%</span>
              </div>
              <div className="progress-bar">
                <div className={`progress-bar-fill w-[${stats.storageUsed}%] ${stats.storageUsed > 80 ? 'bg-error' : stats.storageUsed > 60 ? 'bg-warning' : 'bg-success'}`}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
