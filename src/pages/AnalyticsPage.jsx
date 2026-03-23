import { motion } from 'framer-motion'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

const areaData = [
  { name: 'Jan', uv: 4000, pv: 2400 },
  { name: 'Feb', uv: 3000, pv: 1398 },
  { name: 'Mar', uv: 5000, pv: 3800 },
  { name: 'Apr', uv: 2780, pv: 2908 },
  { name: 'May', uv: 6890, pv: 4800 },
  { name: 'Jun', uv: 8390, pv: 5300 },
]

const barData = [
  { category: 'A', value: 400 },
  { category: 'B', value: 300 },
  { category: 'C', value: 600 },
  { category: 'D', value: 800 },
  { category: 'E', value: 500 },
]

const pieData = [
  { name: 'Desktop', value: 55, color: '#6366f1' },
  { name: 'Mobile', value: 30, color: '#22c55e' },
  { name: 'Tablet', value: 15, color: '#f59e0b' },
]

export default function AnalyticsPage() {
  return (
    <motion.main
      className="flex-1 min-w-0 p-8 bg-zinc-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <header className="mb-8">
        <h1 className="text-2xl font-semibold text-zinc-900 tracking-tight">
          Analytics
        </h1>
        <p className="text-zinc-500 text-[15px] mt-1">
          Deep dive into your metrics and performance.
        </p>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <motion.section
          className="bg-white p-6 rounded-xl border border-zinc-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <h2 className="text-base font-semibold text-zinc-900 mb-5">
            Traffic Overview (Area Chart)
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={areaData}>
                <defs>
                  <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
                <XAxis dataKey="name" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #e4e4e7',
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="uv"
                  stroke="#6366f1"
                  fillOpacity={1}
                  fill="url(#colorUv)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="pv"
                  stroke="#22c55e"
                  fillOpacity={1}
                  fill="url(#colorPv)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.section>

        <motion.section
          className="bg-white p-6 rounded-xl border border-zinc-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h2 className="text-base font-semibold text-zinc-900 mb-5">
            Categories (Bar Chart)
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
                <XAxis type="number" stroke="#71717a" fontSize={12} />
                <YAxis dataKey="category" type="category" stroke="#71717a" fontSize={12} width={40} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #e4e4e7',
                  }}
                />
                <Bar dataKey="value" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.section>

        <motion.section
          className="xl:col-span-2 bg-white p-6 rounded-xl border border-zinc-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h2 className="text-base font-semibold text-zinc-900 mb-5">
            Device Distribution (Pie Chart)
          </h2>
          <div className="h-72 flex justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={4}
                  dataKey="value"
                  animationBegin={0}
                  animationDuration={800}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #e4e4e7',
                  }}
                  formatter={(value) => [`${value}%`, 'Share']}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.section>
      </div>
    </motion.main>
  )
}
