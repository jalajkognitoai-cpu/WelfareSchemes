import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

// Auth
import Login from '@/pages/auth/Login'

// Worker layout + pages
import WorkerLayout          from '@/components/shared/WorkerLayout'
import WorkerDashboard       from '@/pages/worker/Dashboard'
import SchemeCatalogue       from '@/pages/worker/SchemeCatalogue'
import ApplicationForm       from '@/pages/worker/ApplicationForm'
import ApplicationTracker    from '@/pages/worker/ApplicationTracker'
import DeficiencyResponse    from '@/pages/worker/DeficiencyResponse'
import Notifications         from '@/pages/worker/Notifications'

// Staff dashboards (DA, CM, DS, Accounts, Admin)
import StaffDashboard        from '@/pages/staff/StaffDashboard'

export default function App() {
  return (
    <Routes>
      {/* ── Auth ── */}
      <Route path="/"        element={<Login />} />
      <Route path="/login"   element={<Login />} />

      {/* ── Worker Portal ── */}
      <Route path="/worker" element={<WorkerLayout />}>
        <Route index             element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard"  element={<WorkerDashboard />} />
        <Route path="schemes"    element={<SchemeCatalogue />} />
        <Route path="apply/:schemeId" element={<ApplicationForm />} />
        <Route path="applications"          element={<ApplicationTracker />} />
        <Route path="applications/:appId"   element={<ApplicationTracker />} />
        <Route path="deficiency/:appId"     element={<DeficiencyResponse />} />
        <Route path="notifications"         element={<Notifications />} />
      </Route>

      {/* ── Staff Portals (minimal dashboard shells) ── */}
      <Route path="/da/dashboard"       element={<StaffDashboard />} />
      <Route path="/cm/dashboard"       element={<StaffDashboard />} />
      <Route path="/ds/dashboard"       element={<StaffDashboard />} />
      <Route path="/accounts/dashboard" element={<StaffDashboard />} />
      <Route path="/admin/dashboard"    element={<StaffDashboard />} />

      {/* ── Catch-all ── */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
