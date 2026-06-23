'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth-store';
import toast from 'react-hot-toast';
import { DEMO_CREDENTIALS, MOCK_TENANTS } from '@/lib/mock-data';

export default function LoginPage() {
  const router = useRouter();
  const { login, verify2FA, selectTenant, isAuthenticated, needs2FA, needsTenantSelection, currentTenantId, user } = useAuthStore();

  const [email, setEmail] = useState('superadmin@nexusadmin.io');
  const [password, setPassword] = useState('SuperAdmin@123');
  const [twoFaCode, setTwoFaCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Redirect if already authenticated and fully logged in
  useEffect(() => {
    if (isAuthenticated && !needs2FA && !needsTenantSelection && currentTenantId) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, needs2FA, needsTenantSelection, currentTenantId, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await login(email, password);
      if (!res.success) {
        setError(res.error || 'Login failed');
        toast.error(res.error || 'Login failed');
      } else {
        toast.success('Credentials verified');
      }
    } catch (err) {
      setError('An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handle2FA = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await verify2FA(twoFaCode);
      if (!res.success) {
        setError(res.error || 'Verification failed');
        toast.error(res.error || 'Verification failed');
      } else {
        toast.success('2FA Verified successfully');
      }
    } catch (err) {
      setError('An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleTenantSelect = (tenantId: string) => {
    selectTenant(tenantId);
    toast.success('Tenant selected');
    router.push('/dashboard');
  };

  // Render Tenant Selection
  if (needsTenantSelection && user) {
    const userTenants = MOCK_TENANTS.filter(t => user.tenantIds.includes(t.id));
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-accent-primary-glow blur-[120px] opacity-30 pointer-events-none"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent-secondary blur-[120px] opacity-20 pointer-events-none"></div>

        <div className="glass-card p-8 w-full max-w-md relative z-10 animate-fade-in">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-text-primary mb-2">Select Organization</h1>
            <p className="text-text-secondary">Choose a tenant workspace to continue</p>
          </div>

          <div className="flex flex-col gap-4">
            {userTenants.map((tenant, idx) => (
              <button
                key={tenant.id}
                onClick={() => handleTenantSelect(tenant.id)}
                className={`glass-card-static p-4 flex items-center justify-between hover:border-accent-primary transition-all text-left group stagger-${idx + 1}`}
                style={{ animationFillMode: 'both', animationName: 'slideUp', animationDuration: '400ms' }}
              >
                <div>
                  <h3 className="font-semibold text-text-primary group-hover:text-accent-primary transition-colors">{tenant.name}</h3>
                  <p className="text-xs text-text-muted mt-1">{user.tenantRoles[tenant.id]?.replace('_', ' ').toUpperCase()}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-bg-tertiary flex items-center justify-center text-text-secondary group-hover:bg-accent-primary group-hover:text-white transition-colors">
                  →
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Render 2FA
  if (needs2FA) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-accent-primary-glow blur-[120px] opacity-30 pointer-events-none"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent-secondary blur-[120px] opacity-20 pointer-events-none"></div>

        <div className="glass-card p-8 w-full max-w-md relative z-10 animate-scale-in">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-bg-tertiary rounded-full flex items-center justify-center mx-auto mb-4 border border-surface-border">
              <span className="text-2xl">🔒</span>
            </div>
            <h1 className="text-2xl font-bold text-text-primary mb-2">Two-Factor Auth</h1>
            <p className="text-text-secondary text-sm">Enter the 6-digit code from your authenticator app. (Any 6 digits will work for demo)</p>
          </div>

          <form onSubmit={handle2FA} className="space-y-6">
            <div className="form-group">
              <input
                type="text"
                placeholder="000000"
                maxLength={6}
                className="form-input text-center text-2xl tracking-[0.5em] py-4"
                value={twoFaCode}
                onChange={(e) => setTwoFaCode(e.target.value)}
                required
              />
            </div>

            {error && <div className="form-error justify-center">{error}</div>}

            <button type="submit" disabled={isLoading || twoFaCode.length !== 6} className="btn btn-primary w-full btn-lg">
              {isLoading ? <div className="spinner spinner-sm border-t-white mx-auto"></div> : 'Verify Code'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Default Login Render
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-bg-primary overflow-hidden">
      {/* Left side - Visuals */}
      <div className="hidden md:flex md:w-1/2 relative flex-col justify-between p-12 border-r border-surface-border bg-bg-secondary">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-bg-primary/80 to-bg-secondary/90"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center shadow-glow">
              <span className="text-white font-bold text-xl">N</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-white">Nexus Admin</span>
          </div>

          <h2 className="text-4xl font-bold text-white mb-6 leading-tight">
            Secure, scalable <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-secondary">
              multi-tenant
            </span> control.
          </h2>
          <p className="text-text-secondary max-w-md text-lg">
            Manage your organizations, users, and resources with enterprise-grade role-based access control.
          </p>
        </div>

        <div className="relative z-10 glass-card p-6 mt-12 animate-slide-up">
          <h3 className="text-sm font-semibold text-text-primary mb-4 uppercase tracking-wider">Demo Credentials</h3>
          <div className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
            {Object.entries(DEMO_CREDENTIALS).map(([demoEmail, cred], i) => (
              <div 
                key={demoEmail} 
                className="flex items-center justify-between p-3 rounded-lg bg-bg-tertiary border border-surface-border cursor-pointer hover:border-accent-primary transition-colors text-sm"
                onClick={() => { setEmail(demoEmail); setPassword(cred.password); }}
              >
                <div>
                  <div className="font-medium text-text-primary">{demoEmail}</div>
                  <div className="text-text-muted text-xs">Role: {demoEmail.split('@')[0]}</div>
                </div>
                <button className="text-xs btn btn-ghost btn-sm">Use</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex items-center justify-center p-8 relative">
        <div className="absolute top-[-20%] right-[-20%] w-[70%] h-[70%] rounded-full bg-accent-primary-glow blur-[150px] opacity-20 pointer-events-none"></div>
        
        <div className="w-full max-w-md relative z-10">
          <div className="md:hidden flex items-center gap-3 mb-10 justify-center">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center shadow-glow">
              <span className="text-white font-bold text-xl">N</span>
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">Nexus Admin</span>
          </div>

          <div className="mb-10 text-center md:text-left">
            <h1 className="text-3xl font-bold text-text-primary mb-3">Welcome back</h1>
            <p className="text-text-secondary">Sign in to your account to continue</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="form-group">
              <label className="form-label" htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                placeholder="name@company.com"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <div className="flex items-center justify-between mb-1">
                <label className="form-label mb-0" htmlFor="password">Password</label>
                <a href="#" className="text-xs text-accent-primary hover:text-accent-primary-hover">Forgot password?</a>
              </div>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && <div className="form-error p-3 rounded bg-error-bg border border-error-border text-error">{error}</div>}

            <button type="submit" disabled={isLoading} className="btn btn-primary w-full btn-lg mt-4">
              {isLoading ? <div className="spinner spinner-sm border-t-white mx-auto"></div> : 'Sign in'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
