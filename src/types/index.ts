// ============================================================
// RBAC Types
// ============================================================

export type Role = 'super_admin' | 'tenant_admin' | 'editor' | 'viewer';

export type Permission =
  | 'users:read'
  | 'users:create'
  | 'users:update'
  | 'users:delete'
  | 'users:invite'
  | 'resources:read'
  | 'resources:create'
  | 'resources:update'
  | 'resources:delete'
  | 'audit:read'
  | 'settings:read'
  | 'settings:update'
  | 'tenants:read'
  | 'tenants:create'
  | 'tenants:update'
  | 'tenants:delete'
  | 'tenants:switch';

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  super_admin: [
    'users:read', 'users:create', 'users:update', 'users:delete', 'users:invite',
    'resources:read', 'resources:create', 'resources:update', 'resources:delete',
    'audit:read',
    'settings:read', 'settings:update',
    'tenants:read', 'tenants:create', 'tenants:update', 'tenants:delete', 'tenants:switch',
  ],
  tenant_admin: [
    'users:read', 'users:create', 'users:update', 'users:delete', 'users:invite',
    'resources:read', 'resources:create', 'resources:update', 'resources:delete',
    'audit:read',
    'settings:read', 'settings:update',
  ],
  editor: [
    'users:read',
    'resources:read', 'resources:create', 'resources:update',
    'audit:read',
    'settings:read',
  ],
  viewer: [
    'users:read',
    'resources:read',
    'audit:read',
    'settings:read',
  ],
};

export const ROLE_LABELS: Record<Role, string> = {
  super_admin: 'Super Admin',
  tenant_admin: 'Tenant Admin',
  editor: 'Editor',
  viewer: 'Viewer',
};

// ============================================================
// Tenant Types
// ============================================================

export interface TenantBranding {
  primaryColor: string;
  logoUrl: string;
}

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  branding: TenantBranding;
  createdAt: string;
  userCount: number;
  plan: 'free' | 'pro' | 'enterprise';
  status: 'active' | 'suspended' | 'trial';
}

// ============================================================
// User Types
// ============================================================

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: Role;
  tenantIds: string[];
  tenantRoles: Record<string, Role>; // tenantId -> role
  is2FAEnabled: boolean;
  status: 'active' | 'inactive' | 'pending';
  lastLogin: string;
  createdAt: string;
}

export interface AuthUser extends User {
  token: string;
}

// ============================================================
// Resource (Project) Types
// ============================================================

export type ResourceStatus = 'active' | 'archived' | 'draft';
export type ResourcePriority = 'low' | 'medium' | 'high' | 'critical';

export interface Resource {
  id: string;
  tenantId: string;
  name: string;
  description: string;
  status: ResourceStatus;
  priority: ResourcePriority;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  tags: string[];
  budget: number;
  progress: number;
}

// ============================================================
// Audit Log Types
// ============================================================

export type AuditAction =
  | 'user.created'
  | 'user.updated'
  | 'user.deleted'
  | 'user.invited'
  | 'user.login'
  | 'user.logout'
  | 'resource.created'
  | 'resource.updated'
  | 'resource.deleted'
  | 'settings.updated'
  | 'tenant.created'
  | 'tenant.updated';

export interface AuditLog {
  id: string;
  tenantId: string;
  userId: string;
  userName: string;
  action: AuditAction;
  details: string;
  metadata?: Record<string, string>;
  ipAddress: string;
  timestamp: string;
}

// ============================================================
// Pagination Types
// ============================================================

export interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: PaginationState;
}

// ============================================================
// Form / Filter Types
// ============================================================

export interface UserFilters {
  search: string;
  role: Role | 'all';
  status: 'active' | 'inactive' | 'pending' | 'all';
}

export interface ResourceFilters {
  search: string;
  status: ResourceStatus | 'all';
  priority: ResourcePriority | 'all';
}

export interface AuditFilters {
  search: string;
  action: AuditAction | 'all';
  dateFrom: string;
  dateTo: string;
}
