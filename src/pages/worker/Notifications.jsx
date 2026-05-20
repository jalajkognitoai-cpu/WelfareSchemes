import React from 'react'
import { useNavigate } from 'react-router-dom'
import { mockNotifications } from '@/data/mockData'
import { formatDate, cn } from '@/lib/utils'
import { AlertTriangle, CheckCircle2, Clock, ArrowRight, Bell } from 'lucide-react'

export default function Notifications() {
  const navigate = useNavigate()

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <p className="label-overline">Worker Portal</p>
        <h2 className="text-2xl font-bold text-slate-800 mt-1">Notifications</h2>
        <p className="text-slate-500 text-sm mt-1">Updates and alerts about your applications.</p>
      </div>

      {mockNotifications.length === 0 ? (
        <div className="card py-16 text-center">
          <Bell size={36} className="mx-auto text-slate-200 mb-4" />
          <p className="font-semibold text-slate-500">No notifications yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {mockNotifications.map(n => (
            <div
              key={n.id}
              onClick={() => n.applicationId && navigate(`/worker/applications/${n.applicationId}`)}
              className={cn(
                'card p-5 cursor-pointer hover:shadow-card-hover transition-all group',
                !n.read && 'border-l-4 border-l-gov-navy'
              )}
            >
              <div className="flex items-start gap-4">
                <div className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center shrink-0',
                  n.type === 'action_required' ? 'bg-orange-100' :
                  n.type === 'success'         ? 'bg-green-100'  : 'bg-blue-100'
                )}>
                  {n.type === 'action_required' ? <AlertTriangle size={18} className="text-orange-600" /> :
                   n.type === 'success'         ? <CheckCircle2  size={18} className="text-green-600"  /> :
                                                  <Clock          size={18} className="text-blue-600"   />}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-slate-800 text-sm">{n.title}</p>
                    {!n.read && (
                      <span className="w-2 h-2 bg-gov-saffron rounded-full shrink-0 mt-1.5" />
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{n.message}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[11px] text-slate-400">{formatDate(n.date)}</span>
                    {n.applicationId && (
                      <>
                        <span className="text-slate-200">·</span>
                        <span className="text-[11px] text-gov-navy font-semibold group-hover:underline flex items-center gap-0.5">
                          View application <ArrowRight size={10} />
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
