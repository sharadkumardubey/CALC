import { motion } from 'framer-motion'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
  Area,
  AreaChart,
} from 'recharts'

const stats = [
  { label: 'Total Revenue', value: '$45,231', change: '+12.5%', trend: 'up' },
  { label: 'Active Users', value: '2,350', change: '+8.2%', trend: 'up' },
  { label: 'Conversions', value: '1,234', change: '-2.4%', trend: 'down' },
  { label: 'Avg. Session', value: '4m 32s', change: '+5.1%', trend: 'up' },
]

const monthlyData = [
  { month: 'Jan', revenue: 4000, users: 2400 },
  { month: 'Feb', revenue: 3000, users: 1398 },
  { month: 'Mar', revenue: 5000, users: 3800 },
  { month: 'Apr', revenue: 2780, users: 2908 },
  { month: 'May', revenue: 6890, users: 4800 },
  { month: 'Jun', revenue: 8390, users: 5300 },
]

const recentActivity = [
  { user: 'Sarah Chen', action: 'Created new project', time: '2 min ago' },
  { user: 'Mike Johnson', action: 'Completed task #42', time: '15 min ago' },
  { user: 'Emily Davis', action: 'Added comment on design', time: '1 hour ago' },
  { user: 'Alex Kim', action: 'Updated analytics dashboard', time: '2 hours ago' },
  { user: 'Jordan Lee', action: 'Deployed v2.1.0', time: '3 hours ago' },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export default function DashboardPage() {
  return (
    <motion.main
      className="flex-1 min-w-0 p-8 bg-zinc-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <header className="flex flex-wrap justify-between items-start gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 tracking-tight">
            Dashboard
          </h1>
          <p className="text-zinc-500 text-[15px] mt-1">
            Welcome back! Here's what's happening today.
          </p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-lg text-sm font-medium bg-white text-zinc-600 border border-zinc-200 hover:bg-zinc-50 transition-colors">
            Filter
          </button>
          <button className="px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition-colors">
            Export
          </button>
        </div>
      </header>

      <motion.section
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={item}
            className="bg-white p-6 rounded-xl border border-zinc-200 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-300"
          >
            <p className="text-sm text-zinc-500 mb-2">{stat.label}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-semibold text-zinc-900">
                {stat.value}
              </span>
              <span
                className={`text-sm font-medium ${
                  stat.trend === 'up' ? 'text-emerald-500' : 'text-red-500'
                }`}
              >
                {stat.change}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.section
          className="lg:col-span-2 bg-white p-6 rounded-xl border border-zinc-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h2 className="text-base font-semibold text-zinc-900 mb-5">
            Revenue & Users (Mixed Chart)
          </h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={1} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0.5} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
                <XAxis dataKey="month" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #e4e4e7',
                  }}
                />
                <Bar dataKey="revenue" fill="url(#colorRevenue)" radius={[4, 4, 0, 0]} />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="#22c55e"
                  strokeWidth={2}
                  dot={{ fill: '#22c55e', r: 4 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </motion.section>

        <motion.aside
          className="bg-white p-6 rounded-xl border border-zinc-200"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h2 className="text-base font-semibold text-zinc-900 mb-5">
            Recent Activity
          </h2>
          <ul className="space-y-0">
            {recentActivity.map((act, i) => (
              <motion.li
                key={i}
                className="flex gap-4 py-4 border-b border-zinc-100 last:border-0"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.05 }}
              >
                <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2 flex-shrink-0" />
                <div>
                  <p className="text-sm text-zinc-600">
                    <span className="font-medium text-zinc-900">{act.user}</span>{' '}
                    {act.action}
                  </p>
                  <span className="text-xs text-zinc-400">{act.time}</span>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.aside>
      </div>
    </motion.main>
  )
}
