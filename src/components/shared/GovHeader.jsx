// Top government header bar — mimics the standard NIC/India.gov.in header pattern
// that users of government portals expect to see.
import React from 'react'

export default function GovHeader() {
  return (
    <div className="w-full bg-gov-navy-dark border-b border-white/10">
      {/* Tricolour stripe */}
      <div className="flex h-1.5">
        <div className="flex-1 bg-[#FF9933]" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-[#138808]" />
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Left: Emblem + Title */}
        <div className="flex items-center gap-4">
          {/* Goa emblem placeholder — in production replace with actual SVG emblem */}
          <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
            <span className="text-white text-[10px] font-bold text-center leading-tight">GOA</span>
          </div>
          <div>
            <p className="text-white/60 text-[10px] uppercase tracking-widest font-medium">
              Government of Goa
            </p>
            <h1 className="text-white text-base sm:text-lg font-bold leading-tight">
              Goa Labour Welfare Board
            </h1>
            <p className="text-white/50 text-[10px] mt-0.5">
              गोवा कामगार कल्याण मंडळ &nbsp;|&nbsp; Conselho de Bem-estar Laboral de Goa
            </p>
          </div>
        </div>

        {/* Right: Skip nav links (accessibility — required for gov portals) */}
        <div className="hidden sm:flex items-center gap-4 text-white/50 text-xs">
          <a href="#main-content" className="hover:text-white transition-colors">Skip to Content</a>
          <span>|</span>
          <span>Screen Reader Access</span>
          <span>|</span>
          <span className="text-white/30">v2.0.0</span>
        </div>
      </div>
    </div>
  )
}
