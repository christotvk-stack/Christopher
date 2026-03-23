import { useState } from 'react'
import { motion } from 'framer-motion'

const projects = [
  {
    title: 'Smart Security System',
    description: 'Arduino Uno-based intelligent security system with motion detection, real-time alerts, and remote monitoring capabilities.',
    tags: ['Arduino', 'IoT', 'C++', 'Sensors'],
    emoji: '🔐',
    gradient: 'from-red-500/20 to-orange-500/20',
    border: 'hover:border-red-500/30',
  },
  {
    title: 'Portfolio Websites',
    description: 'Modern, responsive portfolio designs built with cutting-edge web technologies, animations, and premium UI/UX principles.',
    tags: ['React', 'Tailwind CSS', 'Framer Motion'],
    emoji: '🌐',
    gradient: 'from-blue-500/20 to-cyan-500/20',
    border: 'hover:border-blue-500/30',
  },
  {
    title: 'Hackathon Projects',
    description: 'Innovative solutions built under time pressure at various hackathons — rapid prototyping with real-world impact.',
    tags: ['Python', 'JavaScript', 'API', 'Team'],
    emoji: '🏆',
    gradient: 'from-yellow-500/20 to-amber-500/20',
    border: 'hover:border-yellow-500/30',
  },
  {
    title: 'AI-based Mini Tools',
    description: 'Collection of productivity-boosting mini applications powered by AI — from text generation to smart data analysis.',
    tags: ['Python', 'AI', 'API', 'Automation'],
    emoji: '🧠',
    gradient: 'from-purple-500/20 to-pink-500/20',
    border: 'hover:border-purple-500/30',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

function TiltCard({ children, className }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -8
    const rotateY = ((x - centerX) / centerX) * 8
    setTilt({ rotateX, rotateY })
  }

  const handleMouseLeave = () => setTilt({ rotateX: 0, rotateY: 0 })

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={className}
      style={{ perspective: 1000, transformStyle: 'preserve-3d' }}
    >
      {children}
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4">
            Other <span className="gradient-text">Projects</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-gray-400 max-w-xl mx-auto">
            A selection of projects that showcase my versatility and passion for technology.
          </p>
        </motion.div>

        {/* Project Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {projects.map((project) => (
            <motion.div key={project.title} variants={cardVariants}>
              <TiltCard className={`tilt-card glass rounded-2xl overflow-hidden border border-transparent ${project.border} transition-all duration-500 cursor-default`}>
                {/* Card Gradient Top */}
                <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />

                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-4xl">{project.emoji}</span>
                    <svg className="w-5 h-5 text-gray-600 hover:text-neon-cyan transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                    </svg>
                  </div>

                  <h3 className="font-display font-bold text-xl text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded-full bg-white/5 text-gray-400 border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
