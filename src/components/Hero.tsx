'use client';

import React from 'react';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';
import Image from 'next/image';
import { ArrowRightIcon, DownloadIcon } from '@/components/colorful-icons';
import { EASE_ENTRANCE } from '@/lib/motion';
import { GithubIcon, LinkedinIcon } from '@/components/social-icons';
import { Button } from '@/components/ui/button';
import GlowCard from '@/components/ui/GlowCard';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const Hero = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: EASE_ENTRANCE,
      },
    },
  };

  return (
    <section
      className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto scroll-mt-28"
      id="hero"
    >
      <GlowCard className="glass-card rounded-[2rem] p-8 sm:p-10 md:p-14 lg:p-16 grid grid-cols-1 md:grid-cols-12 items-center gap-10 lg:gap-12 relative overflow-hidden border border-white/10 shadow-none bg-transparent">
        <motion.div
          className="md:col-span-7 z-10 space-y-5"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-medium"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
            Open to Full-Time, Internship &amp; Freelance Roles
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-2">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-on-surface leading-[1.1]">
              Hi, I&apos;m Tawsiful Islam
            </h1>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold gradient-text">
              Full Stack Developer
            </h2>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-on-surface-variant text-base sm:text-lg max-w-xl leading-relaxed"
          >
            I build production-ready web applications with Next.js, TypeScript, Node.js,
            MongoDB, and PostgreSQL — focused on clean architecture, secure authentication,
            reliable payments, and fast user experiences.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <Button
              asChild
              className="electric-blue-btn px-7 h-12 rounded-xl inline-flex items-center gap-2 font-semibold active:scale-[0.98]"
            >
              <a
                href="https://drive.google.com/file/d/17I1BjNsV_zv22glnUboTMWqOCZ3Tnwtl/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download Resume
                <DownloadIcon className="w-4 h-4" />
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              className="px-7 h-12 rounded-xl border-white/20 bg-white/[0.04] text-on-surface hover:bg-white/10 hover:border-primary/40 hover:text-white transition-colors font-semibold inline-flex items-center gap-2"
            >
              <Link href="/#projects">
                View Projects
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </Button>
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-center gap-4 pt-2">
            <span className="text-xs text-outline">Find me on</span>
            <div className="flex items-center gap-3">
              <TooltipProvider delayDuration={200}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-on-surface-variant hover:text-primary hover:border-primary/40 hover:bg-primary/10 transition-colors"
                      href="https://github.com/tawsifast"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub profile"
                    >
                      <GithubIcon className="w-5 h-5" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>GitHub</TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-on-surface-variant hover:text-primary hover:border-primary/40 hover:bg-primary/10 transition-colors"
                      href="https://www.linkedin.com/in/tawsif-islam"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn profile"
                    >
                      <LinkedinIcon className="w-5 h-5" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>LinkedIn</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </motion.div>
        </motion.div>

        {/* Hero Image Visual */}
        <div className="md:col-span-5 relative flex flex-col items-center justify-center z-10">
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: EASE_ENTRANCE }}
            className="w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-primary/25 profile-glow mb-6"
          >
            <Image
              src="/userImage.png"
              alt="Tawsiful Islam - Full Stack Developer Portrait"
              width={400}
              height={400}
              className="w-full h-full object-cover object-top"
              priority
            />
          </motion.div>

          {/* Core Stack Tray */}
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5, ease: EASE_ENTRANCE }}
            className="glass-tray rounded-2xl px-6 py-3 flex items-center gap-6"
          >
            <Image
              width={28}
              height={28}
              alt="Next.js"
              className="w-7 h-7 opacity-85 hover:opacity-100 hover:scale-110 transition-all"
              src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg"
            />
            <Image
              width={28}
              height={28}
              alt="React"
              className="w-7 h-7 opacity-85 hover:opacity-100 hover:scale-110 transition-all"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"
            />
            <Image
              width={28}
              height={28}
              alt="TypeScript"
              className="w-7 h-7 opacity-85 hover:opacity-100 hover:scale-110 transition-all"
              src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg"
            />
            <Image
              width={28}
              height={28}
              alt="PostgreSQL"
              className="w-7 h-7 opacity-85 hover:opacity-100 hover:scale-110 transition-all"
              src="https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg"
            />
          </motion.div>
        </div>
      </GlowCard>
    </section>
  );
};

export default Hero;
