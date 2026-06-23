import { Tenant, User, Resource, AuditLog, AuditAction, ResourceStatus, ResourcePriority, Role } from '@/types';

// ============================================================
// Tenants
// ============================================================

export const MOCK_TENANTS: Tenant[] = [
  {
    id: 'tenant-1',
    name: 'Acme Corporation',
    slug: 'acme-corp',
    branding: { primaryColor: '#6366f1', logoUrl: '' },
    createdAt: '2024-01-15T10:00:00Z',
    userCount: 45,
    plan: 'enterprise',
    status: 'active',
  },
  {
    id: 'tenant-2',
    name: 'Globex Industries',
    slug: 'globex',
    branding: { primaryColor: '#8b5cf6', logoUrl: '' },
    createdAt: '2024-03-20T14:30:00Z',
    userCount: 28,
    plan: 'pro',
    status: 'active',
  },
  {
    id: 'tenant-3',
    name: 'Stark Enterprises',
    slug: 'stark-ent',
    branding: { primaryColor: '#ec4899', logoUrl: '' },
    createdAt: '2024-06-01T09:00:00Z',
    userCount: 12,
    plan: 'free',
    status: 'trial',
  },
];

// ============================================================
// Users (with credentials for demo login)
// ============================================================

export const MOCK_USERS: User[] = [
  // Super Admin
  {
    id: 'user-sa-1',
    email: 'superadmin@nexusadmin.io',
    name: 'Sarah Chen',
    avatar: '',
    role: 'super_admin',
    tenantIds: ['tenant-1', 'tenant-2', 'tenant-3'],
    tenantRoles: { 'tenant-1': 'super_admin', 'tenant-2': 'super_admin', 'tenant-3': 'super_admin' },
    is2FAEnabled: true,
    status: 'active',
    lastLogin: '2026-06-17T08:00:00Z',
    createdAt: '2024-01-10T10:00:00Z',
  },
  // Tenant Admin - Acme
  {
    id: 'user-ta-1',
    email: 'admin@acme.com',
    name: 'Marcus Rodriguez',
    avatar: '',
    role: 'tenant_admin',
    tenantIds: ['tenant-1'],
    tenantRoles: { 'tenant-1': 'tenant_admin' },
    is2FAEnabled: false,
    status: 'active',
    lastLogin: '2026-06-16T15:30:00Z',
    createdAt: '2024-01-16T11:00:00Z',
  },
  // Editor - Acme
  {
    id: 'user-ed-1',
    email: 'editor@acme.com',
    name: 'Priya Sharma',
    avatar: '',
    role: 'editor',
    tenantIds: ['tenant-1'],
    tenantRoles: { 'tenant-1': 'editor' },
    is2FAEnabled: false,
    status: 'active',
    lastLogin: '2026-06-16T10:00:00Z',
    createdAt: '2024-02-01T09:00:00Z',
  },
  // Viewer - Acme
  {
    id: 'user-vi-1',
    email: 'viewer@acme.com',
    name: 'James Wilson',
    avatar: '',
    role: 'viewer',
    tenantIds: ['tenant-1'],
    tenantRoles: { 'tenant-1': 'viewer' },
    is2FAEnabled: false,
    status: 'active',
    lastLogin: '2026-06-15T16:00:00Z',
    createdAt: '2024-02-15T14:00:00Z',
  },
  // Tenant Admin - Globex
  {
    id: 'user-ta-2',
    email: 'admin@globex.com',
    name: 'Elena Vasquez',
    avatar: '',
    role: 'tenant_admin',
    tenantIds: ['tenant-2'],
    tenantRoles: { 'tenant-2': 'tenant_admin' },
    is2FAEnabled: true,
    status: 'active',
    lastLogin: '2026-06-16T12:00:00Z',
    createdAt: '2024-03-21T10:00:00Z',
  },
  // Editor - Globex
  {
    id: 'user-ed-2',
    email: 'editor@globex.com',
    name: 'Amir Hassan',
    avatar: '',
    role: 'editor',
    tenantIds: ['tenant-2'],
    tenantRoles: { 'tenant-2': 'editor' },
    is2FAEnabled: false,
    status: 'active',
    lastLogin: '2026-06-14T11:00:00Z',
    createdAt: '2024-04-10T09:00:00Z',
  },
  // Multi-tenant user
  {
    id: 'user-mt-1',
    email: 'multi@admin.com',
    name: 'Olivia Park',
    avatar: '',
    role: 'tenant_admin',
    tenantIds: ['tenant-1', 'tenant-2'],
    tenantRoles: { 'tenant-1': 'editor', 'tenant-2': 'tenant_admin' },
    is2FAEnabled: false,
    status: 'active',
    lastLogin: '2026-06-16T09:00:00Z',
    createdAt: '2024-05-01T10:00:00Z',
  },
  // Additional Acme users
  {
    id: 'user-acme-3',
    email: 'david.lee@acme.com',
    name: 'David Lee',
    avatar: '',
    role: 'editor',
    tenantIds: ['tenant-1'],
    tenantRoles: { 'tenant-1': 'editor' },
    is2FAEnabled: false,
    status: 'active',
    lastLogin: '2026-06-15T08:00:00Z',
    createdAt: '2024-03-10T09:00:00Z',
  },
  {
    id: 'user-acme-4',
    email: 'lisa.wang@acme.com',
    name: 'Lisa Wang',
    avatar: '',
    role: 'viewer',
    tenantIds: ['tenant-1'],
    tenantRoles: { 'tenant-1': 'viewer' },
    is2FAEnabled: false,
    status: 'inactive',
    lastLogin: '2026-05-20T12:00:00Z',
    createdAt: '2024-04-15T10:00:00Z',
  },
  {
    id: 'user-acme-5',
    email: 'alex.johnson@acme.com',
    name: 'Alex Johnson',
    avatar: '',
    role: 'viewer',
    tenantIds: ['tenant-1'],
    tenantRoles: { 'tenant-1': 'viewer' },
    is2FAEnabled: false,
    status: 'pending',
    lastLogin: '',
    createdAt: '2026-06-10T14:00:00Z',
  },
  // Additional Globex users
  {
    id: 'user-globex-3',
    email: 'nina.patel@globex.com',
    name: 'Nina Patel',
    avatar: '',
    role: 'viewer',
    tenantIds: ['tenant-2'],
    tenantRoles: { 'tenant-2': 'viewer' },
    is2FAEnabled: false,
    status: 'active',
    lastLogin: '2026-06-14T15:00:00Z',
    createdAt: '2024-05-20T09:00:00Z',
  },
  // Stark users
  {
    id: 'user-stark-1',
    email: 'admin@stark.com',
    name: 'Tony Martinez',
    avatar: '',
    role: 'tenant_admin',
    tenantIds: ['tenant-3'],
    tenantRoles: { 'tenant-3': 'tenant_admin' },
    is2FAEnabled: false,
    status: 'active',
    lastLogin: '2026-06-15T11:00:00Z',
    createdAt: '2024-06-02T10:00:00Z',
  },
  {
    id: 'user-stark-2',
    email: 'editor@stark.com',
    name: 'Mia Thompson',
    avatar: '',
    role: 'editor',
    tenantIds: ['tenant-3'],
    tenantRoles: { 'tenant-3': 'editor' },
    is2FAEnabled: false,
    status: 'active',
    lastLogin: '2026-06-14T09:00:00Z',
    createdAt: '2024-06-15T09:00:00Z',
  },
];

// Credentials map for demo login
export const DEMO_CREDENTIALS: Record<string, { password: string; userId: string }> = {
  'superadmin@nexusadmin.io': { password: 'SuperAdmin@123', userId: 'user-sa-1' },
  'admin@acme.com': { password: 'Admin@123', userId: 'user-ta-1' },
  'editor@acme.com': { password: 'Editor@123', userId: 'user-ed-1' },
  'viewer@acme.com': { password: 'Viewer@123', userId: 'user-vi-1' },
  'admin@globex.com': { password: 'Admin@123', userId: 'user-ta-2' },
  'editor@globex.com': { password: 'Editor@123', userId: 'user-ed-2' },
  'multi@admin.com': { password: 'Multi@123', userId: 'user-mt-1' },
  'admin@stark.com': { password: 'Admin@123', userId: 'user-stark-1' },
};

// ============================================================
// Resources (Projects)
// ============================================================

const projectNames = [
  'Cloud Migration Platform', 'AI Customer Support', 'Mobile App Redesign',
  'Data Analytics Pipeline', 'Security Compliance Audit', 'API Gateway v2',
  'Marketing Automation Hub', 'Inventory Management System', 'Employee Portal',
  'Payment Processing Engine', 'IoT Sensor Dashboard', 'Content Delivery Network',
  'Machine Learning Pipeline', 'Blockchain Verification', 'DevOps Automation Suite',
  'Real-time Chat Platform', 'E-commerce Storefront', 'HR Management System',
  'Supply Chain Tracker', 'Video Streaming Service',
];

const descriptions = [
  'Migrating legacy infrastructure to cloud-native architecture with containerized microservices.',
  'Intelligent support system powered by NLP for automated ticket resolution.',
  'Complete UI/UX overhaul of mobile application with modern design principles.',
  'End-to-end data processing pipeline with real-time analytics capabilities.',
  'Comprehensive audit and remediation of security controls and compliance standards.',
  'Next-generation API management with rate limiting, caching, and monitoring.',
  'Automated marketing workflows with personalization and campaign analytics.',
  'Full-stack inventory tracking with barcode scanning and predictive restocking.',
  'Self-service portal for employee onboarding, benefits, and time-off management.',
  'High-throughput payment processing with fraud detection and multi-currency support.',
  'Real-time IoT sensor data visualization and alerting dashboard.',
  'Globally distributed content delivery with edge caching and optimization.',
  'Scalable ML training and inference pipeline with model versioning.',
  'Distributed ledger solution for document verification and audit trails.',
  'Comprehensive CI/CD and infrastructure automation toolkit.',
  'WebSocket-based real-time messaging with end-to-end encryption.',
  'Modern headless commerce platform with customizable storefronts.',
  'Complete HR suite with recruitment, performance, and payroll modules.',
  'End-to-end supply chain visibility with predictive logistics.',
  'Adaptive bitrate streaming service with DRM and analytics.',
];

const tags = ['frontend', 'backend', 'devops', 'design', 'analytics', 'security', 'mobile', 'cloud', 'ai', 'iot'];

function generateResources(tenantId: string, count: number, startIdx: number): Resource[] {
  const statuses: ResourceStatus[] = ['active', 'draft', 'archived'];
  const priorities: ResourcePriority[] = ['low', 'medium', 'high', 'critical'];
  const creators = MOCK_USERS.filter(u => u.tenantIds.includes(tenantId)).map(u => u.name);

  return Array.from({ length: count }, (_, i) => {
    const idx = (startIdx + i) % projectNames.length;
    const daysAgo = Math.floor(Math.random() * 180);
    const createdDate = new Date(Date.now() - daysAgo * 86400000);
    const updatedDate = new Date(createdDate.getTime() + Math.random() * (Date.now() - createdDate.getTime()));

    return {
      id: `resource-${tenantId}-${i + 1}`,
      tenantId,
      name: projectNames[idx],
      description: descriptions[idx],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      priority: priorities[Math.floor(Math.random() * priorities.length)],
      createdBy: creators[Math.floor(Math.random() * creators.length)] || 'System',
      createdAt: createdDate.toISOString(),
      updatedAt: updatedDate.toISOString(),
      tags: Array.from({ length: Math.floor(Math.random() * 3) + 1 }, () => tags[Math.floor(Math.random() * tags.length)]),
      budget: Math.floor(Math.random() * 500000) + 10000,
      progress: Math.floor(Math.random() * 100),
    };
  });
}

export const MOCK_RESOURCES: Resource[] = [
  ...generateResources('tenant-1', 25, 0),
  ...generateResources('tenant-2', 18, 5),
  ...generateResources('tenant-3', 8, 10),
];

// ============================================================
// Audit Logs
// ============================================================

const auditActions: AuditAction[] = [
  'user.created', 'user.updated', 'user.deleted', 'user.invited',
  'user.login', 'user.logout',
  'resource.created', 'resource.updated', 'resource.deleted',
  'settings.updated', 'tenant.updated',
];

const auditDetails: Record<AuditAction, string[]> = {
  'user.created': ['Created new user account for {target}', 'New team member {target} added to organization'],
  'user.updated': ['Updated user role to {role}', 'Modified user permissions for {target}'],
  'user.deleted': ['Removed user {target} from organization', 'Deactivated user account {target}'],
  'user.invited': ['Sent invitation to {email}', 'Invited {target} to join the team'],
  'user.login': ['Logged in from {ip}', 'Session started via {method}'],
  'user.logout': ['Logged out of session', 'Session ended'],
  'resource.created': ['Created new project "{project}"', 'New resource "{project}" initialized'],
  'resource.updated': ['Updated project "{project}" status to {status}', 'Modified "{project}" configuration'],
  'resource.deleted': ['Deleted project "{project}"', 'Archived and removed "{project}"'],
  'settings.updated': ['Updated organization branding settings', 'Modified tenant configuration'],
  'tenant.created': ['Created new organization "{org}"', 'New tenant provisioned'],
  'tenant.updated': ['Updated organization name to "{org}"', 'Modified organization settings'],
};

function generateAuditLogs(tenantId: string, count: number): AuditLog[] {
  const tenantUsers = MOCK_USERS.filter(u => u.tenantIds.includes(tenantId));

  return Array.from({ length: count }, (_, i) => {
    const user = tenantUsers[Math.floor(Math.random() * tenantUsers.length)];
    const action = auditActions[Math.floor(Math.random() * auditActions.length)];
    const templates = auditDetails[action];
    const detail = templates[Math.floor(Math.random() * templates.length)]
      .replace('{target}', 'John Doe')
      .replace('{role}', 'Editor')
      .replace('{email}', 'newuser@example.com')
      .replace('{ip}', '192.168.1.' + Math.floor(Math.random() * 255))
      .replace('{method}', 'password')
      .replace('{project}', projectNames[Math.floor(Math.random() * projectNames.length)])
      .replace('{status}', 'active')
      .replace('{org}', MOCK_TENANTS.find(t => t.id === tenantId)?.name || 'Unknown');

    const hoursAgo = Math.floor(Math.random() * 720); // last 30 days
    const timestamp = new Date(Date.now() - hoursAgo * 3600000);

    return {
      id: `audit-${tenantId}-${i + 1}`,
      tenantId,
      userId: user?.id || 'system',
      userName: user?.name || 'System',
      action,
      details: detail,
      ipAddress: `192.168.${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 255)}`,
      timestamp: timestamp.toISOString(),
    };
  }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export const MOCK_AUDIT_LOGS: AuditLog[] = [
  ...generateAuditLogs('tenant-1', 50),
  ...generateAuditLogs('tenant-2', 35),
  ...generateAuditLogs('tenant-3', 15),
];

// ============================================================
// Dashboard Stats
// ============================================================

export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  totalProjects: number;
  activeProjects: number;
  completionRate: number;
  totalBudget: number;
  recentActivity: number;
  storageUsed: number;
}

export function getDashboardStats(tenantId: string | null): DashboardStats {
  const users = tenantId
    ? MOCK_USERS.filter(u => u.tenantIds.includes(tenantId))
    : MOCK_USERS;
  const resources = tenantId
    ? MOCK_RESOURCES.filter(r => r.tenantId === tenantId)
    : MOCK_RESOURCES;

  return {
    totalUsers: users.length,
    activeUsers: users.filter(u => u.status === 'active').length,
    totalProjects: resources.length,
    activeProjects: resources.filter(r => r.status === 'active').length,
    completionRate: Math.round(resources.reduce((sum, r) => sum + r.progress, 0) / (resources.length || 1)),
    totalBudget: resources.reduce((sum, r) => sum + r.budget, 0),
    recentActivity: Math.floor(Math.random() * 50) + 20,
    storageUsed: Math.floor(Math.random() * 80) + 10,
  };
}

// ============================================================
// Mock API helpers
// ============================================================

export function simulateDelay(ms: number = 600): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function getUsersByTenant(tenantId: string): User[] {
  if (tenantId === 'all') return MOCK_USERS;
  return MOCK_USERS.filter(u => u.tenantIds.includes(tenantId));
}

export function getResourcesByTenant(tenantId: string): Resource[] {
  if (tenantId === 'all') return MOCK_RESOURCES;
  return MOCK_RESOURCES.filter(r => r.tenantId === tenantId);
}

export function getAuditLogsByTenant(tenantId: string): AuditLog[] {
  if (tenantId === 'all') return MOCK_AUDIT_LOGS;
  return MOCK_AUDIT_LOGS.filter(a => a.tenantId === tenantId);
}
