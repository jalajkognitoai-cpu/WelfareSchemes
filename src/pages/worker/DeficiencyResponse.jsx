import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { mockApplications } from '@/data/mockData'
import { cn, formatDate } from '@/lib/utils'
import {
  ChevronLeft, AlertTriangle, CheckCircle2, Upload,
  FileText, Eye, X, Paperclip, Send, Info, ArrowRight
} from 'lucide-react'

// ─── FILE UPLOAD ZONE (inline) ────────────────────────────────────────────
function FileUpload({ label, hint, value, onChange }) {
  const [drag, setDrag] = useState(false)

  return (
    <div>
      <p className="text-sm font-medium text-slate-700 mb-1.5">{label}</p>
      {hint && <p className="text-xs text-slate-400 mb-2">{hint}</p>}

      {value ? (
        <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-xl">
          <FileText size={16} className="text-green-600 shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-green-800 truncate">{value.name}</p>
            <p className="text-xs text-green-600">{(value.size / 1024).toFixed(1)} KB</p>
          </div>
          <div className="flex gap-1">
            <button className="p-1.5 text-green-600 hover:bg-green-100 rounded-lg transition-colors">
              <Eye size={14} />
            </button>
            <button
              onClick={() => onChange(null)}
              className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={e => { e.preventDefault(); setDrag(true) }}
          onDragLeave={() => setDrag(false)}
          onDrop={e => { e.preventDefault(); setDrag(false); e.dataTransfer.files[0] && onChange(e.dataTransfer.files[0]) }}
          onClick={() => document.getElementById(`deficiency-file-${label.replace(/\s/g,'')}`).click()}
          className={cn(
            'border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all',
            drag ? 'border-gov-navy bg-gov-navy/5' : 'border-gov-border hover:border-gov-navy/40 hover:bg-gov-bg'
          )}
        >
          <input
            id={`deficiency-file-${label.replace(/\s/g,'')}`}
            type="file"
            className="hidden"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={e => e.target.files[0] && onChange(e.target.files[0])}
          />
          <Paperclip size={18} className="mx-auto text-slate-300 mb-1.5" />
          <p className="text-sm text-slate-500 font-medium">
            Drop here or <span className="text-gov-navy font-semibold">browse</span>
          </p>
          <p className="text-xs text-slate-400 mt-0.5">PDF, JPG, PNG · Max 5MB</p>
        </div>
      )}
    </div>
  )
}

// ─── DEFICIENCY ITEM ──────────────────────────────────────────────────────
function DeficiencyItem({ item, index, response, onResponseChange }) {
  const [file, setFile] = useState(null)

  return (
    <div className={cn(
      'rounded-xl border-2 overflow-hidden',
      response.resolved ? 'border-green-200' : 'border-orange-200'
    )}>
      {/* Header */}
      <div className={cn(
        'px-5 py-3 flex items-center justify-between',
        response.resolved ? 'bg-green-50' : 'bg-orange-50'
      )}>
        <div className="flex items-center gap-2">
          {response.resolved
            ? <CheckCircle2 size={16} className="text-green-600" />
            : <AlertTriangle size={16} className="text-orange-600" />
          }
          <span className={cn(
            'text-sm font-bold',
            response.resolved ? 'text-green-800' : 'text-orange-800'
          )}>
            Issue {index + 1}: {item.type}
          </span>
        </div>
        {response.resolved && (
          <span className="px-2 py-0.5 bg-green-200 text-green-800 text-[10px] font-bold rounded-full">
            ✓ Resolved
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-5 space-y-4">
        {/* Original issue */}
        <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
          <Info size={14} className="text-slate-400 mt-0.5 shrink-0" />
          <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
        </div>

        {/* Response area */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Your Response / Clarification
            <span className="text-slate-400 font-normal ml-1">(optional)</span>
          </label>
          <textarea
            rows={2}
            placeholder="Add any additional explanation for the reviewer…"
            value={response.note}
            onChange={e => onResponseChange({ ...response, note: e.target.value })}
            className="w-full px-4 py-2.5 border border-gov-border rounded-xl text-sm resize-none
                       focus:outline-none focus:ring-2 focus:ring-gov-navy"
          />
        </div>

        {/* File upload for this specific deficiency */}
        <FileUpload
          label="Upload Corrected Document"
          hint="Replace the rejected document with the correct version"
          value={response.file}
          onChange={file => onResponseChange({ ...response, file, resolved: !!file })}
        />
      </div>
    </div>
  )
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────
export default function DeficiencyResponse() {
  const { appId } = useParams()
  const navigate = useNavigate()

  const app = mockApplications.find(a => a.id === appId)

  const [responses, setResponses] = useState(
    app?.deficiency?.items?.map(() => ({ file: null, note: '', resolved: false })) || []
  )
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  if (!app || !app.deficiency) {
    return (
      <div className="max-w-xl mx-auto text-center py-16">
        <AlertTriangle size={40} className="mx-auto text-amber-400 mb-4" />
        <h2 className="text-xl font-bold text-slate-800">No Deficiency Found</h2>
        <p className="text-slate-500 mt-2 text-sm">This application has no pending deficiencies.</p>
        <button onClick={() => navigate('/worker/applications')} className="btn-primary mt-6">
          Back to Applications
        </button>
      </div>
    )
  }

  const resolvedCount = responses.filter(r => r.resolved).length
  const allResolved   = resolvedCount === app.deficiency.items.length

  const handleSubmit = () => {
    setLoading(true)
    // NOTE (DEMO): Simulating resubmission delay. In production this sends the
    // response to the claims API and re-triggers the DA review workflow.
    setTimeout(() => { setLoading(false); setSubmitted(true) }, 1500)
  }

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto text-center py-12 space-y-6">
        <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center">
          <CheckCircle2 size={40} className="text-green-600" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-800">Response Submitted!</h3>
          <p className="text-slate-500 text-sm mt-2 max-w-sm mx-auto leading-relaxed">
            Your corrected documents have been resubmitted. The Dealing Assistant will review them
            and update the status within 7 working days.
          </p>
        </div>
        <div className="inline-block bg-gov-bg border border-gov-border rounded-xl px-6 py-4">
          <p className="text-xs text-slate-400 uppercase tracking-wider">Application Reference</p>
          <p className="font-mono font-bold text-gov-navy text-lg mt-1">{app.id}</p>
        </div>
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => navigate(`/worker/applications/${app.id}`)}
            className="btn-primary flex items-center gap-2"
          >
            Track Application <ArrowRight size={15} />
          </button>
          <button onClick={() => navigate('/worker/dashboard')} className="btn-secondary">
            Go to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">

      {/* Back */}
      <button
        onClick={() => navigate(`/worker/applications/${app.id}`)}
        className="flex items-center gap-1.5 text-slate-400 hover:text-gov-navy text-sm transition-colors"
      >
        <ChevronLeft size={16} /> Back to Application
      </button>

      {/* Header */}
      <div>
        <p className="label-overline">Deficiency Response</p>
        <h2 className="text-xl font-bold text-slate-800 mt-1">{app.schemeTitle}</h2>
        <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-400">
          <span className="font-mono">{app.id}</span>
          <span>·</span>
          <span>Deficiency raised by {app.deficiency.raisedBy}</span>
          <span>·</span>
          <span>{formatDate(app.deficiency.raisedOn)}</span>
        </div>
      </div>

      {/* Progress indicator */}
      <div className="card p-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-semibold text-slate-700">
            Issues Resolved: <span className="text-gov-navy">{resolvedCount} / {app.deficiency.items.length}</span>
          </p>
          {allResolved && (
            <span className="text-xs text-green-600 font-bold flex items-center gap-1">
              <CheckCircle2 size={13} /> All resolved — ready to submit
            </span>
          )}
        </div>
        <div className="flex gap-1.5">
          {app.deficiency.items.map((_, i) => (
            <div
              key={i}
              className={cn(
                'flex-1 h-2 rounded-full transition-all',
                responses[i]?.resolved ? 'bg-green-400' : 'bg-orange-200'
              )}
            />
          ))}
        </div>
      </div>

      {/* How to respond guide */}
      <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl border border-blue-100">
        <Info size={16} className="text-blue-500 mt-0.5 shrink-0" />
        <div>
          <p className="text-sm font-bold text-blue-800">How to respond</p>
          <ol className="mt-1 space-y-0.5 text-xs text-blue-700">
            <li>1. Read each issue raised by the Dealing Assistant carefully.</li>
            <li>2. Upload the corrected document for each issue.</li>
            <li>3. Optionally add a clarification note.</li>
            <li>4. Submit — your application will re-enter the review queue.</li>
          </ol>
        </div>
      </div>

      {/* Deficiency items */}
      <div className="space-y-4">
        {app.deficiency.items.map((item, i) => (
          <DeficiencyItem
            key={i}
            item={item}
            index={i}
            response={responses[i]}
            onResponseChange={resp => {
              const next = [...responses]
              next[i] = resp
              setResponses(next)
            }}
          />
        ))}
      </div>

      {/* Submit */}
      <div className="card p-5">
        <div className="flex items-start gap-3 mb-4">
          <input type="checkbox" id="resubmit-confirm" className="mt-1 accent-gov-navy" />
          <label htmlFor="resubmit-confirm" className="text-sm text-slate-600 leading-relaxed cursor-pointer">
            I confirm that the documents I have uploaded are correct and complete.
            I understand that repeated deficiencies may delay processing of my application.
          </label>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleSubmit}
            disabled={loading || resolvedCount === 0}
            className={cn(
              'btn-primary flex items-center gap-2',
              (loading || resolvedCount === 0) && 'opacity-60 cursor-not-allowed'
            )}
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Submitting…
              </>
            ) : (
              <>
                <Send size={15} />
                Resubmit Application
              </>
            )}
          </button>
          <p className="text-xs text-slate-400">
            {resolvedCount === 0
              ? 'Upload at least one corrected document to proceed'
              : `${resolvedCount} of ${app.deficiency.items.length} issues addressed`
            }
          </p>
        </div>
      </div>
    </div>
  )
}
