import './Dashboard.css'

const stats = [
  { label: 'Total Revenue', value: '$45,231', change: '+12.5%', trend: 'up' },
  { label: 'Active Users', value: '2,350', change: '+8.2%', trend: 'up' },
  { label: 'Conversions', value: '1,234', change: '-2.4%', trend: 'down' },
  { label: 'Avg. Session', value: '4m 32s', change: '+5.1%', trend: 'up' },
]

const recentActivity = [
  { user: 'Sarah Chen', action: 'Created new project', time: '2 min ago' },
  { user: 'Mike Johnson', action: 'Completed task #42', time: '15 min ago' },
  { user: 'Emily Davis', action: 'Added comment on design', time: '1 hour ago' },
  { user: 'Alex Kim', action: 'Updated analytics dashboard', time: '2 hours ago' },
  { user: 'Jordan Lee', action: 'Deployed v2.1.0', time: '3 hours ago' },
]

export default function Dashboard() {
  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p className="subtitle">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary">Filter</button>
          <button className="btn btn-primary">Export</button>
        </div>
      </header>

      <section className="stats-grid">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <p className="stat-label">{stat.label}</p>
            <div className="stat-value-row">
              <span className="stat-value">{stat.value}</span>
              <span className={`stat-change ${stat.trend}`}>{stat.change}</span>
            </div>
          </div>
        ))}
      </section>

      <div className="dashboard-content">
        <section className="chart-section">
          <h2>Overview</h2>
          <div className="chart-placeholder">
            <div className="chart-bars">
              {[65, 45, 75, 55, 80, 60, 90, 70, 85, 95, 78, 88].map((h, i) => (
                <div
                  key={i}
                  className="chart-bar"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="chart-labels">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </div>
        </section>

        <aside className="activity-section">
          <h2>Recent Activity</h2>
          <ul className="activity-list">
            {recentActivity.map((item, i) => (
              <li key={i} className="activity-item">
                <div className="activity-dot" />
                <div className="activity-content">
                  <p>
                    <strong>{item.user}</strong> {item.action}
                  </p>
                  <span className="activity-time">{item.time}</span>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </main>
  )
}
