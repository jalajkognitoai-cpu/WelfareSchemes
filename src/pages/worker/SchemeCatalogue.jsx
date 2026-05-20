import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { schemeCatalogue, mockWorker } from '@/data/mockData'
import { cn } from '@/lib/utils'
import {
  Search, Filter, ChevronRight, Info, Lock,
  Clock, CheckCircle2, BookOpen, GraduationCap,
  Glasses, Baby, Trophy, Bus, Heart, Award,
  Shield, Stethoscope, UserCheck, AlertCircle,
  Users, Shirt, HelpCircle
} from 'lucide-react'

// Icon lookup map
const iconMap = {
  BookOpen, GraduationCap, Glasses, Baby, Trophy,
  Bus, Heart, Award, Shield, Stethoscope, UserCheck,
  AlertCircle, Users, Shirt, HelpCircle,
}

const categories = ['All', 'Education', 'Healthcare', 'Child Care', 'Emergency Relief', 'Social Security', 'Recreation', 'Women Welfare', 'Family Planning']

// ─── SCHEME CARD ─────────────────────────────────────────────────────────────
function SchemeCard({ scheme, onApply }) {
  const Icon = iconMap[scheme.icon] || HelpCircle

  const cardClass = cn(
    'card group relative transition-all duration-150',
    scheme.eligible
      ? 'hover:shadow-card-hover hover:border-gov-navy/20 cursor-pointer'
      : 'opacity-60 cursor-default'
  )

  return (
    <div className={cardClass} onClick={scheme.eligible ? () => onApply(scheme.id) : undefined}>
      {/* Category label */}
      <div className="flex items-start justify-between mb-4">
        <span className="inline-block px-2.5 py-1 bg-gov-bg rounded-md text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Module {scheme.moduleNo}
        </span>
        <div className={cn(
          'w-10 h-10 rounded-xl flex items-center justify-center shrink-0',
          scheme.eligible ? 'bg-gov-navy/10' : 'bg-slate-100'
        )}>
          <Icon size={18} className={scheme.eligible ? 'text-gov-navy' : 'text-slate-400'} />
        </div>
      </div>

      {/* Title */}
      <h3 className="font-bold text-slate-800 text-base leading-snug mb-2 group-hover:text-gov-navy transition-colors">
        {scheme.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-slate-500 leading-relaxed mb-4 line-clamp-2">
        {scheme.description}
      </p>

      {/* Benefit range */}
      <div className="flex items-center gap-2 p-3 bg-gov-bg rounded-lg mb-4">
        <CheckCircle2 size={14} className="text-gov-teal shrink-0" />
        <span className="text-sm font-semibold text-slate-700">{scheme.benefitRange}</span>
      </div>

      {/* Cooling period warning */}
      {scheme.coolingPeriod && scheme.eligible && (
        <div className="flex items-start gap-2 p-2.5 bg-amber-50 rounded-lg border border-amber-100 mb-4">
          <Clock size={13} className="text-amber-600 mt-0.5 shrink-0" />
          <p className="text-xs text-amber-700">{scheme.coolingPeriod.message}</p>
        </div>
      )}

      {/* Ineligibility reason */}
      {!scheme.eligible && scheme.ineligibilityReason && (
        <div className="flex items-start gap-2 p-2.5 bg-red-50 rounded-lg border border-red-100 mb-4">
          <Lock size={13} className="text-red-500 mt-0.5 shrink-0" />
          <p className="text-xs text-red-600">{scheme.ineligibilityReason}</p>
        </div>
      )}

      {/* CTA */}
      {scheme.eligible ? (
        <button
          onClick={e => { e.stopPropagation(); onApply(scheme.id) }}
          className="btn-primary w-full flex items-center justify-center gap-2 text-sm"
        >
          Apply Now <ChevronRight size={15} />
        </button>
      ) : (
        <button disabled className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-slate-100 text-slate-400 text-sm font-semibold cursor-not-allowed">
          <Lock size={14} /> Not Eligible
        </button>
      )}
    </div>
  )
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function SchemeCatalogue() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [showIneligible, setShowIneligible] = useState(false)

  const filtered = useMemo(() => {
    return schemeCatalogue.filter(s => {
      const matchSearch = s.title.toLowerCase().includes(search.toLowerCase()) ||
                          s.description.toLowerCase().includes(search.toLowerCase()) ||
                          s.category.toLowerCase().includes(search.toLowerCase())
      const matchCategory = activeCategory === 'All' || s.category === activeCategory
      const matchEligible = showIneligible ? true : s.eligible
      return matchSearch && matchCategory && matchEligible
    })
  }, [search, activeCategory, showIneligible])

  const eligibleCount    = schemeCatalogue.filter(s => s.eligible).length
  const ineligibleCount  = schemeCatalogue.filter(s => !s.eligible).length

  const handleApply = (schemeId) => {
    navigate(`/worker/apply/${schemeId}`)
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">

      {/* Page header */}
      <div>
        <p className="label-overline">Worker Portal</p>
        <h2 className="text-2xl font-bold text-slate-800 mt-1">Welfare Schemes</h2>
        <p className="text-slate-500 text-sm mt-1">
          Browse and apply for schemes you are eligible for based on your membership and profile.
        </p>
      </div>

      {/* Eligibility summary bar */}
      <div className="flex flex-wrap items-center gap-4 p-4 bg-white rounded-xl border border-gov-border shadow-card">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle2 size={16} className="text-green-600" />
          </div>
          <div>
            <p className="text-xl font-bold text-slate-800">{eligibleCount}</p>
            <p className="text-xs text-slate-500">Schemes you qualify for</p>
          </div>
        </div>

        <div className="w-px h-10 bg-gov-border hidden sm:block" />

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
            <Lock size={16} className="text-slate-400" />
          </div>
          <div>
            <p className="text-xl font-bold text-slate-800">{ineligibleCount}</p>
            <p className="text-xs text-slate-500">Not currently eligible</p>
          </div>
        </div>

        <div className="w-px h-10 bg-gov-border hidden sm:block" />

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Info size={14} className="text-blue-400" />
          <span>
            Eligibility is based on your membership of{' '}
            <strong className="text-gov-navy">{mockWorker.membershipMonths} months</strong>,
            marital status, and registered dependents.
          </span>
        </div>
      </div>

      {/* Search + Filter row */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search input */}
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search schemes by name or keyword…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gov-border rounded-xl text-sm
                       bg-white focus:outline-none focus:ring-2 focus:ring-gov-navy"
          />
        </div>

        {/* Show ineligible toggle */}
        <button
          onClick={() => setShowIneligible(v => !v)}
          className={cn(
            'flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all',
            showIneligible
              ? 'bg-gov-navy text-white border-gov-navy'
              : 'bg-white text-slate-600 border-gov-border hover:border-gov-navy/30'
          )}
        >
          <Filter size={15} />
          {showIneligible ? 'Showing all schemes' : 'Show ineligible too'}
        </button>
      </div>

      {/* Category filter pills */}
      <div className="flex gap-2 flex-wrap">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              'px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all',
              activeCategory === cat
                ? 'bg-gov-navy text-white border-gov-navy'
                : 'bg-white text-slate-600 border-gov-border hover:border-gov-navy/40'
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results count */}
      <p className="text-sm text-slate-400">
        Showing <strong className="text-slate-600">{filtered.length}</strong> scheme{filtered.length !== 1 ? 's' : ''}
        {search && <> matching "<strong className="text-gov-navy">{search}</strong>"</>}
      </p>

      {/* Scheme grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center">
          <Search size={40} className="mx-auto text-slate-200 mb-4" />
          <p className="text-slate-500 font-semibold">No schemes found</p>
          <p className="text-slate-400 text-sm mt-1">Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map(scheme => (
            <SchemeCard key={scheme.id} scheme={scheme} onApply={handleApply} />
          ))}
        </div>
      )}
    </div>
  )
}
