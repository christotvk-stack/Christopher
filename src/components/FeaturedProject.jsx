import { motion } from 'framer-motion'

const features = [
  { icon: '🎙️', title: 'Voice Control', desc: 'Hands-free task management with voice commands' },
  { icon: '📋', title: 'Task Management', desc: 'Smart task organization and prioritization' },
  { icon: '📅', title: 'Calendar Integration', desc: 'Seamless sync with your calendar events' },
  { icon: '🍅', title: 'Pomodoro Focus Mode', desc: 'Structured focus sessions for deep work' },
  { icon: '📊', title: 'Focus Tracking', desc: 'Analyze your productivity patterns' },
  { icon: '🎥', title: 'Online Meetings', desc: 'Integrated meeting scheduling & reminders' },
  { icon: '🎮', title: 'Gamified Productivity', desc: 'Earn rewards for staying productive' },
  { icon: '📧', title: 'Email Reminders', desc: 'Automated email notifications for tasks' },
  { icon: '📈', title: 'Progress Visualizer', desc: 'Interactive charts to track growth' },
  { icon: '🤖', title: 'AI Chatbot', desc: 'Intelligent assistant for quick answers' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } },
}

export default function FeaturedProject() {
  return (
    <section id="projects" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-neon-cyan font-medium text-sm tracking-widest uppercase mb-3">
            Featured Project
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4">
            AI-Powered Virtual{' '}
            <span className="gradient-text">Productivity Assistant</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A comprehensive AI assistant that revolutionizes personal productivity through
            intelligent automation, voice control, and gamified task management.
          </p>
        </motion.div>

        {/* Project Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="glass-strong rounded-3xl p-8 mb-12 neon-border"
        >
          <div className="w-full h-64 sm:h-80 rounded-2xl bg-gradient-to-br from-dark-700 via-dark-800 to-dark-900 flex items-center justify-center relative overflow-hidden">
            {/* Decorative grid */}
            <div className="absolute inset-0 opacity-10">
              <div
                className="w-full h-full"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(0,245,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.3) 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }}
              />
            </div>
            {/* Center content */}
            <div className="text-center z-10">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-7xl mb-4"
              >
                🚀
              </motion.div>
              <h3 className="font-display font-bold text-2xl gradient-text mb-2">
                AIVPA
              </h3>
              <p className="text-gray-500 text-sm">
                AI-Powered Virtual Productivity Assistant
              </p>
            </div>
            {/* Floating elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute top-8 right-8 w-20 h-20 border border-neon-cyan/20 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              className="absolute bottom-8 left-8 w-16 h-16 border border-neon-purple/20 rounded-full"
            />
          </div>
        </motion.div>

        {/* Feature Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-12"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              whileHover={{ y: -5, scale: 1.03 }}
              className="glass rounded-2xl p-4 text-center group hover:neon-border transition-all duration-300 cursor-default"
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h4 className="font-display font-semibold text-sm text-white mb-1">
                {feature.title}
              </h4>
              <p className="text-gray-500 text-xs leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a href="#" className="btn-primary">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Live Demo
          </a>
          <a href="#" className="btn-outline">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
