import { useState } from 'react'
import { motion } from 'framer-motion'

const skills = [
  {
    name: 'Python',
    level: 85,
    icon: '🐍',
    color: 'from-yellow-400 to-blue-500',
    description: 'AI/ML, Automation, Web Scraping',
  },
  {
    name: 'JavaScript',
    level: 78,
    icon: '⚡',
    color: 'from-yellow-300 to-yellow-500',
    description: 'React, Node.js, DOM Manipulation',
  },
  {
    name: 'HTML & CSS',
    level: 90,
    icon: '🎨',
    color: 'from-orange-400 to-pink-500',
    description: 'Responsive Design, Tailwind, Animations',
  },
  {
    name: 'AI Tools & Automation',
    level: 80,
    icon: '🤖',
    color: 'from-neon-cyan to-neon-purple',
    description: 'Prompt Engineering, LLMs, API Integration',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
}

export default function Skills() {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-gray-400 max-w-xl mx-auto">
            Technologies and tools I work with to bring ideas to life.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              variants={{
                hidden: { opacity: 0, x: index % 2 === 0 ? -40 : 40 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } },
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="glass rounded-2xl p-6 group hover:neon-border transition-all duration-500"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl group-hover:scale-125 transition-transform duration-300">
                    {skill.icon}
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-lg text-white">
                      {skill.name}
                    </h3>
                    <p className="text-gray-500 text-xs">{skill.description}</p>
                  </div>
                </div>
                <motion.span
                  className="text-2xl font-bold gradient-text font-display"
                  initial={{ scale: 1 }}
                  animate={hoveredIndex === index ? { scale: 1.2 } : { scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {skill.level}%
                </motion.span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-3 bg-dark-800 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.3 + index * 0.15, ease: 'easeOut' }}
                  style={{
                    boxShadow: hoveredIndex === index
                      ? '0 0 20px rgba(0, 245, 255, 0.5)'
                      : '0 0 10px rgba(0, 245, 255, 0.2)',
                  }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
