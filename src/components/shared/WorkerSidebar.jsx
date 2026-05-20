import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard, LayoutGrid, FileText, Bell,
  User, LogOut, HardHat, ChevronRight, FolderOpen
} from 'lucide-react'
import { mockWorker, mockNotifications } from '@/data/mockData'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard',        to: '/worker/dashboard' },
  { icon: LayoutGrid,      label: 'Welfare Schemes',  to: '/worker/schemes' },
  { icon: FileText,        label: 'My Applications',  to: '/worker/applications' },
  { icon: FolderOpen,      label: 'Documents Vault',  to: '/worker/documents',
    badge: null,
    // NOTE (DEMO): Documents Vault page is scaffolded but not fully built.
    // Include in full build.
    disabled: true,
  },
  { icon: Bell,            label: 'Notifications',    to: '/worker/notifications',
    badge: mockNotifications.filter(n => !n.read).length,
  },
  { icon: User,            label: 'My Profile',       to: '/worker/profile',
    // NOTE (DEMO): Profile page is not built in this demo scope.
    disabled: true,
  },
]

export default function WorkerSidebar({ collapsed = false }) {
  const navigate = useNavigate()
  const unread = mockNotifications.filter(n => !n.read).length

  return (
    <aside
      className={cn(
        'flex flex-col h-full bg-gov-navy shadow-sidebar transition-all duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Worker identity card */}
      <div className={cn(
        'px-4 py-5 border-b border-white/10',
        collapsed && 'px-2'
      )}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gov-saffron/20 border-2 border-gov-saffron/40 flex items-center justify-center shrink-0">
            <HardHat size={18} className="text-gov-saffron-light" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-white font-semibold text-sm truncate leading-tight">
                {mockWorker.name}
              </p>
              <p className="text-white/50 text-[11px] mt-0.5 font-mono">
                {mockWorker.id}
              </p>
              <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 text-[10px] font-semibold">
                ● Active Member
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto">
        {navItems.map(({ icon: Icon, label, to, badge, disabled }) => (
          <NavLink
            key={to}
            to={disabled ? '#' : to}
            onClick={e => disabled && e.preventDefault()}
            className={({ isActive }) =>
              cn(
                'nav-item group relative',
                isActive && !disabled && 'nav-item-active',
                disabled && 'opacity-40 cursor-not-allowed',
                collapsed && 'justify-center px-2'
              )
            }
          >
            <Icon size={18} className="shrink-0" />
            {!collapsed && (
              <>
                <span className="flex-1">{label}</span>
                {badge > 0 && (
                  <span className="bg-gov-saffron text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                    {badge}
                  </span>
                )}
              </>
            )}
            {/* Tooltip for collapsed mode */}
            {collapsed && (
              <span className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-xs rounded
                               opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">
                {label}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-2 border-t border-white/10">
        <button
          onClick={() => navigate('/')}
          className="nav-item w-full text-red-400 hover:text-red-300 hover:bg-red-500/10"
        >
          <LogOut size={18} className="shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  )
}
