import { motion } from 'framer-motion'

export default function SettingsPage() {
  return (
    <motion.main
      className="flex-1 min-w-0 p-8 bg-zinc-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <header className="mb-8">
        <h1 className="text-2xl font-semibold text-zinc-900 tracking-tight">
          Settings
        </h1>
        <p className="text-zinc-500 text-[15px] mt-1">
          Manage your account and preferences.
        </p>
      </header>

      <motion.div
        className="bg-white rounded-xl border border-zinc-200 divide-y divide-zinc-100 max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        {['Profile', 'Notifications', 'Security', 'Appearance'].map((section, i) => (
          <div
            key={section}
            className="p-6 flex justify-between items-center hover:bg-zinc-50/50 transition-colors"
          >
            <span className="font-medium text-zinc-900">{section}</span>
            <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
              Edit
            </button>
          </div>
        ))}
      </motion.div>
    </motion.main>
  )
}
