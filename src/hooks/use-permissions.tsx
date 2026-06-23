'use client';

import { useAuthStore } from '@/stores/auth-store';
import { Permission, Role, ROLE_PERMISSIONS } from '@/types';

/**
 * Hook to check permissions and render UI conditionally
 */
export function usePermissions() {
  const { hasPermission, hasAnyPermission, getCurrentRole, isSuperAdmin, user, currentTenantId } = useAuthStore();

  const role = getCurrentRole();

  return {
    role,
    user,
    currentTenantId,
    isSuperAdmin: isSuperAdmin(),
    hasPermission,
    hasAnyPermission,

    // Convenience helpers
    canCreateUsers: hasPermission('users:create'),
    canEditUsers: hasPermission('users:update'),
    canDeleteUsers: hasPermission('users:delete'),
    canInviteUsers: hasPermission('users:invite'),

    canCreateResources: hasPermission('resources:create'),
    canEditResources: hasPermission('resources:update'),
    canDeleteResources: hasPermission('resources:delete'),

    canViewAudit: hasPermission('audit:read'),
    canEditSettings: hasPermission('settings:update'),
    canManageTenants: hasPermission('tenants:read'),
    canSwitchTenants: hasPermission('tenants:switch'),
  };
}

/**
 * Hook to get navigation items based on current role
 */
export function useNavigation() {
  const { role, isSuperAdmin, hasPermission } = usePermissions();

  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      href: '/dashboard',
      icon: 'dashboard',
      visible: true,
    },
    {
      id: 'users',
      label: 'User Management',
      href: '/dashboard/users',
      icon: 'users',
      visible: hasPermission('users:read'),
    },
    {
      id: 'products',
      label: 'Products',
      href: '/dashboard/products',
      icon: 'resources',
      visible: hasPermission('resources:read'),
    },
    {
      id: 'audit',
      label: 'Audit Log',
      href: '/dashboard/audit',
      icon: 'audit',
      visible: hasPermission('audit:read'),
    },
    {
      id: 'settings',
      label: 'Settings',
      href: '/dashboard/settings',
      icon: 'settings',
      visible: hasPermission('settings:read'),
    },
    {
      id: 'tenants',
      label: 'Tenants',
      href: '/dashboard/tenants',
      icon: 'tenants',
      visible: isSuperAdmin,
    },
  ];

  return navItems.filter(item => item.visible);
}

/**
 * Guard component - renders children only if permission is met
 */
export function PermissionGate({
  permission,
  permissions,
  requireAll = false,
  fallback = null,
  children,
}: {
  permission?: Permission;
  permissions?: Permission[];
  requireAll?: boolean;
  fallback?: React.ReactNode;
  children: React.ReactNode;
}) {
  const { hasPermission, hasAnyPermission, getCurrentRole } = useAuthStore();
  const role = getCurrentRole();

  if (!role) return fallback;

  if (permission) {
    return hasPermission(permission) ? <>{children}</> : <>{fallback}</>;
  }

  if (permissions) {
    if (requireAll) {
      const hasAll = permissions.every(p => ROLE_PERMISSIONS[role].includes(p));
      return hasAll ? <>{children}</> : <>{fallback}</>;
    }
    return hasAnyPermission(permissions) ? <>{children}</> : <>{fallback}</>;
  }

  return <>{children}</>;
}

/**
 * Role gate - renders only for specific roles
 */
export function RoleGate({
  roles,
  fallback = null,
  children,
}: {
  roles: Role[];
  fallback?: React.ReactNode;
  children: React.ReactNode;
}) {
  const { getCurrentRole } = useAuthStore();
  const role = getCurrentRole();

  if (!role || !roles.includes(role)) return <>{fallback}</>;
  return <>{children}</>;
}
