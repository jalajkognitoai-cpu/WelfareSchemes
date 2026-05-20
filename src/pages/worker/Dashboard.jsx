import React from 'react'
import { useNavigate } from 'react-router-dom'
import {
  mockWorker, mockApplications, mockNotifications,
  statusConfig, schemeCatalogue
} from '@/data/mockData'
import { formatDate, formatCurrency, cn } from '@/lib/utils'
import {
  AlertTriangle, CheckCircle2, Clock, ChevronRight,
  CalendarDays, Building2, Layers, Bell, ArrowRight,
  TrendingUp, FileText, Sparkles
} from 'lucide-react'

// ─── STATUS BADGE ─────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const cfg = statusConfig[status] || { label: status, class: 'status-progress' }
  return <span className={cn('status-badge', cfg.class)}>{cfg.label}</span>
}

// ─── STAT CARD ────────────────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, sub, accent, onClick }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'card text-left hover:shadow-card-hover transition-all duration-150 active:scale-[0.99]',
        'focus-visible:ring-2 focus-visible:ring-gov-navy',
        onClick ? 'cursor-pointer' : 'cursor-default'
      )}
    >
      <div className="flex items-start justify-between">
        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', accent)}>
          <Icon size={20} className="text-white" />
        </div>
        {onClick && <ChevronRight size={16} className="text-slate-300 mt-1" />}
      </div>
      <p className="text-3xl font-bold text-slate-800 mt-4">{value}</p>
      <p className="text-sm font-semibold text-slate-600 mt-0.5">{label}</p>
      {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
    </button>
  )
}

// ─── APPLICATION ROW ──────────────────────────────────────────────────────
function ApplicationRow({ app, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left flex items-center gap-4 p-4 hover:bg-gov-bg rounded-xl transition-colors group"
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <p className="font-semibold text-slate-800 text-sm truncate">{app.schemeTitle}</p>
          <StatusBadge status={app.status} />
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="font-mono">{app.id}</span>
          <span>·</span>
          <span>Applied {formatDate(app.appliedDate)}</span>
          {app.amount && (
            <>
              <span>·</span>
              <span className="text-green-600 font-semibold">{formatCurrency(app.amount)}</span>
            </>
          )}
        </div>
      </div>

      {/* Action required indicator */}
      {app.status === 'deficiency' && (
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-50 border border-orange-200 rounded-lg shrink-0">
          <AlertTriangle size={13} className="text-orange-600" />
          <span className="text-xs font-semibold text-orange-700">Action Required</span>
        </div>
      )}

      <ChevronRight size={16} className="text-slate-300 group-hover:text-gov-navy transition-colors shrink-0" />
    </button>
  )
}

// ─── DASHBOARD PAGE ───────────────────────────────────────────────────────
export default function WorkerDashboard() {
  const navigate = useNavigate()

  const eligibleSchemes = schemeCatalogue.filter(s => s.eligible).length
  const totalSchemes    = schemeCatalogue.length
  const activeApps      = mockApplications.filter(a => !['disbursed', 'rejected'].includes(a.status))
  const actionRequired  = mockApplications.filter(a => a.status === 'deficiency')
  const unreadNotifs    = mockNotifications.filter(n => !n.read)

  const membershipYears = Math.floor(mockWorker.membershipMonths / 12)
  const membershipMos   = mockWorker.membershipMonths % 12

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* ── Action Required Banner ── */}
      {actionRequired.length > 0 && (
        <div
          onClick={() => navigate('/worker/applications')}
          className="flex items-start sm:items-center gap-4 p-4 sm:p-5 bg-orange-50 border border-orange-200 rounded-xl cursor-pointer hover:bg-orange-100/70 transition-colors"
        >
          <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center shrink-0">
            <AlertTriangle size={20} className="text-orange-600" />
          </div>
          <div className="flex-1">
            <p className="font-bold text-orange-800 text-sm">
              {actionRequired.length} application{actionRequired.length > 1 ? 's' : ''} need{actionRequired.length === 1 ? 's' : ''} your attention
            </p>
            <p className="text-orange-600 text-xs mt-0.5">
              A deficiency has been raised. Please upload the required documents to continue processing.
            </p>
          </div>
          <ArrowRight size={18} className="text-orange-500 shrink-0 mt-0.5 sm:mt-0" />
        </div>
      )}

      {/* ── Greeting + Member Info ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="label-overline">Welcome back</p>
          <h2 className="text-2xl font-bold text-slate-800 mt-1">
            {mockWorker.name.split(' ')[0]} 👋
          </h2>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm text-slate-500">
            <span className="flex items-center gap-1.5">
              <Building2 size={13} />
              {mockWorker.establishment}
            </span>
            <span className="flex items-center gap-1.5">
              <CalendarDays size={13} />
              Member since {formatDate(mockWorker.membershipDate)}
              <span className="text-gov-navy font-semibold">
                ({membershipYears}y {membershipMos}m)
              </span>
            </span>
          </div>
        </div>

        <button
          onClick={() => navigate('/worker/schemes')}
          className="btn-primary flex items-center gap-2 shrink-0"
        >
          <Sparkles size={16} />
          Apply for a Scheme
        </button>
      </div>

      {/* ── Stats Grid ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Layers}
          label="Eligible Schemes"
          value={eligibleSchemes}
          sub={`of ${totalSchemes} total`}
          accent="bg-gov-navy"
          onClick={() => navigate('/worker/schemes')}
        />
        <StatCard
          icon={FileText}
          label="Active Applications"
          value={activeApps.length}
          sub={activeApps.length ? 'In progress' : 'None in progress'}
          accent="bg-gov-teal"
          onClick={() => navigate('/worker/applications')}
        />
        <StatCard
          icon={AlertTriangle}
          label="Action Required"
          value={actionRequired.length}
          sub={actionRequired.length ? 'Needs your response' : 'All clear'}
          accent={actionRequired.length ? 'bg-orange-500' : 'bg-slate-400'}
          onClick={actionRequired.length ? () => navigate('/worker/applications') : null}
        />
        <StatCard
          icon={Bell}
          label="Unread Alerts"
          value={unreadNotifs.length}
          sub={unreadNotifs.length ? 'New updates' : 'Up to date'}
          accent={unreadNotifs.length ? 'bg-gov-saffron' : 'bg-slate-400'}
          onClick={() => navigate('/worker/notifications')}
        />
      </div>

      {/* ── Two-column: Recent Applications + Membership Card ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Recent applications */}
        <div className="lg:col-span-2 card p-0 overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gov-border">
            <div>
              <h3 className="font-bold text-slate-800 text-base">Recent Applications</h3>
              <p className="text-xs text-slate-400 mt-0.5">Your latest welfare scheme submissions</p>
            </div>
            <button
              onClick={() => navigate('/worker/applications')}
              className="text-xs text-gov-navy font-semibold hover:underline flex items-center gap-1"
            >
              View all <ChevronRight size={13} />
            </button>
          </div>

          <div className="divide-y divide-gov-border px-2 py-2">
            {mockApplications.length === 0 ? (
              <div className="py-12 text-center">
                <FileText size={32} className="mx-auto text-slate-200 mb-3" />
                <p className="text-sm text-slate-400 font-medium">No applications yet</p>
                <p className="text-xs text-slate-300 mt-1">Apply for a welfare scheme to get started</p>
              </div>
            ) : (
              mockApplications.map(app => (
                <ApplicationRow
                  key={app.id}
                  app={app}
                  onClick={() => navigate(`/worker/applications/${app.id}`)}
                />
              ))
            )}
          </div>
        </div>

        {/* Membership + profile card */}
        <div className="space-y-4">
          {/* Membership card */}
          <div className="bg-gov-navy rounded-xl p-5 text-white relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/5" />
            <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-white/5" />

            <div className="relative">
              <p className="label-overline text-white/40">Member Card</p>
              <p className="font-bold text-lg mt-2 leading-tight">{mockWorker.name}</p>
              <p className="font-mono text-gov-saffron-light text-sm mt-1">{mockWorker.id}</p>

              <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-2 gap-3">
                <div>
                  <p className="text-white/40 text-[10px] uppercase tracking-wider">District</p>
                  <p className="text-white text-sm font-semibold mt-0.5">{mockWorker.district}</p>
                </div>
                <div>
                  <p className="text-white/40 text-[10px] uppercase tracking-wider">Status</p>
                  <p className="text-green-400 text-sm font-bold mt-0.5">● Active</p>
                </div>
                <div>
                  <p className="text-white/40 text-[10px] uppercase tracking-wider">Membership</p>
                  <p className="text-white text-sm font-semibold mt-0.5">
                    {membershipYears}y {membershipMos}m
                  </p>
                </div>
                <div>
                  <p className="text-white/40 text-[10px] uppercase tracking-wider">Since</p>
                  <p className="text-white text-sm font-semibold mt-0.5">
                    {formatDate(mockWorker.membershipDate)}
                  </p>
                </div>
              </div>

              {/* QR code placeholder */}
              <div className="mt-4 flex items-center gap-2">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                  {/* NOTE (DEMO): Replace with actual QR code component in production */}
                  <div className="grid grid-cols-3 gap-0.5 p-1">
                    {Array(9).fill(0).map((_, i) => (
                      <div key={i} className={cn('w-2 h-2 rounded-sm', i % 3 === 0 || i === 4 ? 'bg-slate-800' : 'bg-slate-300')} />
                    ))}
                  </div>
                </div>
                <p className="text-white/40 text-[10px] leading-tight">
                  Scan to verify<br />member status
                </p>
              </div>
            </div>
          </div>

          {/* Quick actions */}
          <div className="card p-4">
            <p className="label-overline mb-3">Quick Actions</p>
            <div className="space-y-2">
              {[
                { label: 'Apply for a Scheme',    to: '/worker/schemes',       icon: Sparkles },
                { label: 'Track Application',      to: '/worker/applications',  icon: TrendingUp },
                { label: 'View Notifications',     to: '/worker/notifications', icon: Bell },
              ].map(({ label, to, icon: Icon }) => (
                <button
                  key={to}
                  onClick={() => navigate(to)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
                             hover:bg-gov-bg text-sm font-medium text-slate-700 transition-colors group"
                >
                  <Icon size={16} className="text-gov-navy" />
                  <span className="flex-1 text-left">{label}</span>
                  <ChevronRight size={14} className="text-slate-300 group-hover:text-gov-navy transition-colors" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Recent Notifications ── */}
      {unreadNotifs.length > 0 && (
        <div className="card p-0 overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gov-border">
            <h3 className="font-bold text-slate-800 text-base">Recent Notifications</h3>
            <button
              onClick={() => navigate('/worker/notifications')}
              className="text-xs text-gov-navy font-semibold hover:underline flex items-center gap-1"
            >
              View all <ChevronRight size={13} />
            </button>
          </div>
          <div className="divide-y divide-gov-border">
            {unreadNotifs.slice(0, 2).map(notif => (
              <div key={notif.id} className="flex items-start gap-4 px-6 py-4">
                <div className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5',
                  notif.type === 'action_required' ? 'bg-orange-100' :
                  notif.type === 'success'         ? 'bg-green-100'  : 'bg-blue-100'
                )}>
                  {notif.type === 'action_required' ? <AlertTriangle size={14} className="text-orange-600" /> :
                   notif.type === 'success'         ? <CheckCircle2  size={14} className="text-green-600"  /> :
                                                      <Clock          size={14} className="text-blue-600"   />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800">{notif.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{notif.message}</p>
                </div>
                <span className="text-[11px] text-slate-400 shrink-0">{formatDate(notif.date)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
