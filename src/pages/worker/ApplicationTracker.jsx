import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { mockApplications, statusConfig } from '@/data/mockData'
import { cn, formatDate, formatCurrency } from '@/lib/utils'
import {
  ChevronLeft, ChevronRight, CheckCircle2, Clock, AlertTriangle,
  Circle, XCircle, FileText, Search, Filter, ArrowRight,
  Download, RefreshCw
} from 'lucide-react'

// ─── STATUS BADGE ─────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const cfg = statusConfig[status] || { label: status, class: 'status-progress' }
  return <span className={cn('status-badge', cfg.class)}>{cfg.label}</span>
}

// ─── TIMELINE ─────────────────────────────────────────────────────────────
function Timeline({ timeline }) {
  return (
    <div className="relative">
      {timeline.map((item, idx) => {
        const isLast    = idx === timeline.length - 1
        const icon = item.done && !item.deficient
          ? <CheckCircle2 size={18} className="text-green-600" />
          : item.deficient
            ? <AlertTriangle size={18} className="text-orange-500" />
            : item.current
              ? <div className="w-4 h-4 border-2 border-gov-navy rounded-full animate-pulse bg-gov-navy/20" />
              : <Circle size={18} className="text-slate-300" />

        return (
          <div key={idx} className="flex gap-4">
            {/* Icon + connector */}
            <div className="flex flex-col items-center">
              <div className={cn(
                'w-9 h-9 rounded-full flex items-center justify-center shrink-0 border-2',
                item.done && !item.deficient ? 'bg-green-50 border-green-200' :
                item.deficient               ? 'bg-orange-50 border-orange-200' :
                item.current                 ? 'bg-gov-navy/10 border-gov-navy' :
                                               'bg-slate-50 border-slate-200'
              )}>
                {icon}
              </div>
              {!isLast && (
                <div className={cn(
                  'w-0.5 flex-1 my-1 min-h-[2rem]',
                  item.done ? 'bg-green-200' : 'bg-slate-200'
                )} />
              )}
            </div>

            {/* Content */}
            <div className={cn('pb-6', isLast && 'pb-0')}>
              <div className="flex items-center gap-2 flex-wrap">
                <p className={cn(
                  'font-semibold text-sm',
                  item.done && !item.deficient ? 'text-slate-800' :
                  item.deficient               ? 'text-orange-700' :
                  item.current                 ? 'text-gov-navy' : 'text-slate-400'
                )}>
                  {item.stage}
                </p>
                {item.current && (
                  <span className="px-2 py-0.5 bg-gov-navy/10 text-gov-navy text-[10px] font-bold rounded-full">
                    Current Stage
                  </span>
                )}
                {item.deficient && (
                  <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-[10px] font-bold rounded-full">
                    Action Required
                  </span>
                )}
              </div>
              {item.date && (
                <p className="text-xs text-slate-400 mt-0.5">{formatDate(item.date)}</p>
              )}
              {item.note && (
                <p className={cn(
                  'text-xs mt-1 leading-relaxed',
                  item.deficient ? 'text-orange-600' : 'text-slate-500'
                )}>
                  {item.note}
                </p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ─── SINGLE APPLICATION DETAIL VIEW ───────────────────────────────────────
function ApplicationDetail({ app, onBack, onRespondToDeficiency }) {
  const navigate = useNavigate()
  return (
    <div className="space-y-6">
      {/* Back + header */}
      <div>
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-slate-400 hover:text-gov-navy text-sm mb-4 transition-colors"
        >
          <ChevronLeft size={16} /> Back to all applications
        </button>

        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div>
            <p className="label-overline">Application Tracker</p>
            <h2 className="text-xl font-bold text-slate-800 mt-1">{app.schemeTitle}</h2>
            <div className="flex items-center gap-3 mt-2 flex-wrap">
              <span className="font-mono text-sm text-slate-500">{app.id}</span>
              <StatusBadge status={app.status} />
            </div>
          </div>

          {/* Download sanction order — only for approved/disbursed */}
          {['approved', 'disbursed'].includes(app.status) && (
            <button className="btn-secondary flex items-center gap-2 shrink-0 text-sm">
              <Download size={15} /> Download Sanction Order
            </button>
          )}
        </div>
      </div>

      {/* Deficiency alert */}
      {app.status === 'deficiency' && app.deficiency && (
        <div className="border border-orange-200 rounded-xl overflow-hidden">
          <div className="bg-orange-50 px-5 py-3 flex items-center gap-2">
            <AlertTriangle size={16} className="text-orange-600" />
            <p className="font-bold text-orange-800 text-sm">Action Required — Deficiency Raised</p>
          </div>
          <div className="p-5 space-y-3">
            <div className="text-xs text-slate-500">
              Raised by <strong>{app.deficiency.raisedBy}</strong> on {formatDate(app.deficiency.raisedOn)}
            </div>
            {app.deficiency.items.map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-3 bg-orange-50/50 rounded-lg border border-orange-100">
                <span className="w-5 h-5 rounded-full bg-orange-200 text-orange-800 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <div>
                  <p className="text-xs font-semibold text-orange-800">{item.type}</p>
                  <p className="text-xs text-orange-700 mt-0.5 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
            <button
              onClick={() => navigate(`/worker/deficiency/${app.id}`)}
              className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2"
            >
              Respond to Deficiency <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}

      {/* Application summary + timeline side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

        {/* Summary */}
        <div className="lg:col-span-2 space-y-4">
          <div className="card">
            <p className="label-overline mb-3">Application Summary</p>
            <div className="space-y-3">
              {[
                { label: 'Scheme',       value: app.schemeTitle },
                { label: 'Applied On',   value: formatDate(app.appliedDate) },
                { label: 'Status',       value: <StatusBadge status={app.status} /> },
                { label: 'Benefit',      value: app.amount ? formatCurrency(app.amount) : 'Pending calculation' },
                { label: 'Current Stage', value: app.currentStage?.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-start gap-3">
                  <span className="text-xs text-slate-400 font-medium shrink-0">{label}</span>
                  <span className="text-sm font-semibold text-slate-700 text-right">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* SMS notification log */}
          <div className="card">
            <p className="label-overline mb-3">Notifications Sent</p>
            <div className="space-y-2.5 text-xs text-slate-500">
              <div className="flex items-start gap-2">
                <CheckCircle2 size={12} className="text-green-500 mt-0.5 shrink-0" />
                <span>SMS: Application submitted — {formatDate(app.appliedDate)}</span>
              </div>
              {app.status === 'deficiency' && (
                <div className="flex items-start gap-2">
                  <AlertTriangle size={12} className="text-orange-500 mt-0.5 shrink-0" />
                  <span>SMS + WhatsApp: Deficiency raised — {formatDate(app.deficiency?.raisedOn)}</span>
                </div>
              )}
              {app.status === 'disbursed' && (
                <div className="flex items-start gap-2">
                  <CheckCircle2 size={12} className="text-green-500 mt-0.5 shrink-0" />
                  <span>SMS: Amount credited — {formatDate(app.timeline[5]?.date)}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="lg:col-span-3 card">
          <div className="flex items-center justify-between mb-5">
            <p className="font-bold text-slate-800">Application Journey</p>
            <button className="text-xs text-slate-400 flex items-center gap-1 hover:text-gov-navy">
              <RefreshCw size={11} /> Refresh
            </button>
          </div>
          <Timeline timeline={app.timeline} />
        </div>
      </div>
    </div>
  )
}

// ─── APPLICATIONS LIST ─────────────────────────────────────────────────────
function ApplicationsList({ onSelect }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const navigate = useNavigate()

  const filtered = mockApplications.filter(app => {
    const matchSearch = app.schemeTitle.toLowerCase().includes(search.toLowerCase()) ||
                        app.id.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || app.status === filter
    return matchSearch && matchFilter
  })

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <p className="label-overline">Worker Portal</p>
        <h2 className="text-2xl font-bold text-slate-800 mt-1">My Applications</h2>
        <p className="text-slate-500 text-sm mt-1">Track the status of all your welfare scheme applications.</p>
      </div>

      {/* Search + filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by scheme name or application ID…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gov-border rounded-xl text-sm
                       bg-white focus:outline-none focus:ring-2 focus:ring-gov-navy"
          />
        </div>
        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="px-4 py-2.5 border border-gov-border rounded-xl text-sm bg-white
                     focus:outline-none focus:ring-2 focus:ring-gov-navy text-slate-700"
        >
          <option value="all">All Statuses</option>
          <option value="submitted">Submitted</option>
          <option value="under_review">Under Review</option>
          <option value="deficiency">Action Required</option>
          <option value="approved">Approved</option>
          <option value="disbursed">Disbursed</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {/* Applications */}
      {filtered.length === 0 ? (
        <div className="card py-16 text-center">
          <FileText size={36} className="mx-auto text-slate-200 mb-4" />
          <p className="font-semibold text-slate-500">No applications found</p>
          <p className="text-sm text-slate-400 mt-1">Try adjusting your search or filters</p>
          <button
            onClick={() => navigate('/worker/schemes')}
            className="btn-primary mt-6 inline-flex items-center gap-2"
          >
            Apply for a Scheme
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(app => (
            <button
              key={app.id}
              onClick={() => onSelect(app.id)}
              className={cn(
                'w-full text-left card p-5 hover:shadow-card-hover transition-all group',
                app.status === 'deficiency' && 'border-l-4 border-l-orange-400'
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1.5">
                    <p className="font-bold text-slate-800 text-base">{app.schemeTitle}</p>
                    <StatusBadge status={app.status} />
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-400 flex-wrap">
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

                  {/* Stage progress bar */}
                  <div className="mt-3 flex items-center gap-2">
                    {app.timeline.map((t, i) => (
                      <div
                        key={i}
                        className={cn(
                          'flex-1 h-1.5 rounded-full',
                          t.done && !t.deficient ? 'bg-green-400' :
                          t.deficient            ? 'bg-orange-400' :
                          t.current              ? 'bg-gov-navy'   : 'bg-slate-200'
                        )}
                      />
                    ))}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Stage {app.timeline.filter(t => t.done || t.current).length} of {app.timeline.length}
                    {' — '}
                    {app.timeline.find(t => t.current)?.stage ||
                     (app.status === 'disbursed' ? 'Completed' : 'Pending')}
                  </p>
                </div>

                <ChevronRight size={18} className="text-slate-300 group-hover:text-gov-navy transition-colors shrink-0 mt-1" />
              </div>

              {/* Action required inline CTA */}
              {app.status === 'deficiency' && (
                <div className="mt-3 pt-3 border-t border-orange-100 flex items-center gap-2">
                  <AlertTriangle size={13} className="text-orange-500" />
                  <p className="text-xs text-orange-700 font-semibold">
                    {app.deficiency?.items?.length} issue{app.deficiency?.items?.length > 1 ? 's' : ''} raised — tap to view and respond
                  </p>
                </div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── PAGE ENTRY POINT ─────────────────────────────────────────────────────
export default function ApplicationTracker() {
  const { appId } = useParams()
  const navigate = useNavigate()

  const selectedApp = appId ? mockApplications.find(a => a.id === appId) : null

  if (appId && selectedApp) {
    return (
      <div className="max-w-4xl mx-auto">
        <ApplicationDetail
          app={selectedApp}
          onBack={() => navigate('/worker/applications')}
        />
      </div>
    )
  }

  return (
    <ApplicationsList onSelect={id => navigate(`/worker/applications/${id}`)} />
  )
}
