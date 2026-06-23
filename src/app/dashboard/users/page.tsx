'use client';

import { useState } from 'react';
import { useAuthStore } from '@/stores/auth-store';
import { getUsersByTenant } from '@/lib/mock-data';
import { usePermissions, PermissionGate } from '@/hooks/use-permissions';
import { FiSearch, FiFilter, FiMoreVertical, FiPlus, FiEdit2, FiTrash2, FiShield, FiUsers } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function UsersPage() {
  const { currentTenantId, isSuperAdmin } = useAuthStore();
  const { canCreateUsers, canEditUsers, canDeleteUsers, canInviteUsers } = usePermissions();
  
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const allUsers = currentTenantId 
    ? getUsersByTenant(currentTenantId) 
    : isSuperAdmin() ? getUsersByTenant('all') : [];

  const filteredUsers = allUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase()) || 
                          user.email.toLowerCase().includes(search.toLowerCase());
    
    // Role filter handling (simplified for demo)
    const userRole = currentTenantId ? user.tenantRoles[currentTenantId] : user.role;
    const matchesRole = roleFilter === 'all' || userRole === roleFilter;
    
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleDelete = (userId: string) => {
    toast.success('User removed from organization (Demo)');
  };

  const handleInvite = () => {
    toast.success('Invitation sent to new user (Demo)');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">User Management</h1>
          <p className="text-text-secondary text-sm">Manage team members and their roles</p>
        </div>
        
        <PermissionGate permissions={['users:create', 'users:invite']} requireAll={false}>
          <button className="btn btn-primary" onClick={handleInvite}>
            <FiPlus className="w-4 h-4" /> Add User
          </button>
        </PermissionGate>
      </div>

      <div className="glass-card p-4 flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input 
            type="text" 
            placeholder="Search by name or email..." 
            className="form-input pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-4">
          <select 
            className="form-select w-40"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="all">All Roles</option>
            <option value="super_admin">Super Admin</option>
            <option value="tenant_admin">Tenant Admin</option>
            <option value="editor">Editor</option>
            <option value="viewer">Viewer</option>
          </select>
          <select 
            className="form-select w-40"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th>2FA</th>
                <th>Last Login</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => {
                  const role = currentTenantId ? (user.tenantRoles[currentTenantId] || user.role) : user.role;
                  return (
                    <tr key={user.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="avatar avatar-sm">{user.name.charAt(0)}</div>
                          <div>
                            <div className="font-medium text-text-primary">{user.name}</div>
                            <div className="text-xs text-text-muted">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="badge badge-neutral capitalize">
                          {role.replace('_', ' ')}
                        </span>
                      </td>
                      <td>
                        <span className={`badge badge-${user.status === 'active' ? 'success' : user.status === 'pending' ? 'warning' : 'error'}`}>
                          {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                        </span>
                      </td>
                      <td>
                        {user.is2FAEnabled ? (
                          <span className="text-success flex items-center gap-1 text-xs">
                            <FiShield className="w-3 h-3" /> Enabled
                          </span>
                        ) : (
                          <span className="text-text-muted text-xs">Disabled</span>
                        )}
                      </td>
                      <td className="text-text-secondary text-sm">
                        {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'Never'}
                      </td>
                      <td className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <PermissionGate permission="users:update">
                            <button className="btn-icon text-text-secondary hover:text-accent-primary hover:bg-accent-primary-glow transition-colors" title="Edit User">
                              <FiEdit2 className="w-4 h-4" />
                            </button>
                          </PermissionGate>
                          
                          <PermissionGate permission="users:delete">
                            <button 
                              className="btn-icon text-text-secondary hover:text-error hover:bg-error-bg transition-colors" 
                              title="Remove User"
                              onClick={() => handleDelete(user.id)}
                            >
                              <FiTrash2 className="w-4 h-4" />
                            </button>
                          </PermissionGate>
                          
                          {!canEditUsers && !canDeleteUsers && (
                            <span className="text-text-muted text-xs">No actions</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6}>
                    <div className="empty-state py-12">
                      <div className="empty-state-icon">
                        <FiUsers className="w-8 h-8" />
                      </div>
                      <h3 className="empty-state-title">No users found</h3>
                      <p className="empty-state-text">No users match your current filter criteria.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {filteredUsers.length > 0 && (
          <div className="p-4 border-t border-surface-border flex items-center justify-between">
            <span className="text-sm text-text-secondary">Showing {filteredUsers.length} users</span>
            <div className="pagination">
              <button className="pagination-btn" disabled>←</button>
              <button className="pagination-btn active">1</button>
              <button className="pagination-btn" disabled>→</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
