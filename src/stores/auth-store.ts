'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Role, Permission, ROLE_PERMISSIONS, Tenant } from '@/types';
import { MOCK_USERS, DEMO_CREDENTIALS, MOCK_TENANTS } from '@/lib/mock-data';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  currentTenantId: string | null;
  currentTenant: Tenant | null;
  lastActivity: number;
  is2FAVerified: boolean;
  needs2FA: boolean;
  needsTenantSelection: boolean;

  // Actions
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string; needs2FA?: boolean; needsTenantSelection?: boolean }>;
  verify2FA: (code: string) => Promise<{ success: boolean; error?: string }>;
  selectTenant: (tenantId: string) => void;
  switchTenant: (tenantId: string) => void;
  logout: () => void;
  updateActivity: () => void;
  checkInactivity: () => boolean;

  // Permission helpers
  hasPermission: (permission: Permission) => boolean;
  hasAnyPermission: (permissions: Permission[]) => boolean;
  getCurrentRole: () => Role | null;
  isSuperAdmin: () => boolean;
}

const INACTIVITY_TIMEOUT = 30 * 60 * 1000; // 30 minutes

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      currentTenantId: null,
      currentTenant: null,
      lastActivity: Date.now(),
      is2FAVerified: false,
      needs2FA: false,
      needsTenantSelection: false,

      login: async (email: string, password: string) => {
        const cred = DEMO_CREDENTIALS[email.toLowerCase()];
        if (!cred || cred.password !== password) {
          return { success: false, error: 'Invalid email or password. Please try again.' };
        }

        const user = MOCK_USERS.find(u => u.id === cred.userId);
        if (!user) {
          return { success: false, error: 'User account not found.' };
        }

        if (user.status === 'inactive') {
          return { success: false, error: 'Your account has been deactivated. Contact your administrator.' };
        }

        const token = `jwt_${btoa(JSON.stringify({ userId: user.id, exp: Date.now() + 86400000 }))}`;

        // Check if 2FA is enabled
        if (user.is2FAEnabled) {
          set({
            user,
            token,
            isAuthenticated: false,
            needs2FA: true,
            is2FAVerified: false,
            needsTenantSelection: false,
            lastActivity: Date.now(),
          });
          return { success: true, needs2FA: true };
        }

        // Check if multi-tenant user
        if (user.tenantIds.length > 1) {
          set({
            user,
            token,
            isAuthenticated: true,
            needs2FA: false,
            is2FAVerified: true,
            needsTenantSelection: true,
            lastActivity: Date.now(),
          });
          return { success: true, needsTenantSelection: true };
        }

        // Single tenant - auto-select
        const tenantId = user.tenantIds[0];
        const tenant = MOCK_TENANTS.find(t => t.id === tenantId) || null;

        set({
          user,
          token,
          isAuthenticated: true,
          currentTenantId: tenantId,
          currentTenant: tenant,
          needs2FA: false,
          is2FAVerified: true,
          needsTenantSelection: false,
          lastActivity: Date.now(),
        });

        return { success: true };
      },

      verify2FA: async (code: string) => {
        // Accept any 6-digit code for demo
        if (code.length !== 6 || !/^\d+$/.test(code)) {
          return { success: false, error: 'Please enter a valid 6-digit code.' };
        }

        const { user } = get();
        if (!user) return { success: false, error: 'Session expired. Please log in again.' };

        if (user.tenantIds.length > 1) {
          set({
            isAuthenticated: true,
            is2FAVerified: true,
            needs2FA: false,
            needsTenantSelection: true,
            lastActivity: Date.now(),
          });
          return { success: true };
        }

        const tenantId = user.tenantIds[0];
        const tenant = MOCK_TENANTS.find(t => t.id === tenantId) || null;

        set({
          isAuthenticated: true,
          is2FAVerified: true,
          needs2FA: false,
          needsTenantSelection: false,
          currentTenantId: tenantId,
          currentTenant: tenant,
          lastActivity: Date.now(),
        });

        return { success: true };
      },

      selectTenant: (tenantId: string) => {
        const tenant = MOCK_TENANTS.find(t => t.id === tenantId) || null;
        set({
          currentTenantId: tenantId,
          currentTenant: tenant,
          needsTenantSelection: false,
          lastActivity: Date.now(),
        });
      },

      switchTenant: (tenantId: string) => {
        const tenant = tenantId === 'all' ? null : MOCK_TENANTS.find(t => t.id === tenantId) || null;
        set({
          currentTenantId: tenantId === 'all' ? null : tenantId,
          currentTenant: tenant,
          lastActivity: Date.now(),
        });
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          currentTenantId: null,
          currentTenant: null,
          is2FAVerified: false,
          needs2FA: false,
          needsTenantSelection: false,
          lastActivity: Date.now(),
        });
      },

      updateActivity: () => {
        set({ lastActivity: Date.now() });
      },

      checkInactivity: () => {
        const { lastActivity, isAuthenticated } = get();
        if (!isAuthenticated) return false;
        return Date.now() - lastActivity > INACTIVITY_TIMEOUT;
      },

      hasPermission: (permission: Permission) => {
        const role = get().getCurrentRole();
        if (!role) return false;
        return ROLE_PERMISSIONS[role].includes(permission);
      },

      hasAnyPermission: (permissions: Permission[]) => {
        const role = get().getCurrentRole();
        if (!role) return false;
        return permissions.some(p => ROLE_PERMISSIONS[role].includes(p));
      },

      getCurrentRole: () => {
        const { user, currentTenantId } = get();
        if (!user) return null;
        if (user.role === 'super_admin') return 'super_admin';
        if (currentTenantId && user.tenantRoles[currentTenantId]) {
          return user.tenantRoles[currentTenantId];
        }
        return user.role;
      },

      isSuperAdmin: () => {
        const { user } = get();
        return user?.role === 'super_admin';
      },
    }),
    {
      name: 'nexus-auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
        currentTenantId: state.currentTenantId,
        currentTenant: state.currentTenant,
        is2FAVerified: state.is2FAVerified,
        lastActivity: state.lastActivity,
      }),
    }
  )
);
