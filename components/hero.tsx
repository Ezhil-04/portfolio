'use client'
import Link from "next/link";
import { FaLocationArrow } from "react-icons/fa6";
import { motion, Easing } from "framer-motion";

import { Spotlight } from "@/components/ui/spotlight";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { MagicButton } from "@/components/ui/magic-button";
import { links } from "@/config";

export const Hero = () => {
  // Define the easing function for smooth animations
  const easeOut: Easing = [0.25, 0.1, 0.25, 1];
  const easeInOut: Easing = [0.42, 0, 0.58, 1];

  return (
    <motion.div
      className="pb-20 pt-36 md:pt-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: easeOut }}
    >
      {/* Spotlights - smooth fade with gentle scale */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          duration: 2.0, 
          delay: 0.2, 
          ease: easeOut,
          scale: { duration: 2.5, ease: easeOut }
        }}
      >
        <Spotlight
          className="-left-10 -top-40 h-screen md:-left-32 md:-top-20"
          fill="white"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          duration: 2.0, 
          delay: 0.5, 
          ease: easeOut,
          scale: { duration: 2.5, ease: easeOut }
        }}
      >
        <Spotlight
          className="left-full top-10 h-[80vh] w-[50vw]"
          fill="purple"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          duration: 2.0, 
          delay: 0.8, 
          ease: easeOut,
          scale: { duration: 2.5, ease: easeOut }
        }}
      >
        <Spotlight className="left-80 top-28 h-[80vh] w-[50vw]" fill="blue" />
      </motion.div>

      {/* Background - smooth fade only, no scale */}
      <motion.div
        className="absolute left-0 top-0 flex h-screen w-full items-center justify-center bg-white bg-grid-black/[0.2] dark:bg-black-100 dark:bg-grid-white/[0.03]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ 
          duration: 2.0, 
          ease: easeOut 
        }}
      >
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black-100" />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 my-20 flex justify-center">
        <div className="flex max-w-[89vw] flex-col items-center justify-center md:max-w-2xl lg:max-w-[60vw]">
          <motion.h2
            className="max-w-80 text-center text-xs uppercase tracking-widest text-blue-100"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.9, 
              delay: 0.6, 
              ease: easeOut 
            }}
          >
            FULL STACK MERN DEVELOPER
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 1.0, 
              delay: 0.9, 
              ease: easeOut 
            }}
          >
            <TextGenerateEffect
              className="text-center text-[40px] md:text-5xl lg:text-6xl"
              words="Crafting Pixels, Logic & Experience"
            />
          </motion.div>

          <motion.p
            className="mb-4 text-center text-sm md:text-lg md:tracking-wider lg:text-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.9, 
              delay: 1.2, 
              ease: easeOut 
            }}
          >
            Hi, I&apos;m {links.ownerName}, passionate about turning ideas into interactive web applications and continuously growing through real-world projects and learning.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.9, 
              delay: 1.5, 
              ease: easeOut 
            }}
            whileHover={{ 
              scale: 1.05,
              transition: { 
                duration: 0.3, 
                ease: easeOut 
              }
            }}
            whileTap={{ 
              scale: 0.95,
              transition: { 
                duration: 0.15,
                ease: easeInOut
              }
            }}
          >
            <Link href="#about" className="md:mt-10">
              <MagicButton
                title="Explore More"
                icon={<FaLocationArrow />}
                position="right"
                asChild
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};