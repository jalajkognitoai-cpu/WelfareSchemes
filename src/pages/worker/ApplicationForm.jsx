import React, { useState, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { schemeCatalogue, mockWorker } from '@/data/mockData'
import { cn, formatCurrency } from '@/lib/utils'
import {
  ChevronRight, ChevronLeft, Upload, X, CheckCircle2,
  AlertCircle, Info, FileText, Eye, Glasses, Baby,
  AlertTriangle, Calculator, User, Paperclip
} from 'lucide-react'

// ─── WIZARD STEP INDICATOR ────────────────────────────────────────────────
function WizardSteps({ steps, currentStep }) {
  return (
    <div className="flex items-center gap-0 mb-8">
      {steps.map((step, idx) => {
        const done    = idx < currentStep
        const active  = idx === currentStep
        const last    = idx === steps.length - 1
        return (
          <React.Fragment key={step}>
            <div className="flex flex-col items-center gap-1.5">
              <div className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all',
                done   ? 'bg-gov-teal text-white'      :
                active ? 'bg-gov-navy text-white ring-4 ring-gov-navy/20' :
                         'bg-slate-100 text-slate-400'
              )}>
                {done ? <CheckCircle2 size={16} /> : idx + 1}
              </div>
              <span className={cn(
                'text-[11px] font-medium text-center w-16 leading-tight hidden sm:block',
                active ? 'text-gov-navy' : done ? 'text-gov-teal' : 'text-slate-400'
              )}>
                {step}
              </span>
            </div>
            {!last && (
              <div className={cn(
                'flex-1 h-0.5 mx-1 mb-5 transition-colors',
                idx < currentStep ? 'bg-gov-teal' : 'bg-slate-200'
              )} />
            )}
          </React.Fragment>
        )
      })}
    </div>
  )
}

// ─── FILE UPLOAD ZONE ─────────────────────────────────────────────────────
function FileUploadZone({ label, hint, required, value, onChange, accept = '.pdf,.jpg,.jpeg,.png' }) {
  const [dragging, setDragging] = useState(false)

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) onChange(file)
  }

  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1.5">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {hint && <p className="text-xs text-slate-400 mb-2">{hint}</p>}

      {value ? (
        // File selected state
        <div className="flex items-center gap-3 p-3.5 bg-green-50 border border-green-200 rounded-xl">
          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center shrink-0">
            <FileText size={16} className="text-green-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-green-800 truncate">{value.name}</p>
            <p className="text-xs text-green-600">{(value.size / 1024).toFixed(1)} KB · Uploaded</p>
          </div>
          <div className="flex items-center gap-2">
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
        // Drop zone
        <div
          onDragOver={e => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={cn(
            'border-2 border-dashed rounded-xl p-6 text-center transition-all cursor-pointer',
            dragging
              ? 'border-gov-navy bg-gov-navy/5'
              : 'border-gov-border hover:border-gov-navy/40 hover:bg-gov-bg'
          )}
          onClick={() => document.getElementById(`file-${label.replace(/\s/g,'')}`).click()}
        >
          <input
            id={`file-${label.replace(/\s/g,'')}`}
            type="file"
            accept={accept}
            className="hidden"
            onChange={e => e.target.files[0] && onChange(e.target.files[0])}
          />
          <Paperclip size={20} className="mx-auto text-slate-300 mb-2" />
          <p className="text-sm font-medium text-slate-600">
            Drop file here or <span className="text-gov-navy font-semibold">browse</span>
          </p>
          <p className="text-xs text-slate-400 mt-1">PDF, JPG, PNG · Max 5MB</p>
        </div>
      )}
    </div>
  )
}

// ─── FORM FIELD ───────────────────────────────────────────────────────────
function FormField({ label, required, hint, error, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1.5">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {hint && <p className="text-xs text-slate-400 mb-1.5">{hint}</p>}
      {children}
      {error && (
        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
          <AlertCircle size={11} /> {error}
        </p>
      )}
    </div>
  )
}

function TextInput({ value, onChange, placeholder, type = 'text', readOnly, prefix, ...rest }) {
  return (
    <div className="relative">
      {prefix && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm font-medium">{prefix}</span>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        readOnly={readOnly}
        className={cn(
          'w-full px-4 py-2.5 border rounded-xl text-sm transition-colors',
          'focus:outline-none focus:ring-2 focus:ring-gov-navy focus:border-transparent',
          readOnly ? 'bg-slate-50 text-slate-500' : 'bg-white',
          'border-gov-border',
          prefix && 'pl-8'
        )}
        {...rest}
      />
    </div>
  )
}

function SelectInput({ value, onChange, options, placeholder }) {
  return (
    <select
      value={value}
      onChange={onChange}
      className="w-full px-4 py-2.5 border border-gov-border rounded-xl text-sm bg-white
                 focus:outline-none focus:ring-2 focus:ring-gov-navy focus:border-transparent
                 text-slate-700"
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  )
}

// ─── PRE-FILLED INFO BOX ──────────────────────────────────────────────────
function PreFilledInfo({ label, value }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">{label}</span>
      <span className="text-sm font-semibold text-slate-800">{value}</span>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// SCHEME-SPECIFIC FORM STEPS
// ═══════════════════════════════════════════════════════════════════════════

// ─── SPECTACLES (SCH-VI) ──────────────────────────────────────────────────
function SpectaclesDetailsStep({ data, setData }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-slate-800 mb-1">Applicant & Prescription Details</h3>
        <p className="text-sm text-slate-500">
          Provide details of the person who requires spectacles. This can be you or a registered dependent.
        </p>
      </div>

      {/* Claim type */}
      <FormField label="Claim is for" required>
        <div className="grid grid-cols-2 gap-3">
          {['self', 'dependent'].map(type => (
            <button
              key={type}
              type="button"
              onClick={() => setData(d => ({ ...d, claimFor: type, dependentId: '' }))}
              className={cn(
                'p-4 rounded-xl border-2 text-left transition-all',
                data.claimFor === type
                  ? 'border-gov-navy bg-gov-navy/5'
                  : 'border-gov-border hover:border-gov-navy/30'
              )}
            >
              <p className="font-semibold text-sm text-slate-800 capitalize">{type === 'self' ? 'Myself' : 'A Dependent'}</p>
              <p className="text-xs text-slate-400 mt-0.5">
                {type === 'self' ? 'Spectacles for the registered worker' : 'Spouse, child, or other dependent'}
              </p>
            </button>
          ))}
        </div>
      </FormField>

      {data.claimFor === 'dependent' && (
        <FormField label="Select Dependent" required>
          <SelectInput
            value={data.dependentId}
            onChange={e => setData(d => ({ ...d, dependentId: e.target.value }))}
            placeholder="— Select family member —"
            options={mockWorker.dependents.map(dep => ({
              value: dep.id,
              label: `${dep.name} (${dep.relation})`
            }))}
          />
        </FormField>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Right Eye Power (Sphere)" hint="e.g. -1.50, +2.00">
          <TextInput
            value={data.rightEye}
            onChange={e => setData(d => ({ ...d, rightEye: e.target.value }))}
            placeholder="-1.50"
          />
        </FormField>
        <FormField label="Left Eye Power (Sphere)" hint="e.g. -1.25, +1.75">
          <TextInput
            value={data.leftEye}
            onChange={e => setData(d => ({ ...d, leftEye: e.target.value }))}
            placeholder="-1.25"
          />
        </FormField>
        <FormField label="Prescription Date" required>
          <TextInput
            type="date"
            value={data.prescriptionDate}
            onChange={e => setData(d => ({ ...d, prescriptionDate: e.target.value }))}
          />
        </FormField>
        <FormField label="Purchase Amount" required hint="Actual amount you paid for spectacles">
          <TextInput
            type="number"
            value={data.purchaseAmount}
            onChange={e => setData(d => ({ ...d, purchaseAmount: e.target.value }))}
            placeholder="1800"
            prefix="₹"
          />
        </FormField>
      </div>

      <FormField label="Ophthalmologist Name" required>
        <TextInput
          value={data.doctorName}
          onChange={e => setData(d => ({ ...d, doctorName: e.target.value }))}
          placeholder="Dr. Name, Clinic Name, Panaji"
        />
      </FormField>

      {/* Auto-calculation callout */}
      {data.purchaseAmount && (
        <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl border border-blue-100">
          <Calculator size={18} className="text-blue-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-bold text-blue-800">Estimated Reimbursement</p>
            <p className="text-sm text-blue-700 mt-0.5">
              Your purchase amount of <strong>₹{data.purchaseAmount}</strong> is
              {Number(data.purchaseAmount) <= 2000
                ? <> within the ₹2,000 limit. You will receive <strong>₹{data.purchaseAmount}</strong>.</>
                : <> above the maximum. You will receive <strong>₹2,000</strong> (the scheme maximum).</>
              }
            </p>
            {/* NOTE (DEMO): Auto-calculation is mocked. In production, the Rule Engine
                validates the exact reimbursable amount server-side before final approval. */}
          </div>
        </div>
      )}
    </div>
  )
}

function SpectaclesDocsStep({ data, setData }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-slate-800 mb-1">Upload Documents</h3>
        <p className="text-sm text-slate-500">
          All documents marked with <span className="text-red-500">*</span> are mandatory.
          Ensure files are clear and legible.
        </p>
      </div>

      {/* Required docs checklist */}
      <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
        <p className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-2">Required Documents Checklist</p>
        <ul className="space-y-1.5">
          {[
            'Ophthalmologist Certificate / Prescription',
            'Original Purchase Bill / Receipt from optical shop',
            'Bank account passbook / cancelled cheque (for DBT)',
          ].map((doc, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-amber-700">
              <span className="w-4 h-4 rounded-full bg-amber-200 text-amber-800 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">{i+1}</span>
              {doc}
            </li>
          ))}
        </ul>
      </div>

      <FileUploadZone
        label="Ophthalmologist Certificate / Prescription"
        hint="Signed prescription from a registered ophthalmologist"
        required
        value={data.prescriptionDoc}
        onChange={val => setData(d => ({ ...d, prescriptionDoc: val }))}
      />

      <FileUploadZone
        label="Original Purchase Bill"
        hint="Receipt from optical shop showing spectacle cost"
        required
        value={data.billDoc}
        onChange={val => setData(d => ({ ...d, billDoc: val }))}
      />

      <FileUploadZone
        label="Bank Passbook / Cancelled Cheque"
        hint="For Direct Benefit Transfer (DBT) — must show account number and IFSC"
        required
        value={data.bankDoc}
        onChange={val => setData(d => ({ ...d, bankDoc: val }))}
      />
    </div>
  )
}

// ─── MATERNITY BENEFIT (SCH-VII) ──────────────────────────────────────────
function MaternityDetailsStep({ data, setData }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-slate-800 mb-1">Delivery & Child Details</h3>
        <p className="text-sm text-slate-500">
          Provide accurate details about the delivery. This benefit is available for up to 2 deliveries in a lifetime.
        </p>
      </div>

      {/* Beneficiary — self or wife */}
      <FormField label="Benefit claimed for" required>
        <div className="grid grid-cols-2 gap-3">
          {[
            { val: 'self', title: 'Female Worker (Self)', sub: 'The registered worker herself' },
            { val: 'wife', title: "Worker's Wife", sub: 'Wife of the registered male worker' },
          ].map(opt => (
            <button
              key={opt.val}
              type="button"
              onClick={() => setData(d => ({ ...d, beneficiary: opt.val }))}
              className={cn(
                'p-4 rounded-xl border-2 text-left transition-all',
                data.beneficiary === opt.val
                  ? 'border-gov-navy bg-gov-navy/5'
                  : 'border-gov-border hover:border-gov-navy/30'
              )}
            >
              <p className="font-semibold text-sm text-slate-800">{opt.title}</p>
              <p className="text-xs text-slate-400 mt-0.5">{opt.sub}</p>
            </button>
          ))}
        </div>
      </FormField>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Date of Delivery" required hint="Application must be filed within 6 months of this date">
          <TextInput
            type="date"
            value={data.deliveryDate}
            onChange={e => setData(d => ({ ...d, deliveryDate: e.target.value }))}
          />
        </FormField>

        <FormField label="Child's Name">
          <TextInput
            value={data.childName}
            onChange={e => setData(d => ({ ...d, childName: e.target.value }))}
            placeholder="As per birth certificate"
          />
        </FormField>

        <FormField label="Child's Gender" required>
          <SelectInput
            value={data.childGender}
            onChange={e => setData(d => ({ ...d, childGender: e.target.value }))}
            placeholder="— Select —"
            options={[
              { value: 'male',   label: 'Male'   },
              { value: 'female', label: 'Female' },
              { value: 'other',  label: 'Other'  },
            ]}
          />
        </FormField>

        <FormField label="Delivery Number" required hint="First or second delivery claiming this benefit">
          <SelectInput
            value={data.deliveryNumber}
            onChange={e => setData(d => ({ ...d, deliveryNumber: e.target.value }))}
            placeholder="— Select —"
            options={[
              { value: '1', label: '1st Delivery' },
              { value: '2', label: '2nd Delivery' },
            ]}
          />
        </FormField>

        <FormField label="Hospital / Delivery Location" required>
          <TextInput
            value={data.hospital}
            onChange={e => setData(d => ({ ...d, hospital: e.target.value }))}
            placeholder="Hospital or clinic name"
          />
        </FormField>

        <FormField label="Attending Medical Officer">
          <TextInput
            value={data.doctor}
            onChange={e => setData(d => ({ ...d, doctor: e.target.value }))}
            placeholder="Dr. Name"
          />
        </FormField>
      </div>

      {/* 6-month deadline warning */}
      {data.deliveryDate && (() => {
        const months = (new Date() - new Date(data.deliveryDate)) / (1000 * 60 * 60 * 24 * 30)
        const remaining = 6 - months
        if (remaining < 0) return (
          <div className="flex items-start gap-3 p-4 bg-red-50 rounded-xl border border-red-200">
            <AlertTriangle size={18} className="text-red-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-red-800">Application Window Expired</p>
              <p className="text-sm text-red-600 mt-0.5">
                The 6-month filing period from the delivery date has passed. You cannot apply for this benefit for this delivery.
              </p>
            </div>
          </div>
        )
        if (remaining < 1.5) return (
          <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-xl border border-amber-200">
            <AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-amber-800">Application Deadline Approaching</p>
              <p className="text-sm text-amber-600 mt-0.5">
                You have approximately <strong>{Math.ceil(remaining * 30)} days</strong> remaining to file this claim. Submit as soon as possible.
              </p>
            </div>
          </div>
        )
        return (
          <div className="flex items-start gap-3 p-4 bg-green-50 rounded-xl border border-green-200">
            <CheckCircle2 size={18} className="text-green-600 shrink-0 mt-0.5" />
            <p className="text-sm text-green-700">
              Your application is within the 6-month window. Benefit amount: <strong>₹7,500</strong>.
            </p>
          </div>
        )
      })()}
    </div>
  )
}

function MaternityDocsStep({ data, setData }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-slate-800 mb-1">Upload Documents</h3>
        <p className="text-sm text-slate-500">Upload clear, legible copies of all required documents.</p>
      </div>

      <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
        <p className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-2">Required Documents Checklist</p>
        <ul className="space-y-1.5">
          {[
            'Birth Certificate issued by Municipality / Panchayat',
            "Medical Officer's Certificate confirming the delivery",
            'Bank account passbook / cancelled cheque (for DBT)',
          ].map((doc, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-amber-700">
              <span className="w-4 h-4 rounded-full bg-amber-200 text-amber-800 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">{i+1}</span>
              {doc}
            </li>
          ))}
        </ul>
      </div>

      <FileUploadZone
        label="Birth Certificate"
        hint="Issued by Municipal Corporation / Gram Panchayat"
        required
        value={data.birthCert}
        onChange={val => setData(d => ({ ...d, birthCert: val }))}
      />

      <FileUploadZone
        label="Medical Officer's Certificate"
        hint="Confirming delivery, signed by attending medical officer"
        required
        value={data.medicalCert}
        onChange={val => setData(d => ({ ...d, medicalCert: val }))}
      />

      <FileUploadZone
        label="Bank Passbook / Cancelled Cheque"
        hint="For Direct Benefit Transfer (DBT)"
        required
        value={data.bankDoc}
        onChange={val => setData(d => ({ ...d, bankDoc: val }))}
      />
    </div>
  )
}

// ─── RETRENCHED WORKERS (SCH-XVI) ─────────────────────────────────────────
function RetrenchedDetailsStep({ data, setData }) {
  const yearsOfService = data.employmentFrom && data.retrenchmentDate
    ? ((new Date(data.retrenchmentDate) - new Date(data.employmentFrom)) / (1000 * 60 * 60 * 24 * 365)).toFixed(1)
    : null

  // Wage-based benefit estimation (mock rule logic)
  const estimateBenefit = () => {
    const age = data.dob ? Math.floor((new Date() - new Date(data.dob)) / (1000 * 60 * 60 * 24 * 365)) : null
    if (!age) return null
    if (age < 40) return { monthly: 3000, duration: 12 }
    if (age < 50) return { monthly: 4000, duration: 18 }
    return { monthly: 5000, duration: 30 }
  }
  const benefit = estimateBenefit()

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-slate-800 mb-1">Employment & Retrenchment Details</h3>
        <p className="text-sm text-slate-500">
          You must have completed a minimum of 4 years of continuous service prior to retrenchment.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Previous Establishment Name" required>
          <TextInput
            value={data.establishment}
            onChange={e => setData(d => ({ ...d, establishment: e.target.value }))}
            placeholder="Employer name"
            defaultValue={mockWorker.establishment}
          />
        </FormField>

        <FormField label="Date of Joining" required>
          <TextInput
            type="date"
            value={data.employmentFrom}
            onChange={e => setData(d => ({ ...d, employmentFrom: e.target.value }))}
          />
        </FormField>

        <FormField label="Date of Retrenchment / Closure" required>
          <TextInput
            type="date"
            value={data.retrenchmentDate}
            onChange={e => setData(d => ({ ...d, retrenchmentDate: e.target.value }))}
          />
        </FormField>

        <FormField label="Date of Birth" required hint="For age-based benefit calculation">
          <TextInput
            type="date"
            value={data.dob}
            onChange={e => setData(d => ({ ...d, dob: e.target.value }))}
          />
        </FormField>

        <FormField label="Reason for Retrenchment" required className="sm:col-span-2">
          <SelectInput
            value={data.reason}
            onChange={e => setData(d => ({ ...d, reason: e.target.value }))}
            placeholder="— Select reason —"
            options={[
              { value: 'closure',       label: 'Permanent Factory / Unit Closure' },
              { value: 'retrenchment',  label: 'Workforce Retrenchment by Management' },
              { value: 'insolvency',    label: 'Insolvency / Liquidation of Company' },
            ]}
          />
        </FormField>
      </div>

      {/* Service duration validation */}
      {yearsOfService !== null && (
        <div className={cn(
          'flex items-start gap-3 p-4 rounded-xl border',
          Number(yearsOfService) >= 4
            ? 'bg-green-50 border-green-200'
            : 'bg-red-50 border-red-200'
        )}>
          {Number(yearsOfService) >= 4
            ? <CheckCircle2 size={18} className="text-green-600 shrink-0 mt-0.5" />
            : <AlertTriangle size={18} className="text-red-500 shrink-0 mt-0.5" />
          }
          <div>
            <p className={cn('text-sm font-bold', Number(yearsOfService) >= 4 ? 'text-green-800' : 'text-red-800')}>
              {Number(yearsOfService) >= 4 ? 'Service Duration: Eligible' : 'Service Duration: Not Eligible'}
            </p>
            <p className={cn('text-sm mt-0.5', Number(yearsOfService) >= 4 ? 'text-green-700' : 'text-red-600')}>
              Calculated service: <strong>{yearsOfService} years</strong>.
              {Number(yearsOfService) < 4 && ' Minimum 4 years of continuous service required.'}
            </p>
          </div>
        </div>
      )}

      {/* Benefit estimate */}
      {benefit && data.dob && (
        <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl border border-blue-100">
          <Calculator size={18} className="text-blue-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-blue-800">Estimated Benefit (Based on Age)</p>
            <p className="text-sm text-blue-700 mt-1">
              Monthly benefit: <strong>{formatCurrency(benefit.monthly)}</strong> ·
              Duration: <strong>{benefit.duration} months</strong> ·
              Total: <strong>{formatCurrency(benefit.monthly * benefit.duration)}</strong>
            </p>
            <p className="text-xs text-blue-500 mt-1">
              {/* NOTE (DEMO): Benefit calculation uses simplified age-brackets for the mock.
                  The real Rule Engine will factor in last drawn wages as per the scheme rules. */}
              Final amount is subject to verification by the Claim Manager.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

function RetrenchedDocsStep({ data, setData }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-slate-800 mb-1">Upload Documents</h3>
        <p className="text-sm text-slate-500">Upload clear, legible copies of all required documents.</p>
      </div>

      <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
        <p className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-2">Required Documents Checklist</p>
        <ul className="space-y-1.5">
          {[
            'Official Notice of Retrenchment / Factory Closure Order',
            'Age Proof (Aadhaar / Birth Certificate / Passport)',
            'Self-Declaration of Non-Employment (Notarised)',
            'Bank account passbook / cancelled cheque (for DBT)',
          ].map((doc, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-amber-700">
              <span className="w-4 h-4 rounded-full bg-amber-200 text-amber-800 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">{i+1}</span>
              {doc}
            </li>
          ))}
        </ul>
      </div>

      <FileUploadZone
        label="Retrenchment / Closure Notice"
        hint="Official notice issued by employer or government authority"
        required
        value={data.retrenchmentNotice}
        onChange={val => setData(d => ({ ...d, retrenchmentNotice: val }))}
      />

      <FileUploadZone
        label="Age Proof"
        hint="Aadhaar card, birth certificate, or passport"
        required
        value={data.ageProof}
        onChange={val => setData(d => ({ ...d, ageProof: val }))}
      />

      <FileUploadZone
        label="Self-Declaration of Non-Employment"
        hint="Notarised declaration that you are not currently employed"
        required
        value={data.declaration}
        onChange={val => setData(d => ({ ...d, declaration: val }))}
      />

      <FileUploadZone
        label="Bank Passbook / Cancelled Cheque"
        hint="For Direct Benefit Transfer (DBT)"
        required
        value={data.bankDoc}
        onChange={val => setData(d => ({ ...d, bankDoc: val }))}
      />
    </div>
  )
}

// ─── REVIEW STEP (shared) ─────────────────────────────────────────────────
function ReviewStep({ scheme, formData }) {
  const fields = Object.entries(formData).filter(([k, v]) => v && typeof v === 'string' && !k.toLowerCase().includes('doc'))

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-slate-800 mb-1">Review & Submit</h3>
        <p className="text-sm text-slate-500">
          Please review all details carefully before submitting. You cannot edit after submission.
        </p>
      </div>

      {/* Scheme summary */}
      <div className="p-4 bg-gov-navy rounded-xl text-white">
        <p className="text-white/50 text-xs uppercase tracking-wider">Applying For</p>
        <p className="font-bold text-lg mt-1">{scheme.title}</p>
        <p className="text-white/70 text-sm mt-0.5">Module {scheme.moduleNo} · {scheme.category}</p>
        <div className="mt-3 pt-3 border-t border-white/10">
          <p className="text-white/50 text-xs">Expected Benefit</p>
          <p className="text-gov-saffron-light font-bold text-base mt-0.5">{scheme.benefitRange}</p>
        </div>
      </div>

      {/* Worker auto-filled info */}
      <div className="card">
        <p className="label-overline mb-3">Worker Details (Auto-Filled from Registration)</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4">
          <PreFilledInfo label="Worker ID"    value={mockWorker.id} />
          <PreFilledInfo label="Name"         value={mockWorker.name} />
          <PreFilledInfo label="Membership"   value={`${mockWorker.membershipMonths} months`} />
          <PreFilledInfo label="Establishment" value={mockWorker.establishment} />
          <PreFilledInfo label="District"      value={mockWorker.district} />
          <PreFilledInfo label="Status"        value={mockWorker.status} />
        </div>
      </div>

      {/* Form data summary */}
      {fields.length > 0 && (
        <div className="card">
          <p className="label-overline mb-3">Application Details Entered</p>
          <div className="grid grid-cols-2 gap-y-3">
            {fields.map(([key, val]) => (
              <PreFilledInfo key={key} label={key.replace(/([A-Z])/g, ' $1').trim()} value={val} />
            ))}
          </div>
        </div>
      )}

      {/* Docs uploaded */}
      <div className="card">
        <p className="label-overline mb-3">Documents Uploaded</p>
        <div className="space-y-2">
          {Object.entries(formData)
            .filter(([k, v]) => v && typeof v === 'object' && v.name)
            .map(([key, file]) => (
              <div key={key} className="flex items-center gap-3 p-2.5 bg-green-50 rounded-lg">
                <CheckCircle2 size={14} className="text-green-600 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-green-800 truncate">{file.name}</p>
                </div>
                <span className="text-[11px] text-green-600 shrink-0">{(file.size/1024).toFixed(1)} KB</span>
              </div>
            ))}
        </div>
      </div>

      {/* Declaration */}
      <div className="p-4 bg-gov-bg rounded-xl border border-gov-border">
        <div className="flex items-start gap-3">
          <input type="checkbox" id="declaration" className="mt-1 accent-gov-navy" />
          <label htmlFor="declaration" className="text-sm text-slate-600 leading-relaxed cursor-pointer">
            I hereby declare that all the information provided above is true and correct to the best of my knowledge.
            I understand that any false declaration will result in rejection of the claim and may lead to legal action.
          </label>
        </div>
      </div>
    </div>
  )
}

// ─── SUCCESS SCREEN ────────────────────────────────────────────────────────
function SuccessScreen({ scheme, appId, onGoToTracker }) {
  return (
    <div className="text-center py-8 space-y-6">
      <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center">
        <CheckCircle2 size={40} className="text-green-600" />
      </div>

      <div>
        <h3 className="text-xl font-bold text-slate-800">Application Submitted!</h3>
        <p className="text-slate-500 text-sm mt-2 max-w-sm mx-auto">
          Your application for <strong>{scheme.title}</strong> has been submitted successfully
          and is now with the Dealing Assistant for verification.
        </p>
      </div>

      <div className="inline-block bg-gov-bg border border-gov-border rounded-xl px-6 py-4">
        <p className="text-xs text-slate-400 uppercase tracking-wider">Application Reference</p>
        <p className="font-mono font-bold text-gov-navy text-lg mt-1">{appId}</p>
        <p className="text-xs text-slate-400 mt-1">Save this for future reference</p>
      </div>

      <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 max-w-sm mx-auto text-left">
        <p className="text-xs font-bold text-blue-800 mb-2">What happens next?</p>
        <ol className="space-y-1">
          {['DA will verify your documents (within 7 days)', 'Claim Manager reviews eligibility', 'District Secretary gives final approval', 'Amount is credited to your bank via DBT'].map((step, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-blue-700">
              <span className="w-4 h-4 rounded-full bg-blue-200 text-blue-800 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">{i+1}</span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <div className="flex items-center justify-center gap-3">
        <button onClick={onGoToTracker} className="btn-primary">
          Track this Application
        </button>
        <button onClick={() => window.location.href = '/worker/schemes'} className="btn-secondary">
          Apply for another Scheme
        </button>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN APPLICATION FORM PAGE
// ═══════════════════════════════════════════════════════════════════════════
export default function ApplicationForm() {
  const { schemeId } = useParams()
  const navigate = useNavigate()

  const scheme = schemeCatalogue.find(s => s.id === schemeId)

  const [currentStep, setCurrentStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({})

  if (!scheme) {
    return (
      <div className="max-w-xl mx-auto text-center py-16">
        <AlertCircle size={40} className="mx-auto text-red-400 mb-4" />
        <h2 className="text-xl font-bold text-slate-800">Scheme Not Found</h2>
        <p className="text-slate-500 mt-2 text-sm">The scheme you are looking for does not exist.</p>
        <button onClick={() => navigate('/worker/schemes')} className="btn-primary mt-6">
          Back to Schemes
        </button>
      </div>
    )
  }

  if (!scheme.eligible) {
    return (
      <div className="max-w-xl mx-auto text-center py-16">
        <AlertTriangle size={40} className="mx-auto text-amber-400 mb-4" />
        <h2 className="text-xl font-bold text-slate-800">Not Eligible</h2>
        <p className="text-slate-500 mt-2 text-sm">{scheme.ineligibilityReason}</p>
        <button onClick={() => navigate('/worker/schemes')} className="btn-primary mt-6">
          Back to Schemes
        </button>
      </div>
    )
  }

  // ── Scheme step configuration ───────────────────────────────────────────
  const schemeSteps = {
    'SCH-VI':   ['Your Details', 'Documents', 'Review & Submit'],
    'SCH-VII':  ['Delivery Details', 'Documents', 'Review & Submit'],
    'SCH-XVI':  ['Employment Details', 'Documents', 'Review & Submit'],
  }

  const steps = schemeSteps[schemeId] || ['Details', 'Documents', 'Review & Submit']

  const renderStep = () => {
    if (schemeId === 'SCH-VI') {
      if (currentStep === 0) return <SpectaclesDetailsStep data={formData} setData={setFormData} />
      if (currentStep === 1) return <SpectaclesDocsStep    data={formData} setData={setFormData} />
    }
    if (schemeId === 'SCH-VII') {
      if (currentStep === 0) return <MaternityDetailsStep data={formData} setData={setFormData} />
      if (currentStep === 1) return <MaternityDocsStep    data={formData} setData={setFormData} />
    }
    if (schemeId === 'SCH-XVI') {
      if (currentStep === 0) return <RetrenchedDetailsStep data={formData} setData={setFormData} />
      if (currentStep === 1) return <RetrenchedDocsStep    data={formData} setData={setFormData} />
    }
    // Review step (same for all schemes)
    if (currentStep === steps.length - 1) {
      return <ReviewStep scheme={scheme} formData={formData} />
    }
    return (
      <div className="py-12 text-center text-slate-400">
        {/* NOTE (DEMO): This scheme's form is not built in this demo scope.
            The 3 built forms (Spectacles, Maternity, Retrenched Workers) demonstrate
            the full wizard pattern. Remaining 13 schemes follow the same structure. */}
        <Info size={32} className="mx-auto mb-3" />
        <p className="font-semibold">Form coming soon</p>
        <p className="text-sm mt-1">This scheme's form follows the same pattern.</p>
      </div>
    )
  }

  const mockAppId = `APP-2025-${Math.floor(Math.random() * 9000 + 1000)}`

  return (
    <div className="max-w-2xl mx-auto">
      {/* Back link */}
      <button
        onClick={() => navigate('/worker/schemes')}
        className="flex items-center gap-1.5 text-slate-400 hover:text-gov-navy text-sm mb-6 transition-colors"
      >
        <ChevronLeft size={16} /> Back to Schemes
      </button>

      {/* Page header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2 py-0.5 bg-gov-navy/10 text-gov-navy text-xs font-semibold rounded-md">
            Module {scheme.moduleNo}
          </span>
          <span className="text-slate-400 text-xs">{scheme.category}</span>
        </div>
        <h2 className="text-xl font-bold text-slate-800">{scheme.title}</h2>
        <p className="text-sm text-slate-500 mt-0.5">Benefit: <strong>{scheme.benefitRange}</strong></p>
      </div>

      {/* Main form card */}
      <div className="card">
        {submitted ? (
          <SuccessScreen
            scheme={scheme}
            appId={mockAppId}
            onGoToTracker={() => navigate('/worker/applications')}
          />
        ) : (
          <>
            <WizardSteps steps={steps} currentStep={currentStep} />

            <div className="min-h-[300px]">
              {renderStep()}
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gov-border">
              <button
                onClick={() => currentStep > 0 ? setCurrentStep(s => s - 1) : navigate('/worker/schemes')}
                className="btn-secondary flex items-center gap-2"
              >
                <ChevronLeft size={16} />
                {currentStep === 0 ? 'Cancel' : 'Previous'}
              </button>

              {currentStep < steps.length - 1 ? (
                <button
                  onClick={() => setCurrentStep(s => s + 1)}
                  className="btn-primary flex items-center gap-2"
                >
                  Continue <ChevronRight size={16} />
                </button>
              ) : (
                <button
                  onClick={() => setSubmitted(true)}
                  className="btn-primary flex items-center gap-2 bg-green-600 hover:bg-green-700"
                >
                  <CheckCircle2 size={16} />
                  Submit Application
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
