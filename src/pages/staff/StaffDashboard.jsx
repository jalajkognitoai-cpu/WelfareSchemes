/**
 * Minimal staff dashboard shell — shared across DA, CM, DS, Accounts, Admin.
 * NOTE (DEMO): These are placeholder dashboards to demonstrate role-based access
 * in the demo. Each role gets a distinct colour, queue summary, and role-specific
 * actions. Full workflow pages for each role need to be built in the next phase.
 */
import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import GovHeader from '@/components/shared/GovHeader'
import { cn } from '@/lib/utils'
import {
  ClipboardCheck, FileSearch, Stamp, Landmark, Settings2,
  LogOut, LayoutDashboard, Clock, AlertTriangle, CheckCircle2,
  FileText, Users, Bell, ChevronRight, Lock, Layers,
  TrendingUp, Inbox
} from 'lucide-react'

// ── Role config ────────────────────────────────────────────────────────────
const roleConfig = {
  da: {
    label: 'Dealing Assistant',
    shortLabel: 'DA',
    icon: ClipboardCheck,
    color: 'bg-indigo-600',
    lightColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    description: 'Verify documents and forward applications',
    queue: [
      { id: 'APP-2024-001308', scheme: 'Scholarship (Class 5+)',    worker: 'Suresh M. Gawas',   received: '2025-05-14', slaDays: 3 },
      { id: 'APP-2024-001301', scheme: 'Maternity Benefit',         worker: 'Anita R. Sawant',   received: '2025-05-13', slaDays: 4 },
      { id: 'APP-2024-001289', scheme: 'Spectacles Assistance',     worker: 'Dattaprasad Naik',  received: '2025-05-11', slaDays: 6 },
      { id: 'APP-2024-001275', scheme: 'Textbooks & Notebooks',     worker: 'Laxman T. Gaonkar', received: '2025-05-10', slaDays: 7 },
    ],
    stats: [
      { label: 'Pending Verification', value: 14, icon: Inbox,         urgent: true  },
      { label: 'Verified Today',        value: 8,  icon: CheckCircle2,  urgent: false },
      { label: 'Deficiencies Raised',   value: 3,  icon: AlertTriangle, urgent: false },
      { label: 'SLA Breaching Soon',    value: 2,  icon: Clock,         urgent: true  },
    ],
    permissions: [
      { label: 'Verify Documents',       allowed: true  },
      { label: 'Mark Deficiency',        allowed: true  },
      { label: 'Forward Application',    allowed: true  },
      { label: 'Approve Application',    allowed: false },
    ],
  },
  cm: {
    label: 'Claim Manager',
    shortLabel: 'CM',
    icon: FileSearch,
    color: 'bg-violet-600',
    lightColor: 'bg-violet-50 text-violet-700 border-violet-200',
    description: 'Verify scheme eligibility and rules',
    queue: [
      { id: 'APP-2024-001247', scheme: 'Spectacles Assistance',   worker: 'Ramesh P. Naik',    received: '2025-05-09', slaDays: 2 },
      { id: 'APP-2024-001240', scheme: 'Creche Reimbursement',    worker: 'Kavita D. Borkar',  received: '2025-05-08', slaDays: 3 },
      { id: 'APP-2024-001231', scheme: 'School Uniform',          worker: 'Rajesh V. Desai',   received: '2025-05-07', slaDays: 4 },
    ],
    stats: [
      { label: 'Awaiting CM Review',    value: 9,  icon: Inbox,         urgent: false },
      { label: 'Reviewed Today',        value: 5,  icon: CheckCircle2,  urgent: false },
      { label: 'Deficiencies Raised',   value: 1,  icon: AlertTriangle, urgent: false },
      { label: 'Forwarded to DS',       value: 12, icon: TrendingUp,    urgent: false },
    ],
    permissions: [
      { label: 'Verify Scheme Eligibility', allowed: true  },
      { label: 'View Eligibility Rules',    allowed: true  },
      { label: 'Mark Deficiency',           allowed: true  },
      { label: 'Forward to DS',             allowed: true  },
      { label: 'Approve Application',       allowed: false },
    ],
  },
  ds: {
    label: 'District Secretary',
    shortLabel: 'DS',
    icon: Stamp,
    color: 'bg-emerald-600',
    lightColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    description: 'Final approving authority — DSC required',
    queue: [
      { id: 'APP-2024-001215', scheme: 'TB Domiciliary Treatment', worker: 'Marcelino F. Pereira', received: '2025-05-15', slaDays: 1 },
      { id: 'APP-2024-001208', scheme: 'Differently Abled',        worker: 'Priya A. Naikwadi',    received: '2025-05-14', slaDays: 2 },
      { id: 'APP-2024-001197', scheme: 'Retrenched Workers',       worker: 'Santosh B. Naik',      received: '2025-05-12', slaDays: 4 },
    ],
    stats: [
      { label: 'Pending Approval',   value: 6,  icon: Inbox,        urgent: false },
      { label: 'Approved Today',      value: 11, icon: CheckCircle2, urgent: false },
      { label: 'Rejected Today',      value: 1,  icon: AlertTriangle,urgent: false },
      { label: 'Escalated to You',    value: 2,  icon: Bell,         urgent: true  },
    ],
    permissions: [
      { label: 'View Full Audit Trail',  allowed: true  },
      { label: 'Approve with DSC',       allowed: true  },
      { label: 'Reject Application',     allowed: true  },
      { label: 'Generate Sanction Order', allowed: true },
    ],
  },
  accounts: {
    label: 'Accounts Officer',
    shortLabel: 'ACC',
    icon: Landmark,
    color: 'bg-teal-600',
    lightColor: 'bg-teal-50 text-teal-700 border-teal-200',
    description: 'Process payments and manage disbursement batches',
    queue: [
      { id: 'APP-2024-001190', scheme: 'Maternity Benefit',    worker: 'Anita R. Sawant',   received: '2025-05-15', amount: 7500 },
      { id: 'APP-2024-001183', scheme: 'Spectacles Assistance', worker: 'Ramesh P. Naik',   received: '2025-05-14', amount: 1800 },
      { id: 'APP-2024-001175', scheme: 'Scholarship',           worker: 'Suresh M. Gawas',  received: '2025-05-13', amount: 5000 },
    ],
    stats: [
      { label: 'Pending Disbursement', value: 24,  icon: Inbox,         urgent: false },
      { label: 'Active Batches',        value: 2,   icon: Layers,        urgent: false },
      { label: 'Disbursed This Month',  value: 118, icon: CheckCircle2,  urgent: false },
      { label: 'Total Value (₹)',       value: '4.2L', icon: TrendingUp, urgent: false },
    ],
    permissions: [
      { label: 'View Approved Claims',    allowed: true  },
      { label: 'Create Payment Batches',  allowed: true  },
      { label: 'Generate ECS / DBT File', allowed: true  },
      { label: 'Approve Applications',    allowed: false },
    ],
  },
  admin: {
    label: 'System Administrator',
    shortLabel: 'ADM',
    icon: Settings2,
    color: 'bg-slate-700',
    lightColor: 'bg-slate-100 text-slate-700 border-slate-200',
    description: 'Rule Engine, user management, and system settings',
    queue: [],
    stats: [
      { label: 'Active Schemes',    value: 16, icon: Layers,        urgent: false },
      { label: 'Active Users',      value: 31, icon: Users,         urgent: false },
      { label: 'SLA Breaches Today', value: 2, icon: AlertTriangle, urgent: true  },
      { label: 'Audit Events Today', value: 47, icon: FileText,     urgent: false },
    ],
    permissions: [
      { label: 'Configure Rule Engine',  allowed: true },
      { label: 'Manage Users & Roles',   allowed: true },
      { label: 'Set SLA Thresholds',     allowed: true },
      { label: 'View System Audit Log',  allowed: true },
    ],
  },
}

// ── Stat card ──────────────────────────────────────────────────────────────
function StatCard({ stat, accentColor }) {
  const Icon = stat.icon
  return (
    <div className={cn('card', stat.urgent && 'border-red-200 bg-red-50/30')}>
      <div className="flex items-center justify-between mb-3">
        <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center text-white', accentColor)}>
          <Icon size={16} />
        </div>
        {stat.urgent && (
          <span className="text-[10px] font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded-full">URGENT</span>
        )}
      </div>
      <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
      <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
    </div>
  )
}

// ── Main component ─────────────────────────────────────────────────────────
export default function StaffDashboard() {
  const navigate  = useNavigate()
  const location  = useLocation()

  // Determine role from URL
  const role = location.pathname.split('/')[1]   // e.g. 'da' | 'cm' | 'ds' | 'accounts' | 'admin'
  const cfg  = roleConfig[role]

  if (!cfg) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500">Unknown role: {role}</p>
      </div>
    )
  }

  const Icon = cfg.icon

  return (
    <div className="flex flex-col min-h-screen bg-gov-bg">
      <GovHeader />

      <div className="flex flex-1">
        {/* Minimal sidebar */}
        <aside className="w-64 bg-gov-navy flex flex-col shadow-sidebar">
          {/* Role badge */}
          <div className="px-4 py-5 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0', cfg.color)}>
                <Icon size={20} />
              </div>
              <div>
                <p className="text-white font-bold text-sm">{cfg.label}</p>
                <p className="text-white/50 text-[11px] font-mono">{cfg.shortLabel}-001</p>
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 p-3 space-y-0.5">
            <div className="nav-item nav-item-active">
              <LayoutDashboard size={17} /> Dashboard
            </div>
            <div className="nav-item opacity-50 cursor-not-allowed">
              <Inbox size={17} />
              Application Queue
              {/* NOTE (DEMO): Full queue pages not built in this demo. */}
              <span className="ml-auto text-[10px] bg-white/10 px-1.5 py-0.5 rounded">Soon</span>
            </div>
            <div className="nav-item opacity-50 cursor-not-allowed">
              <FileText size={17} /> My Activity
              <span className="ml-auto text-[10px] bg-white/10 px-1.5 py-0.5 rounded">Soon</span>
            </div>
          </nav>

          <div className="p-3 border-t border-white/10">
            <button
              onClick={() => navigate('/')}
              className="nav-item w-full text-red-400 hover:text-red-300 hover:bg-red-500/10"
            >
              <LogOut size={17} /> Logout
            </button>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 overflow-y-auto">
          <header className="bg-white border-b border-gov-border px-8 py-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">{cfg.label}</p>
              <h1 className="text-lg font-bold text-slate-800">Dashboard</h1>
            </div>
            <button
              onClick={() => navigate('/')}
              className="text-xs text-slate-400 hover:text-gov-navy flex items-center gap-1.5 transition-colors"
            >
              <LogOut size={14} /> Logout
            </button>
          </header>

          <main className="p-8 space-y-8 max-w-5xl">

            {/* Stat cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {cfg.stats.map(stat => (
                <StatCard key={stat.label} stat={stat} accentColor={cfg.color} />
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

              {/* Queue / pending items */}
              <div className="lg:col-span-2 card p-0 overflow-hidden">
                <div className="px-6 py-4 border-b border-gov-border flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-800">
                      {role === 'admin' ? 'System Overview' :
                       role === 'accounts' ? 'Approved Claims — Pending Disbursement' :
                       'Application Queue'}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {role === 'admin' ? 'Recent configuration changes and audit events' :
                       'Items requiring your attention'}
                    </p>
                  </div>
                  <span className={cn('text-xs font-semibold px-2.5 py-1 rounded-full border', cfg.lightColor)}>
                    {role === 'accounts' ? cfg.queue.length + ' pending' :
                     role === 'admin'    ? 'System' :
                     cfg.queue.length + ' in queue'}
                  </span>
                </div>

                {cfg.queue.length === 0 ? (
                  <div className="py-12 text-center text-slate-400">
                    <CheckCircle2 size={32} className="mx-auto mb-3 text-slate-200" />
                    <p className="font-semibold text-sm">
                      {role === 'admin'
                        ? 'System is healthy. All SLAs within threshold.'
                        : 'Queue is empty — great work!'}
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-gov-border px-4 py-2">
                    {cfg.queue.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-4 py-3.5 hover:bg-gov-bg rounded-lg px-2 cursor-pointer group transition-colors">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <p className="font-semibold text-sm text-slate-800 truncate">{item.scheme}</p>
                            {item.slaDays >= 6 && (
                              <span className="px-1.5 py-0.5 bg-red-100 text-red-700 text-[10px] font-bold rounded shrink-0">
                                SLA {item.slaDays}/7
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-slate-400">
                            <span>{item.worker}</span>
                            <span>·</span>
                            <span className="font-mono">{item.id}</span>
                            {item.amount && (
                              <>
                                <span>·</span>
                                <span className="text-green-600 font-semibold">₹{item.amount.toLocaleString('en-IN')}</span>
                              </>
                            )}
                          </div>
                        </div>
                        <ChevronRight size={15} className="text-slate-300 group-hover:text-gov-navy transition-colors shrink-0" />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Permissions panel */}
              <div className="card">
                <p className="label-overline mb-4">Role Permissions</p>
                <div className="space-y-2.5">
                  {cfg.permissions.map(perm => (
                    <div key={perm.label} className="flex items-center gap-3">
                      <div className={cn(
                        'w-5 h-5 rounded-full flex items-center justify-center shrink-0',
                        perm.allowed ? 'bg-green-100' : 'bg-red-100'
                      )}>
                        {perm.allowed
                          ? <CheckCircle2 size={12} className="text-green-600" />
                          : <Lock size={12} className="text-red-500" />
                        }
                      </div>
                      <span className={cn(
                        'text-sm',
                        perm.allowed ? 'text-slate-700 font-medium' : 'text-slate-400 line-through'
                      )}>
                        {perm.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-gov-border">
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Permissions are enforced by the system's RBAC layer. Attempting a restricted
                    action will be blocked and logged.
                    {/* NOTE (DEMO): RBAC is mocked. In production, all permission checks
                        are server-side with JWT role claims. */}
                  </p>
                </div>
              </div>
            </div>

            {/* Demo callout */}
            <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl border border-blue-100">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                <Settings2 size={15} className="text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-blue-800">Demo Scope Note</p>
                <p className="text-sm text-blue-700 mt-0.5 leading-relaxed">
                  This is a <strong>{cfg.label}</strong> dashboard shell. The full workflow —
                  application review queue, document viewer, deficiency marking, approval with DSC — is
                  scoped for Phase 2 development. The Worker Portal above demonstrates the complete end-to-end UX pattern.
                </p>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
