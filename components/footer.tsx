'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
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
];

export const Footer = () => {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-[#020617] py-24"
    >
      {/* Subtle background glow with animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0"
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-violet-500/10 blur-[100px]"
        />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-5">
        {/* Top Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-16 text-center"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="mb-3 text-sm uppercase tracking-[0.3em] text-purple-300"
          >
            LET'S CONNECT
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
            className="text-4xl font-bold text-white md:text-6xl"
          >
            Let's Build Something <span className="text-purple-300">Impactful</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
            className="mx-auto mt-5 max-w-2xl text-lg text-white/65"
          >
            I'm open to full-time opportunities, freelance projects, and collaborations involving modern web applications and the MERN stack.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4, ease: 'easeOut' }}
            className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'tween', duration: 0.2, ease: 'easeOut' }}
            >
              <Link
                href="mailto:ezhilvalavan004@gmail.com"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 to-purple-600 px-6 py-3 font-medium text-white shadow-[0_0_20px_rgba(139,92,246,0.28)] transition-all duration-200 hover:shadow-[0_0_28px_rgba(139,92,246,0.4)]"
              >
                <Mail className="h-5 w-5" />
                Mail Me
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'tween', duration: 0.2, ease: 'easeOut' }}
            >
              <Link
                href="https://wa.me/918015451774"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-3 font-medium text-white transition-all duration-200 hover:border-white/20 hover:bg-white/[0.08]"
              >
                <MessageCircle className="h-5 w-5 text-green-400" />
                Chat on WhatsApp
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Contact Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="grid grid-cols-1 gap-8 border-t border-white/10 pt-12 md:grid-cols-3"
        >
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
            className="rounded-[28px] border border-white/10 bg-[#050816] p-6 transition-all duration-200 hover:border-white/20 hover:shadow-[0_0_30px_rgba(139,92,246,0.08)]"
          >
            <motion.h3
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2, ease: 'easeOut' }}
              className="mb-5 text-xl font-semibold text-white"
            >
              Contact Info
            </motion.h3>

            <div className="space-y-4 text-white/70">
              {[
                { icon: Mail, label: 'Email', value: 'ezhilvalavan004@gmail.com' },
                { icon: Phone, label: 'Phone', value: '+91 80154 51774' },
                { icon: MapPin, label: 'Location', value: 'Chennai, Tamil Nadu, India' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1, ease: 'easeOut' }}
                  whileHover={{ x: 6, transition: { duration: 0.2, ease: 'easeOut' } }}
                  className="flex items-start gap-3"
                >
                  <item.icon className="mt-1 h-5 w-5 text-purple-300" />
                  <div>
                    <p className="text-sm text-white/45">{item.label}</p>
                    <p className="text-sm text-white">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Professional Profiles */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
            whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
            className="rounded-[28px] border border-white/10 bg-[#050816] p-6 transition-all duration-200 hover:border-white/20 hover:shadow-[0_0_30px_rgba(139,92,246,0.08)]"
          >
            <motion.h3
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3, ease: 'easeOut' }}
              className="mb-5 text-xl font-semibold text-white"
            >
              Professional Profiles
            </motion.h3>

            <div className="space-y-3">
              {socialLinks.map((link, index) => {
                const Icon = link.icon;

                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1, ease: 'easeOut' }}
                    whileHover={{ x: 6, scale: 1.02, transition: { duration: 0.2, ease: 'easeOut' } }}
                  >
                    <Link
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white/80 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                    >
                      <Icon className="h-5 w-5 text-purple-300" />
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Availability */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
            whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
            className="rounded-[28px] border border-white/10 bg-[#050816] p-6 transition-all duration-200 hover:border-white/20 hover:shadow-[0_0_30px_rgba(139,92,246,0.08)]"
          >
            <motion.h3
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4, ease: 'easeOut' }}
              className="mb-5 text-xl font-semibold text-white"
            >
              Availability
            </motion.h3>

            <div className="space-y-4 text-white/70">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.5, ease: 'easeOut' }}
                whileHover={{ scale: 1.02, x: 4, transition: { duration: 0.2, ease: 'easeOut' } }}
                className="flex items-center gap-3"
              >
                <motion.span
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [1, 0.8, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="h-2.5 w-2.5 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.8)]"
                />
                <span className="text-sm text-white">Open to Full-Time Roles</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.6, ease: 'easeOut' }}
                whileHover={{ scale: 1.02, x: 4, transition: { duration: 0.2, ease: 'easeOut' } }}
                className="flex items-center gap-3"
              >
                <motion.span
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [1, 0.8, 1],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 0.3,
                  }}
                  className="h-2.5 w-2.5 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(167,139,250,0.8)]"
                />
                <span className="text-sm text-white">Available for Freelance Projects</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.7, ease: 'easeOut' }}
                whileHover={{ scale: 1.02, transition: { duration: 0.2, ease: 'easeOut' } }}
                className="rounded-2xl border border-violet-400/20 bg-violet-500/10 p-4 transition-all duration-200 hover:border-violet-400/40 hover:bg-violet-500/15"
              >
                <p className="text-sm text-white/80">
                   Open to learning, building, and exploring new technologies and domains.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4, ease: 'easeOut' }}
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/45 md:flex-row"
        >
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5, ease: 'easeOut' }}
          >
            © {new Date().getFullYear()} Ezhil. Built with Next.js, TypeScript & Tailwind CSS.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6, ease: 'easeOut' }}
            className="flex items-center gap-4"
          >
            {[
              { name: 'Email', href: 'mailto:ezhilvalavan004@gmail.com' },
              { name: 'GitHub', href: 'https://github.com/Ezhil-04' },
              { name: 'LinkedIn', href: 'https://www.linkedin.com/in/ezhil04/' },
            ].map((link) => (
              <motion.div
                key={link.name}
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'tween', duration: 0.2, ease: 'easeOut' }}
              >
                <Link
                  href={link.href}
                  target={link.name !== 'Email' ? '_blank' : undefined}
                  rel={link.name !== 'Email' ? 'noreferrer noopener' : undefined}
                  className="transition-colors hover:text-purple-300"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;