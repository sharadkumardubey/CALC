import { motion } from 'framer-motion'

const team = [
  { name: 'Sarah Chen', role: 'Designer', avatar: 'SC' },
  { name: 'Mike Johnson', role: 'Developer', avatar: 'MJ' },
  { name: 'Emily Davis', role: 'PM', avatar: 'ED' },
  { name: 'Alex Kim', role: 'DevOps', avatar: 'AK' },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1 },
}

export default function TeamPage() {
  return (
    <motion.main
      className="flex-1 min-w-0 p-8 bg-zinc-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <header className="mb-8">
        <h1 className="text-2xl font-semibold text-zinc-900 tracking-tight">
          Team
        </h1>
        <p className="text-zinc-500 text-[15px] mt-1">
          Your team members and their roles.
        </p>
      </header>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {team.map((member) => (
          <motion.div
            key={member.name}
            variants={item}
            className="bg-white p-6 rounded-xl border border-zinc-200 hover:shadow-lg hover:shadow-indigo-500/5 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold text-lg mb-4">
              {member.avatar}
            </div>
            <h3 className="font-semibold text-zinc-900">{member.name}</h3>
            <p className="text-sm text-zinc-500">{member.role}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.main>
  )
}
