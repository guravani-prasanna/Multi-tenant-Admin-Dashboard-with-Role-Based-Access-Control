'use client';

import { useState } from 'react';
import { useAuthStore } from '@/stores/auth-store';
import { getResourcesByTenant } from '@/lib/mock-data';
import { usePermissions, PermissionGate } from '@/hooks/use-permissions';
import { FiSearch, FiPlus, FiEdit2, FiTrash2, FiClock, FiCheckCircle, FiArchive, FiTag, FiBox } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function ResourcesPage() {
  const { currentTenantId, isSuperAdmin } = useAuthStore();
  const { canCreateResources, canEditResources, canDeleteResources } = usePermissions();
  
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const allResources = currentTenantId 
    ? getResourcesByTenant(currentTenantId) 
    : isSuperAdmin() ? getResourcesByTenant('all') : [];

  const filteredResources = allResources.filter(resource => {
    const matchesSearch = resource.name.toLowerCase().includes(search.toLowerCase()) || 
                          resource.description.toLowerCase().includes(search.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || resource.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleDelete = (resourceId: string) => {
    toast.success('Resource deleted successfully (Demo)');
  };

  const handleCreate = () => {
    toast.success('Resource creation modal opened (Demo)');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <FiCheckCircle className="w-4 h-4 text-success" />;
      case 'draft': return <FiClock className="w-4 h-4 text-warning" />;
      case 'archived': return <FiArchive className="w-4 h-4 text-text-muted" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Products</h1>
          <p className="text-text-secondary text-sm">Manage your organization's products and assets</p>
        </div>
        
        <PermissionGate permission="resources:create">
          <button className="btn btn-primary" onClick={handleCreate}>
            <FiPlus className="w-4 h-4" /> Create Product
          </button>
        </PermissionGate>
      </div>

      <div className="glass-card p-4 flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input 
            type="text" 
            placeholder="Search projects..." 
            className="form-input pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-4">
          <select 
            className="form-select w-40"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.length > 0 ? (
          filteredResources.map((resource, idx) => (
            <div 
              key={resource.id} 
              className={`glass-card p-5 flex flex-col group hover:-translate-y-1 transition-all duration-300 stagger-${(idx % 6) + 1}`}
              style={{ animationFillMode: 'both', animationName: 'slideUp', animationDuration: '400ms' }}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  {getStatusIcon(resource.status)}
                  <span className={`badge badge-${resource.status === 'active' ? 'success' : resource.status === 'draft' ? 'warning' : 'neutral'} capitalize`}>
                    {resource.status}
                  </span>
                </div>
                
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <PermissionGate permission="resources:update">
                    <button className="btn-icon text-text-secondary hover:text-accent-primary hover:bg-accent-primary-glow" title="Edit">
                      <FiEdit2 className="w-4 h-4" />
                    </button>
                  </PermissionGate>
                  <PermissionGate permission="resources:delete">
                    <button 
                      className="btn-icon text-text-secondary hover:text-error hover:bg-error-bg" 
                      title="Delete"
                      onClick={() => handleDelete(resource.id)}
                    >
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </PermissionGate>
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-text-primary mb-2 line-clamp-1" title={resource.name}>
                {resource.name}
              </h3>
              
              <p className="text-sm text-text-secondary mb-4 line-clamp-2 flex-1">
                {resource.description}
              </p>
              
              <div className="mb-4">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-text-secondary">Progress</span>
                  <span className="text-text-primary font-medium">{resource.progress}%</span>
                </div>
                <div className="progress-bar h-1.5">
                  <div 
                    className={`progress-bar-fill ${resource.progress === 100 ? 'bg-success' : ''}`} 
                    style={{ width: `${resource.progress}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="flex items-center gap-2 mb-4 flex-wrap">
                {resource.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="tag">
                    <FiTag className="w-3 h-3" /> {tag}
                  </span>
                ))}
                {resource.tags.length > 3 && (
                  <span className="tag">+{resource.tags.length - 3}</span>
                )}
              </div>
              
              <div className="border-t border-surface-border pt-4 flex justify-between items-center text-xs text-text-muted mt-auto">
                <span>By {resource.createdBy}</span>
                <span>{new Date(resource.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full empty-state py-12 glass-card">
            <div className="empty-state-icon">
              <FiBox className="w-8 h-8" />
            </div>
            <h3 className="empty-state-title">No projects found</h3>
            <p className="empty-state-text">No resources match your current filter criteria.</p>
            <PermissionGate permission="resources:create">
              <button className="btn btn-primary mt-6" onClick={handleCreate}>
                Create First Project
              </button>
            </PermissionGate>
          </div>
        )}
      </div>
    </div>
  );
}
