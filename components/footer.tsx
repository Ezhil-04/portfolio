'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  BriefcaseBusiness,
  MessageCircle,
} from 'lucide-react';

import { FaGithub, FaLinkedin } from 'react-icons/fa';

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/Ezhil-04',
    icon: FaGithub,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ezhil04/',
    icon: FaLinkedin,
  },
]

export const Footer = () => {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-[#020617] py-24"
    >
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-violet-500/10 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5">
        {/* Top Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-purple-300">
            LET'S CONNECT
          </p>

          <h2 className="text-4xl font-bold text-white md:text-6xl">
            Let's Build Something <span className="text-purple-300">Impactful</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/65">
            I'm open to full-time opportunities, freelance projects, and collaborations involving modern web applications and the MERN stack.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="mailto:ezhilvalavan004@gmail.com"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 to-purple-600 px-6 py-3 font-medium text-white shadow-[0_0_20px_rgba(139,92,246,0.28)] transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_0_28px_rgba(139,92,246,0.4)]"
            >
              <Mail className="h-5 w-5" />
              Mail Me
            </Link>

            <Link
              href="https://wa.me/918015451774"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-3 font-medium text-white transition-all duration-200 hover:border-white/20 hover:bg-white/[0.08] hover:scale-[1.03]"
            >
              <MessageCircle className="h-5 w-5 text-green-400" />
              Chat on WhatsApp
            </Link>
          </div>
        </motion.div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 gap-8 border-t border-white/10 pt-12 md:grid-cols-3">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="rounded-[28px] border border-white/10 bg-[#050816] p-6"
          >
            <h3 className="mb-5 text-xl font-semibold text-white">Contact Info</h3>

            <div className="space-y-4 text-white/70">
              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 text-purple-300" />
                <div>
                  <p className="text-sm text-white/45">Email</p>
                  <p className="text-sm text-white">ezhilvalavan004@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 text-purple-300" />
                <div>
                  <p className="text-sm text-white/45">Phone</p>
                  <p className="text-sm text-white">+91 80154 51774</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-purple-300" />
                <div>
                  <p className="text-sm text-white/45">Location</p>
                  <p className="text-sm text-white">Chennai, Tamil Nadu, India</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Professional Profiles */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="rounded-[28px] border border-white/10 bg-[#050816] p-6"
          >
            <h3 className="mb-5 text-xl font-semibold text-white">Professional Profiles</h3>

            <div className="space-y-3">
              {socialLinks.map((link) => {
                const Icon = link.icon

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white/80 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                  >
                    <Icon className="h-5 w-5 text-purple-300" />
                    {link.name}
                  </Link>
                )
              })}
            </div>
          </motion.div>

          {/* Availability */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-[28px] border border-white/10 bg-[#050816] p-6"
          >
            <h3 className="mb-5 text-xl font-semibold text-white">Availability</h3>

            <div className="space-y-4 text-white/70">
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
                <span className="text-sm text-white">Open to Full-Time Roles</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(167,139,250,0.8)]" />
                <span className="text-sm text-white">Available for Freelance Projects</span>
              </div>

              <div className="rounded-2xl border border-violet-400/20 bg-violet-500/10 p-4">
                <p className="text-sm text-white/80">
                   Open to learning, building, and exploring new technologies and domains.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/45 md:flex-row">
          <p>© {new Date().getFullYear()} Ezhil. Built with Next.js, TypeScript & Tailwind CSS.</p>

          <div className="flex items-center gap-4">
            <Link
              href="mailto:ezhilvalavan004@gmail.com"
              className="transition-colors hover:text-purple-300"
            >
              Email
            </Link>

            <Link
              href="https://github.com/Ezhil-04"
              target="_blank"
              rel="noreferrer noopener"
              className="transition-colors hover:text-purple-300"
            >
              GitHub
            </Link>

            <Link
              href="https://www.linkedin.com/in/ezhil04/"
              target="_blank"
              rel="noreferrer noopener"
              className="transition-colors hover:text-purple-300"
            >
              LinkedIn
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

