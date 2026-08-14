'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

import { Button } from '@/components/ui/moving-borders'
import { workExperience } from '@/data'

export const Experience = () => {
  return (
    <section id="experience" className="py-28">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="mb-16 text-center"
      >
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-purple-300">
          MY JOURNEY
        </p>

        <h2 className="text-4xl font-bold leading-tight text-white md:text-6xl">
          My Work <span className="text-purple">Experience</span>
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/65">
          From learning through projects to freelancing and gaining real-world
          industry experience.
        </p>
      </motion.div>

      {/* Experience Grid */}
      <div className="mt-12 grid grid-cols-1 gap-8 min-[1200px]:grid-cols-3">
        {workExperience.map((experience, index) => (
          <motion.div
            key={experience.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              delay: index * 0.08,
              duration: 0.4,
              ease: 'easeOut',
            }}
            whileHover={{ y: -6, scale: 1.01 }}
            className="h-full"
          >
            <Button
              borderRadius="1.75rem"
              className="
                w-full
                border
                border-white/10
                bg-[#050816]
                text-white
                transition-all
                duration-200
                hover:border-white/20
                hover:shadow-[0_0_28px_rgba(139,92,246,0.22)]
                dark:border-white/10
                min-[1200px]:h-[450px]
                min-[1200px]:min-h-[450px]
                max-[1199px]:h-auto
                max-[1199px]:min-h-auto
              "
              duration={12000 + index * 1000}
            >
              <div className="flex h-full flex-col gap-5 p-6 md:p-8">
                {/* Icon / Thumbnail */}
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-400 to-purple-500 shadow-[0_0_16px_rgba(139,92,246,0.28)]">
                  <Image
                    width={38}
                    height={38}
                    src={experience.thumbnail}
                    alt={experience.title}
                    className="h-9 w-9 object-contain"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col">
                  <h3 className="text-left text-xl font-bold leading-snug text-white md:text-2xl">
                    {experience.title}
                  </h3>

                  <p className="mt-4 text-left text-sm leading-relaxed text-white/70 md:text-base">
                    {experience.desc}
                  </p>
                </div>

                {/* Bottom accent */}
                <div className="h-px w-full shrink-0 bg-gradient-to-r from-violet-400/0 via-violet-400/50 to-violet-400/0" />
              </div>
            </Button>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Experience