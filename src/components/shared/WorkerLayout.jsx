import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import GovHeader from './GovHeader'
import WorkerSidebar from './WorkerSidebar'
import { Bell, Menu, X } from 'lucide-react'
import { mockNotifications } from '@/data/mockData'
import { useNavigate } from 'react-router-dom'

export default function WorkerLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const navigate = useNavigate()
  const unread = mockNotifications.filter(n => !n.read).length

  return (
    <div className="flex flex-col min-h-screen bg-gov-bg">
      <GovHeader />

      {/* App shell below header */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar — hidden on mobile, shown from md+ */}
        <div className="hidden md:flex">
          <WorkerSidebar collapsed={!sidebarOpen} />
        </div>

        {/* Main content area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Topbar */}
          <header className="bg-white border-b border-gov-border px-6 py-3 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(v => !v)}
                className="text-slate-500 hover:text-gov-navy transition-colors p-1.5 rounded-lg hover:bg-slate-100"
              >
                {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
              {/* Breadcrumb slot — filled by each page via page title */}
            </div>

            <div className="flex items-center gap-3">
              {/* Notification bell */}
              <button
                onClick={() => navigate('/worker/notifications')}
                className="relative p-2 text-slate-500 hover:text-gov-navy rounded-lg hover:bg-slate-100 transition-colors"
              >
                <Bell size={18} />
                {unread > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-gov-saffron rounded-full" />
                )}
              </button>

              {/* Help link */}
              <button className="text-xs text-slate-400 hover:text-gov-navy transition-colors font-medium">
                Help
              </button>
            </div>
          </header>

          {/* Page content */}
          <main id="main-content" className="flex-1 overflow-y-auto p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
