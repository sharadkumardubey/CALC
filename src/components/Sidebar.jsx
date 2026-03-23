import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { path: '/', icon: '📊', label: 'Dashboard' },
  { path: '/analytics', icon: '📈', label: 'Analytics' },
  { path: '/projects', icon: '📁', label: 'Projects' },
  { path: '/team', icon: '👥', label: 'Team' },
  { path: '/settings', icon: '⚙️', label: 'Settings' },
  { path: '/messages', icon: '💬', label: 'Messages' },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <motion.aside
      className={`bg-[#0f0f12] border-r border-[#1f1f24] flex flex-col flex-shrink-0 min-h-screen transition-[width] duration-300 ${
        collapsed ? 'w-[72px]' : 'w-[260px]'
      }`}
      initial={false}
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <div className="p-5 flex items-center justify-between border-b border-[#1f1f24] min-h-[64px]">
        <div className="flex items-center gap-3 overflow-hidden">
          <span className="text-xl text-indigo-400 flex-shrink-0">◇</span>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="font-bold text-lg tracking-tight text-zinc-50 whitespace-nowrap"
              >
                CALC
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <motion.button
          className="w-8 h-8 rounded-lg border border-[#1f1f24] bg-transparent text-zinc-500 flex items-center justify-center text-sm hover:bg-white/5 hover:text-zinc-200 transition-colors"
          onClick={() => setCollapsed(!collapsed)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? '→' : '←'}
        </motion.button>
      </div>

      <nav className="flex-1 p-4 py-4 flex flex-col gap-0.5">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 text-[15px] transition-all duration-200 ${
                isActive
                  ? 'bg-indigo-500/20 text-indigo-300' + (collapsed ? '' : ' border-l-2 border-l-indigo-500')
                  : 'hover:bg-white/5 hover:text-zinc-200'
              } ${collapsed ? 'justify-center px-3' : ''}`
            }
          >
            <span className="text-lg flex-shrink-0">{item.icon}</span>
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="whitespace-nowrap overflow-hidden"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-[#1f1f24]">
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3 p-3 rounded-xl bg-white/5"
            >
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-semibold text-white">
                JD
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-zinc-100">John Doe</p>
                <p className="text-xs text-zinc-500">Admin</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  )
}
