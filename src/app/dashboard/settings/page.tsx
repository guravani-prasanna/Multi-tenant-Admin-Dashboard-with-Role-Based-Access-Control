'use client';

import { useState, useEffect } from 'react';
import { useAuthStore } from '@/stores/auth-store';
import { usePermissions } from '@/hooks/use-permissions';
import { FiSave, FiImage, FiSettings, FiGlobe, FiShield } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function SettingsPage() {
  const { currentTenant, isSuperAdmin } = useAuthStore();
  const { canEditSettings } = usePermissions();
  
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#6366f1');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (currentTenant) {
      setName(currentTenant.name);
      setSlug(currentTenant.slug);
      setPrimaryColor(currentTenant.branding.primaryColor || '#6366f1');
    }
  }, [currentTenant]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      toast.success('Organization settings updated successfully');
    }, 800);
  };

  if (!currentTenant && !isSuperAdmin()) {
    return (
      <div className="empty-state">
        <FiSettings className="w-12 h-12 text-text-muted mb-4" />
        <h2 className="text-xl font-bold">No Organization Selected</h2>
        <p className="text-text-secondary">Please select an organization to view settings.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Organization Settings</h1>
        <p className="text-text-secondary text-sm">Manage branding, domains, and configuration</p>
      </div>

      {!canEditSettings && (
        <div className="glass-card p-4 bg-warning-bg border-warning-border flex items-start gap-3">
          <FiShield className="w-5 h-5 text-warning mt-0.5" />
          <div>
            <h4 className="text-warning font-semibold text-sm">Read-only View</h4>
            <p className="text-text-secondary text-xs mt-1">You do not have permission to modify these settings. Please contact a Tenant Admin.</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-2">
          <button className="w-full text-left px-4 py-2.5 rounded-lg bg-accent-primary-glow text-accent-primary font-medium text-sm border border-transparent">
            General & Branding
          </button>
          <button className="w-full text-left px-4 py-2.5 rounded-lg text-text-secondary hover:bg-surface-glass hover:text-text-primary font-medium text-sm border border-transparent transition-colors">
            Security & Auth
          </button>
          <button className="w-full text-left px-4 py-2.5 rounded-lg text-text-secondary hover:bg-surface-glass hover:text-text-primary font-medium text-sm border border-transparent transition-colors">
            Billing & Plans
          </button>
          <button className="w-full text-left px-4 py-2.5 rounded-lg text-text-secondary hover:bg-surface-glass hover:text-text-primary font-medium text-sm border border-transparent transition-colors">
            Integrations
          </button>
        </div>

        <div className="md:col-span-2">
          <form onSubmit={handleSave} className="glass-card p-6 space-y-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4 border-b border-surface-border pb-4">General Profile</h3>
            
            <div className="space-y-4">
              <div className="form-group">
                <label className="form-label" htmlFor="orgName">Organization Name</label>
                <input
                  id="orgName"
                  type="text"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={!canEditSettings}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="orgSlug">Workspace URL Slug</label>
                <div className="relative flex items-center">
                  <span className="absolute left-3 text-text-muted text-sm select-none">nexusadmin.io/</span>
                  <input
                    id="orgSlug"
                    type="text"
                    className="form-input pl-32"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    disabled={!canEditSettings}
                    required
                  />
                </div>
                <p className="text-xs text-text-muted mt-1">This is your unique organization URL.</p>
              </div>
            </div>

            <h3 className="text-lg font-semibold text-text-primary mt-8 mb-4 border-b border-surface-border pb-4">Branding</h3>

            <div className="space-y-6">
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 rounded-xl bg-bg-tertiary border border-surface-border flex items-center justify-center flex-shrink-0 relative group overflow-hidden">
                  <span className="text-2xl font-bold text-text-muted">{name.charAt(0)}</span>
                  {canEditSettings && (
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer">
                      <FiImage className="text-white w-6 h-6" />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <label className="form-label">Organization Logo</label>
                  <p className="text-xs text-text-muted mb-3">Upload a square image, ideally 256x256px or larger. Max size 2MB.</p>
                  <button type="button" className="btn btn-secondary btn-sm" disabled={!canEditSettings}>
                    Upload New Image
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Primary Color</label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    disabled={!canEditSettings}
                  />
                  <input
                    type="text"
                    className="form-input w-32"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    disabled={!canEditSettings}
                  />
                </div>
                <p className="text-xs text-text-muted mt-1">Used for buttons, links, and active states in your tenant view.</p>
              </div>
            </div>

            {canEditSettings && (
              <div className="pt-6 mt-8 border-t border-surface-border flex justify-end">
                <button type="submit" className="btn btn-primary" disabled={isSaving}>
                  {isSaving ? <div className="spinner spinner-sm border-t-white mx-auto"></div> : (
                    <><FiSave className="w-4 h-4" /> Save Changes</>
                  )}
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
