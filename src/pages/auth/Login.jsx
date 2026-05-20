import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import GovHeader from '@/components/shared/GovHeader'
import { roles } from '@/data/mockData'
import { cn } from '@/lib/utils'
import {
  HardHat, ClipboardCheck, FileSearch, Stamp,
  Landmark, Settings2, ChevronRight, Phone, KeyRound,
  AlertCircle, ArrowLeft, CheckCircle2, Info
} from 'lucide-react'

// Icon lookup — NOTE (DEMO): In production this would use a proper icon registry.
const iconMap = {
  HardHat, ClipboardCheck, FileSearch, Stamp, Landmark, Settings2,
}

// ─── OTP STEP ───────────────────────────────────────────────────────────────
function OtpStep({ role, onBack, onSuccess }) {
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [otpSent, setOtpSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSendOtp = (e) => {
    e.preventDefault()
    if (phone.length < 10) { setError('Enter a valid 10-digit mobile number.'); return }
    setError(null)
    setLoading(true)
    // NOTE (DEMO): Simulating OTP send delay. Replace with real API call.
    setTimeout(() => { setLoading(false); setOtpSent(true) }, 1200)
  }

  const handleOtpChange = (val, idx) => {
    if (!/^\d*$/.test(val)) return
    const next = [...otp]
    next[idx] = val.slice(-1)
    setOtp(next)
    if (val && idx < 5) {
      document.getElementById(`otp-${idx + 1}`)?.focus()
    }
  }

  const handleVerify = (e) => {
    e.preventDefault()
    setLoading(true)
    // NOTE (DEMO): Accept any 6-digit OTP for demo purposes.
    // In production, validate against the OTP service.
    setTimeout(() => {
      setLoading(false)
      onSuccess(role)
    }, 1000)
  }

  const Icon = iconMap[role.icon] || HardHat

  return (
    <div className="w-full max-w-md mx-auto">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-slate-400 hover:text-gov-navy text-sm mb-6 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to role selection
      </button>

      {/* Role indicator */}
      <div className={cn('flex items-center gap-3 p-4 rounded-xl mb-6 border', role.color.replace('bg-', 'bg-') + '/10 border-' + role.color.replace('bg-', '') + '/20')}>
        <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center text-white shrink-0', role.color)}>
          <Icon size={20} />
        </div>
        <div>
          <p className="font-semibold text-slate-800 text-sm">{role.label}</p>
          <p className="text-slate-500 text-xs">{role.description}</p>
        </div>
      </div>

      {!otpSent ? (
        <form onSubmit={handleSendOtp} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Registered Mobile Number
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium">+91</span>
              <input
                type="tel"
                maxLength={10}
                value={phone}
                onChange={e => { setPhone(e.target.value.replace(/\D/g, '')); setError(null) }}
                placeholder="98XXXXXXXX"
                className={cn(
                  'w-full pl-12 pr-4 py-3 border rounded-xl text-sm font-medium tracking-wider',
                  'bg-white focus:outline-none focus:ring-2 focus:ring-gov-navy focus:border-transparent',
                  error ? 'border-red-400' : 'border-gov-border'
                )}
              />
              <Phone size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300" />
            </div>
            {error && (
              <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle size={12} /> {error}
              </p>
            )}
          </div>

          {/* Worker ID field for non-worker roles */}
          {role.id !== 'worker' && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Employee ID
              </label>
              <input
                type="text"
                placeholder={role.mockCredentials.id}
                defaultValue={role.mockCredentials.id}
                className="w-full px-4 py-3 border border-gov-border rounded-xl text-sm font-mono bg-slate-50"
                readOnly
              />
            </div>
          )}

          {/* Demo hint */}
          <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg border border-blue-100">
            <Info size={14} className="text-blue-500 mt-0.5 shrink-0" />
            <p className="text-xs text-blue-700">
              <span className="font-semibold">Demo mode:</span> Enter any 10-digit number.
              Use any 6-digit OTP on the next screen.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={cn('btn-primary w-full flex items-center justify-center gap-2 mt-2', loading && 'opacity-70 cursor-wait')}
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Sending OTP…
              </>
            ) : (
              <>Send OTP via SMS & WhatsApp</>
            )}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerify} className="space-y-5">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-3 bg-green-50 rounded-full flex items-center justify-center">
              <CheckCircle2 size={24} className="text-green-600" />
            </div>
            <p className="font-semibold text-slate-800 text-sm">OTP sent to +91 {phone}</p>
            <p className="text-slate-500 text-xs mt-1">Enter the 6-digit code below</p>
          </div>

          <div className="flex gap-2 justify-center">
            {otp.map((digit, idx) => (
              <input
                key={idx}
                id={`otp-${idx}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={e => handleOtpChange(e.target.value, idx)}
                onKeyDown={e => {
                  if (e.key === 'Backspace' && !digit && idx > 0) {
                    document.getElementById(`otp-${idx - 1}`)?.focus()
                  }
                }}
                className="w-11 h-13 text-center text-xl font-bold border-2 rounded-xl
                           border-gov-border focus:border-gov-navy focus:outline-none
                           bg-white transition-colors py-3"
              />
            ))}
          </div>

          <p className="text-center text-xs text-slate-400">
            Didn't receive?{' '}
            <button type="button" className="text-gov-navy font-semibold hover:underline">
              Resend OTP
            </button>
          </p>

          <button
            type="submit"
            disabled={loading || otp.some(d => !d)}
            className={cn(
              'btn-primary w-full flex items-center justify-center gap-2',
              (loading || otp.some(d => !d)) && 'opacity-60 cursor-not-allowed'
            )}
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Verifying…
              </>
            ) : (
              <>
                <KeyRound size={16} />
                Verify & Login
              </>
            )}
          </button>
        </form>
      )}
    </div>
  )
}

// ─── MAIN LOGIN PAGE ─────────────────────────────────────────────────────────
export default function Login() {
  const [selectedRole, setSelectedRole] = useState(null)
  const navigate = useNavigate()

  const handleLoginSuccess = (role) => {
    navigate(role.route)
  }

  return (
    <div className="flex flex-col min-h-screen bg-gov-bg">
      <GovHeader />

      <div className="flex-1 flex">
        {/* Left panel — branding / info */}
        <div className="hidden lg:flex lg:w-2/5 bg-gov-navy flex-col justify-between p-12 relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-10 left-10 w-64 h-64 rounded-full border-2 border-white" />
            <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full border border-white" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-white" />
          </div>

          <div className="relative">
            <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-white/80 text-xs font-medium">Portal is Live & Operational</span>
            </div>

            <h2 className="text-3xl font-bold text-white leading-tight mb-4">
              Worker Welfare<br />
              Made <span className="text-gov-saffron-light">Simple</span>
            </h2>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Apply for welfare schemes, track your claims, and receive benefits — all in one place.
              Designed for every registered industrial worker in Goa.
            </p>
          </div>

          {/* Stats row */}
          <div className="relative grid grid-cols-3 gap-4">
            {[
              { value: '16+', label: 'Welfare Schemes' },
              { value: '50K+', label: 'Workers Registered' },
              { value: '₹2Cr+', label: 'Disbursed This Year' },
            ].map(stat => (
              <div key={stat.label} className="bg-white/5 rounded-xl p-4 border border-white/10">
                <p className="text-gov-saffron-light text-xl font-bold">{stat.value}</p>
                <p className="text-white/50 text-xs mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="relative text-white/30 text-xs">
            © 2024 Goa Labour Welfare Board. All rights reserved.
          </div>
        </div>

        {/* Right panel — login form */}
        <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-xl">
            {!selectedRole ? (
              <>
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-slate-800">Welcome Back</h2>
                  <p className="text-slate-500 mt-1 text-sm">
                    Select your role to access the portal
                  </p>
                </div>

                {/* Role cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {roles.map(role => {
                    const Icon = iconMap[role.icon] || HardHat
                    return (
                      <button
                        key={role.id}
                        onClick={() => setSelectedRole(role)}
                        className={cn(
                          'group text-left p-4 rounded-xl border-2 border-transparent',
                          'bg-white hover:border-gov-navy/20 hover:shadow-card-hover',
                          'shadow-card transition-all duration-150',
                          'focus-visible:border-gov-navy focus-visible:ring-0'
                        )}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center text-white', role.color)}>
                            <Icon size={20} />
                          </div>
                          <ChevronRight size={16} className="text-slate-300 group-hover:text-gov-navy group-hover:translate-x-0.5 transition-all mt-1" />
                        </div>
                        <p className="font-semibold text-slate-800 text-sm">{role.label}</p>
                        <p className="text-slate-400 text-xs mt-0.5 leading-snug">{role.description}</p>
                      </button>
                    )
                  })}
                </div>

                <p className="text-center text-xs text-slate-400 mt-6">
                  New worker?{' '}
                  <span className="text-gov-navy font-semibold cursor-pointer hover:underline">
                    Register here
                  </span>
                  {' '}· Need help?{' '}
                  <span className="text-gov-navy font-semibold cursor-pointer hover:underline">
                    1800-XXX-XXXX
                  </span>
                </p>
              </>
            ) : (
              <OtpStep
                role={selectedRole}
                onBack={() => setSelectedRole(null)}
                onSuccess={handleLoginSuccess}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
