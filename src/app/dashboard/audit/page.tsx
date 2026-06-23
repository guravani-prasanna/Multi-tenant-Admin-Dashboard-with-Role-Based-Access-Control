'use client';

import { useState } from 'react';
import { useAuthStore } from '@/stores/auth-store';
import { getAuditLogsByTenant } from '@/lib/mock-data';
import { FiSearch, FiActivity, FiDownload, FiFilter } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function AuditLogPage() {
  const { currentTenantId, isSuperAdmin } = useAuthStore();
  const [search, setSearch] = useState('');
  
  const allLogs = currentTenantId 
    ? getAuditLogsByTenant(currentTenantId) 
    : isSuperAdmin() ? getAuditLogsByTenant('all') : [];

  const filteredLogs = allLogs.filter(log => 
    log.userName.toLowerCase().includes(search.toLowerCase()) || 
    log.details.toLowerCase().includes(search.toLowerCase()) ||
    log.action.toLowerCase().includes(search.toLowerCase())
  );

  const handleExport = () => {
    toast.success('Audit log export started (Demo)');
  };

  const getActionColor = (action: string) => {
    if (action.includes('created') || action.includes('login')) return 'text-success bg-success-bg border-success-border';
    if (action.includes('deleted') || action.includes('logout')) return 'text-error bg-error-bg border-error-border';
    if (action.includes('updated')) return 'text-info bg-info-bg border-info-border';
    return 'text-warning bg-warning-bg border-warning-border';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Audit Log</h1>
          <p className="text-text-secondary text-sm">Security and activity tracking for compliance</p>
        </div>
        
        <button className="btn btn-secondary" onClick={handleExport}>
          <FiDownload className="w-4 h-4" /> Export CSV
        </button>
      </div>

      <div className="glass-card p-4 flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input 
            type="text" 
            placeholder="Search by user, action, or details..." 
            className="form-input pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button className="btn btn-ghost border border-surface-border">
          <FiFilter className="w-4 h-4" /> Filter Options
        </button>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>User</th>
                <th>Action</th>
                <th>Details</th>
                <th>IP Address</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.length > 0 ? (
                filteredLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="text-sm text-text-secondary whitespace-nowrap">
                      {new Date(log.timestamp).toLocaleString()}
                    </td>
                    <td>
                      <div className="font-medium text-text-primary">{log.userName}</div>
                    </td>
                    <td>
                      <span className={`badge ${getActionColor(log.action)} font-mono text-[10px]`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="text-sm text-text-secondary max-w-md truncate" title={log.details}>
                      {log.details}
                    </td>
                    <td className="text-sm font-mono text-text-muted">
                      {log.ipAddress}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5}>
                    <div className="empty-state py-12">
                      <div className="empty-state-icon">
                        <FiActivity className="w-8 h-8" />
                      </div>
                      <h3 className="empty-state-title">No activity found</h3>
                      <p className="empty-state-text">No audit logs match your search criteria.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {filteredLogs.length > 0 && (
          <div className="p-4 border-t border-surface-border flex items-center justify-between">
            <span className="text-sm text-text-secondary">Showing {filteredLogs.length} events</span>
            <div className="pagination">
              <button className="pagination-btn" disabled>←</button>
              <button className="pagination-btn active">1</button>
              <button className="pagination-btn">2</button>
              <button className="pagination-btn">3</button>
              <button className="pagination-btn">→</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
