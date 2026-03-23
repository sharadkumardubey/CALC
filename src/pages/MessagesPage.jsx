import { motion } from 'framer-motion'

const messages = [
  { from: 'Sarah', preview: 'Hey, can you review the designs?', time: '2m' },
  { from: 'Mike', preview: 'Deployment is ready for staging', time: '15m' },
  { from: 'Emily', preview: 'Meeting at 3pm confirmed', time: '1h' },
]

export default function MessagesPage() {
  return (
    <motion.main
      className="flex-1 min-w-0 p-8 bg-zinc-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <header className="mb-8">
        <h1 className="text-2xl font-semibold text-zinc-900 tracking-tight">
          Messages
        </h1>
        <p className="text-zinc-500 text-[15px] mt-1">
          Your conversations and notifications.
        </p>
      </header>

      <motion.div
        className="bg-white rounded-xl border border-zinc-200 divide-y divide-zinc-100 max-w-2xl overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            className="p-6 flex justify-between items-start hover:bg-zinc-50/50 transition-colors cursor-pointer"
            whileHover={{ x: 4 }}
          >
            <div>
              <p className="font-medium text-zinc-900">{msg.from}</p>
              <p className="text-sm text-zinc-500 mt-0.5">{msg.preview}</p>
            </div>
            <span className="text-xs text-zinc-400">{msg.time}</span>
          </motion.div>
        ))}
      </motion.div>
    </motion.main>
  )
}
