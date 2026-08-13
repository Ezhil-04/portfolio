'use client';

import { motion } from 'framer-motion';
import { Code2, Server, Database, Wrench } from 'lucide-react';

const skillGroups = [
  {
    title: 'Frontend',
    icon: Code2,
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth'],
  },
  {
    title: 'Database',
    icon: Database,
    skills: ['MongoDB', 'Mongoose', 'MySQL'],
  },
  {
    title: 'Tools & Technologies',
    icon: Wrench,
    skills: ['Git', 'GitHub','Postman', 'VS Code','Electron.js', 'Vercel'],
  },
]

export const Skills = () => {
  return (
    <section id="skills" className="py-28">
      <div className="max-w-7xl mx-auto px-5">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center mb-16"
        >
          <h2 className="text-xl uppercase tracking-[0.3em] text-purple-300 mb-3">
            MY TOOLKIT
          </h2>

          {/* <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            Skills &{' '}
            <span className="text-purple">Technologies</span>
          </h2> */}

          <p className="text-white/65 max-w-2xl mx-auto mt-4 text-lg">
            Focused on building modern, scalable, and user-friendly web applications.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {skillGroups.map((group, index) => {
            const Icon = group.icon

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.4,
                  ease: 'easeOut',
                }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-[#050816] p-8 transition-all duration-200 hover:border-white/20 hover:shadow-[0_0_28px_rgba(139,92,246,0.22)]"
              >
                {/* Top Accent Line */}
                <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-violet-400 to-purple-500" />

                <div className="flex items-start gap-5 mb-7">
                  {/* Icon */}
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-400 to-purple-500 shadow-[0_0_16px_rgba(139,92,246,0.28)]">
                    <Icon className="h-7 w-7 text-white" />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      {group.title}
                    </h3>

                    <p className="text-sm text-white/45 mt-1">
                      Core technologies I actively use
                    </p>
                  </div>
                </div>

                {/* Skills */}
                <div className="grid grid-cols-2 gap-3">
                  {group.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: index * 0.08 + skillIndex * 0.04,
                        duration: 0.25,
                      }}
                      whileHover={{ scale: 1.03 }}
                      className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-center text-sm font-medium text-white/90 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.08] hover:shadow-[0_0_14px_rgba(255,255,255,0.08)]"
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills;