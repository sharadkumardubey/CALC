import { motion } from 'framer-motion'

const projects = [
  { id: 1, name: 'Website Redesign', progress: 85, status: 'Active' },
  { id: 2, name: 'Mobile App', progress: 60, status: 'In Progress' },
  { id: 3, name: 'API Integration', progress: 100, status: 'Complete' },
  { id: 4, name: 'Dashboard v2', progress: 30, status: 'Planning' },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const card = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export default function ProjectsPage() {
  return (
    <motion.main
      className="flex-1 min-w-0 p-8 bg-zinc-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <header className="mb-8">
        <h1 className="text-2xl font-semibold text-zinc-900 tracking-tight">
          Projects
        </h1>
        <p className="text-zinc-500 text-[15px] mt-1">
          Manage and track your projects.
        </p>
      </header>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {projects.map((project) => (
          <motion.div
            key={project.id}
            variants={card}
            className="bg-white p-6 rounded-xl border border-zinc-200 hover:shadow-lg hover:shadow-indigo-500/5 hover:border-indigo-200 transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-semibold text-zinc-900">{project.name}</h3>
              <span
                className={`text-xs font-medium px-2 py-1 rounded-full ${
                  project.status === 'Complete'
                    ? 'bg-emerald-100 text-emerald-700'
                    : project.status === 'Active'
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'bg-amber-100 text-amber-700'
                }`}
              >
                {project.status}
              </span>
            </div>
            <div className="h-2 bg-zinc-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${project.progress}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>
            <p className="text-sm text-zinc-500 mt-2">{project.progress}% complete</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.main>
  )
}
