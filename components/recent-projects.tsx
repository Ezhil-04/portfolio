"use client";

import Image from "next/image";
import Link from "next/link";
import { FaLocationArrow } from "react-icons/fa6";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { projects } from "@/data";

import { PinContainer } from "./ui/3d-pin";

export const RecentProjects = () => {
  return (
    <motion.section 
      id="projects" 
      className="py-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <motion.h1 
        className="heading"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      >
        A small selection of{" "}
        <span className="text-purple"> projects</span>
      </motion.h1>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-x-24 gap-y-8 p-4">
        {projects.map(
          ({ id, des, iconLists, img, link, sourceCode, title }) => {
            const ref = useRef<HTMLDivElement>(null);
            
            const { scrollYProgress } = useScroll({
              target: ref,
              offset: ["start start", "end start"],
            });

            // More aggressive transformations
            const rotateY = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, -3, -12, -25]);
            const rotateX = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 2, 6, 15]);
            const skewX = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, -2, -10, -20]);
            const scale = useTransform(scrollYProgress, [0, 0.4, 0.7, 1], [1, 1.03, 0.98, 0.85]);
            const opacity = useTransform(scrollYProgress, [0, 0.5, 0.8, 1], [1, 1, 0.7, 0.2]);
            const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, -10, -30, -80]);

            return (
              <motion.div
                key={id}
                ref={ref}
                className="flex h-[32rem] w-[90vw] items-center justify-center sm:h-[41rem] sm:w-[570px] lg:min-h-[32.5rem]"
                style={{
                  rotateY,
                  rotateX,
                  skewX,
                  scale,
                  opacity,
                  y,
                  transformPerspective: 1200,
                  transformStyle: "preserve-3d",
                }}
                whileHover={{ 
                  y: -12,
                  scale: 1.03,
                  rotateY: -5,
                  rotateX: 8,
                  transition: { 
                    duration: 0.3, 
                    ease: [0.25, 0.1, 0.25, 1],
                    type: "spring",
                    stiffness: 300,
                    damping: 15
                  }
                }}
              >
                <PinContainer title="Visit" href={link}>
                  <div className="relative mb-10 flex h-[20vh] w-[80vw] items-center justify-center overflow-hidden sm:h-[40vh] sm:w-[570px]">
                    <div className="relative h-full w-full overflow-hidden bg-[#13162d] lg:rounded-3xl">
                      <Image
                        height={330}
                        width={552}
                        src="/bg.png"
                        alt="bg-img"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <Image
                      height={300}
                      width={464}
                      src={img}
                      alt={title}
                      className="
                        absolute
                        bottom-0
                        z-10
                        h-auto
                        w-[75vw]
                        rotate-[-6deg]
                        object-contain
                        sm:w-[464px]
                        sm:rotate-[-5deg]
                      "
                    />
                  </div>

                  <h1 className="line-clamp-2 text-base font-bold md:text-xl lg:text-2xl">
                    {title}
                  </h1>

                  <p className="line-clamp-4 text-sm font-light lg:text-xl lg:font-normal">
                    {des}
                  </p>

                  {sourceCode ? (
                    <div className="mt-7">
                      <div className="flex items-center">
                        {iconLists.map((icon, i) => (
                          <div
                            key={icon}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.2] bg-black lg:h-10 lg:w-10"
                            style={{
                              transform: `translateX(-${5 * i * 2}px)`,
                            }}
                          >
                            <Image
                              height={40}
                              width={40}
                              src={icon}
                              alt={icon}
                              className="p-2"
                            />
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 flex items-center justify-between">
                        <Link
                          href={sourceCode}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="flex items-center text-sm text-purple md:text-xs lg:text-xl"
                        >
                          Source Code
                          <FaLocationArrow
                            className="ms-3"
                            color="#cbacf9"
                          />
                        </Link>

                        <Link
                          href={link}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="flex items-center text-sm text-purple md:text-xs lg:text-xl"
                        >
                          Visit Site
                          <FaLocationArrow
                            className="ms-3"
                            color="#cbacf9"
                          />
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-7 flex items-center justify-between">
                      <div className="flex items-center">
                        {iconLists.map((icon, i) => (
                          <div
                            key={icon}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.2] bg-black lg:h-10 lg:w-10"
                            style={{
                              transform: `translateX(-${5 * i * 2}px)`,
                            }}
                          >
                            <Image
                              height={40}
                              width={40}
                              src={icon}
                              alt={icon}
                              className="p-2"
                            />
                          </div>
                        ))}
                      </div>

                      <Link
                        href={link}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="flex items-center text-sm text-purple md:text-xs lg:text-xl"
                      >
                        Visit Site
                        <FaLocationArrow
                          className="ms-3"
                          color="#cbacf9"
                        />
                      </Link>
                    </div>
                  )}
                </PinContainer>
              </motion.div>
            );
          }
        )}
      </div>
    </motion.section>
  );
};