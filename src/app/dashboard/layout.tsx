'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/stores/auth-store';
import { useNavigation } from '@/hooks/use-permissions';
import {
  FiHome,
  FiUsers,
  FiBox,
  FiActivity,
  FiSettings,
  FiGrid,
  FiMenu,
  FiX,
  FiLogOut,
  FiChevronDown,
  FiBell,
} from 'react-icons/fi';
import { MOCK_TENANTS } from '@/lib/mock-data';

const iconMap: Record<string, React.ReactNode> = {
  dashboard: <FiHome className="w-5 h-5" />,
  users:     <FiUsers className="w-5 h-5" />,
  resources: <FiBox className="w-5 h-5" />,
  audit:     <FiActivity className="w-5 h-5" />,
  settings:  <FiSettings className="w-5 h-5" />,
  tenants:   <FiGrid className="w-5 h-5" />,
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router   = useRouter();
  const pathname = usePathname();
  const {
    user, isAuthenticated, currentTenant, currentTenantId,
    switchTenant, logout, updateActivity, checkInactivity, isSuperAdmin,
  } = useAuthStore();
  const navItems = useNavigation();

  const [sidebarOpen,   setSidebarOpen]   = useState(false);
  const [userMenuOpen,  setUserMenuOpen]  = useState(false);
  const [tenantMenuOpen, setTenantMenuOpen] = useState(false);

  /* ── Auth guard + inactivity timer ── */
  useEffect(() => {
    if (!isAuthenticated) { router.push('/login'); return; }

    const tick = setInterval(() => {
      if (checkInactivity()) { logout(); router.push('/login'); }
    }, 60_000);

    const bump = () => updateActivity();
    ['mousemove', 'keydown', 'click', 'touchstart'].forEach(e => window.addEventListener(e, bump));
    return () => {
      clearInterval(tick);
      ['mousemove', 'keydown', 'click', 'touchstart'].forEach(e => window.removeEventListener(e, bump));
    };
  }, [isAuthenticated, checkInactivity, logout, updateActivity, router]);

  /* Close menus on route change */
  useEffect(() => {
    setSidebarOpen(false);
    setUserMenuOpen(false);
    setTenantMenuOpen(false);
  }, [pathname]);

  if (!isAuthenticated || !user) return null;

  const availableTenants = MOCK_TENANTS.filter(t => user.tenantIds.includes(t.id));
  const currentRole      = currentTenantId
    ? (user.tenantRoles[currentTenantId] ?? user.role)
    : user.role;

  return (
    <div className="min-h-screen bg-bg-primary flex">

      {/* ── Mobile overlay ── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── SIDEBAR ── */}
      <aside
        className={`
          fixed md:sticky top-0 left-0 h-screen w-64
          bg-bg-secondary border-r border-surface-border
          z-50 flex flex-col
          transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="h-16 flex items-center gap-3 px-6 border-b border-surface-border flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center shadow-glow">
            <span className="text-white font-bold text-sm">N</span>
          </div>
          <span className="font-bold text-lg text-text-primary tracking-tight">Nexus Admin</span>
        </div>

        {/* Tenant switcher for multi-tenant non-super-admin */}
        {user.tenantIds.length > 1 && !isSuperAdmin() && (
          <div className="px-4 py-3 border-b border-surface-border relative flex-shrink-0">
            <p className="text-[10px] font-semibold text-text-tertiary uppercase tracking-widest mb-2">Organization</p>
            <button
              onClick={() => setTenantMenuOpen(o => !o)}
              className="w-full flex items-center justify-between p-2 rounded-md bg-bg-tertiary border border-surface-border hover:border-accent-primary transition-colors text-sm"
            >
              <span className="font-medium truncate mr-2">{currentTenant?.name ?? 'Select Tenant'}</span>
              <FiChevronDown className={`w-4 h-4 text-text-secondary transition-transform ${tenantMenuOpen ? 'rotate-180' : ''}`} />
            </button>
            {tenantMenuOpen && (
              <div className="absolute left-4 right-4 mt-1 bg-bg-elevated border border-surface-border rounded-lg shadow-lg z-50 py-1 overflow-hidden">
                {availableTenants.map(t => (
                  <button
                    key={t.id}
                    className={`w-full text-left px-3 py-2 text-sm hover:bg-surface-glass transition-colors ${currentTenantId === t.id ? 'text-accent-primary font-semibold' : 'text-text-secondary'}`}
                    onClick={() => { switchTenant(t.id); setTenantMenuOpen(false); }}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 px-3 py-5 space-y-0.5 overflow-y-auto">
          <p className="text-[10px] font-semibold text-text-tertiary uppercase tracking-widest mb-3 px-3">Navigation</p>
          {navItems.map(item => {
            const active = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm font-medium ${
                  active
                    ? 'bg-accent-primary/10 text-accent-primary border border-accent-primary/20'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-glass border border-transparent'
                }`}
              >
                <span className={active ? 'text-accent-primary' : 'text-text-tertiary'}>
                  {iconMap[item.icon] ?? <FiBox className="w-5 h-5" />}
                </span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* User mini-profile */}
        <div className="p-4 border-t border-surface-border flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="avatar avatar-sm">{user.name.charAt(0)}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">{user.name}</p>
              <p className="text-xs text-text-muted truncate capitalize">{currentRole.replace(/_/g, ' ')}</p>
            </div>
            <button
              onClick={() => { logout(); router.push('/login'); }}
              title="Sign out"
              className="text-text-muted hover:text-error transition-colors p-1 rounded"
            >
              <FiLogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Top header */}
        <header className="h-16 bg-bg-primary/80 backdrop-blur-md border-b border-surface-border flex items-center justify-between px-4 md:px-8 sticky top-0 z-30 flex-shrink-0">
          {/* Left: mobile hamburger + org name */}
          <div className="flex items-center gap-3">
            <button
              className="md:hidden text-text-secondary hover:text-text-primary p-1"
              onClick={() => setSidebarOpen(o => !o)}
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
            <div className="flex items-center gap-3">
              <h2 className="text-base font-semibold text-text-primary">
                {currentTenant ? currentTenant.name : isSuperAdmin() ? 'Global Overview' : 'Dashboard'}
              </h2>
              {currentTenant && (
                <span className={`badge badge-${currentTenant.status === 'active' ? 'success' : currentTenant.status === 'trial' ? 'warning' : 'error'} text-[10px]`}>
                  {currentTenant.status.toUpperCase()}
                </span>
              )}
            </div>
          </div>

          {/* Right: bell + user menu */}
          <div className="flex items-center gap-4">
            <button className="text-text-secondary hover:text-accent-primary transition-colors relative" aria-label="Notifications">
              <FiBell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-error rounded-full border-2 border-bg-primary" />
            </button>

            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(o => !o)}
                className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary rounded-lg p-1"
                aria-expanded={userMenuOpen}
                aria-haspopup="true"
              >
                <div className="hidden lg:block text-right mr-1">
                  <p className="text-sm font-medium text-text-primary leading-tight">{user.name}</p>
                  <p className="text-[11px] text-text-muted">{user.email}</p>
                </div>
                <div className="avatar">{user.name.charAt(0)}</div>
                <FiChevronDown className={`w-4 h-4 text-text-secondary transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-60 bg-bg-elevated border border-surface-border rounded-xl shadow-xl z-50 py-2 animate-scale-in">
                  <div className="px-4 py-2 border-b border-surface-border mb-1">
                    <p className="text-sm font-semibold text-text-primary truncate">{user.name}</p>
                    <p className="text-xs text-text-muted truncate">{user.email}</p>
                    <span className="badge badge-accent mt-1 text-[10px]">{currentRole.replace(/_/g, ' ')}</span>
                  </div>

                  {/* Super admin tenant switcher */}
                  {isSuperAdmin() && (
                    <>
                      <div className="px-4 py-1 text-[10px] font-semibold text-text-tertiary uppercase tracking-widest mt-1">View As Tenant</div>
                      <button
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-surface-glass transition-colors flex items-center justify-between ${!currentTenantId ? 'text-accent-primary font-semibold' : 'text-text-secondary'}`}
                        onClick={() => { switchTenant('all'); setUserMenuOpen(false); }}
                      >
                        <span>🌐 Global View</span>
                        {!currentTenantId && <span className="text-accent-primary">✓</span>}
                      </button>
                      {availableTenants.map(t => (
                        <button
                          key={t.id}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-surface-glass transition-colors flex items-center justify-between ${currentTenantId === t.id ? 'text-accent-primary font-semibold' : 'text-text-secondary'}`}
                          onClick={() => { switchTenant(t.id); setUserMenuOpen(false); }}
                        >
                          <span className="truncate">{t.name}</span>
                          {currentTenantId === t.id && <span className="text-accent-primary">✓</span>}
                        </button>
                      ))}
                      <div className="border-t border-surface-border my-1" />
                    </>
                  )}

                  <Link
                    href="/dashboard/settings"
                    className="flex items-center gap-2 px-4 py-2 text-sm text-text-secondary hover:bg-surface-glass hover:text-text-primary transition-colors"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    <FiSettings className="w-4 h-4" /> Settings
                  </Link>

                  <div className="border-t border-surface-border my-1" />
                  <button
                    onClick={() => { logout(); router.push('/login'); }}
                    className="w-full text-left px-4 py-2 text-sm text-error hover:bg-error/10 transition-colors flex items-center gap-2"
                  >
                    <FiLogOut className="w-4 h-4" /> Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main id="main-content" className="flex-1 p-4 md:p-8 overflow-y-auto relative">
          <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-accent-primary/5 to-transparent pointer-events-none" />
          <div className="max-w-7xl mx-auto relative z-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
