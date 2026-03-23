import { useState } from 'react'
import './Sidebar.css'

const navItems = [
  { icon: '📊', label: 'Dashboard' },
  { icon: '📈', label: 'Analytics' },
  { icon: '📁', label: 'Projects' },
  { icon: '👥', label: 'Team' },
  { icon: '⚙️', label: 'Settings' },
  { icon: '💬', label: 'Messages' },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [active, setActive] = useState(0)

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="logo">
          <span className="logo-icon">◇</span>
          {!collapsed && <span className="logo-text">CALC</span>}
        </div>
        <button
          className="toggle-btn"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item, i) => (
          <button
            key={item.label}
            className={`nav-item ${active === i ? 'active' : ''}`}
            onClick={() => setActive(i)}
          >
            <span className="nav-icon">{item.icon}</span>
            {!collapsed && <span className="nav-label">{item.label}</span>}
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        {!collapsed && (
          <div className="user-card">
            <div className="avatar">JD</div>
            <div className="user-info">
              <span className="user-name">John Doe</span>
              <span className="user-role">Admin</span>
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}
