'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckIcon,
  Code2Icon,
  FileTextIcon,
  MapPinIcon,
  SchoolIcon,
} from '@/components/colorful-icons';
import { EASE_ENTRANCE } from '@/lib/motion';
import { Button } from '@/components/ui/button';
import GlowCard from '@/components/ui/GlowCard';

const highlights = [
  'End-to-end full-stack architecture with Next.js, TypeScript, and Express.js',
  'Relational & document database modeling with PostgreSQL, Prisma, and MongoDB',
  'Secure role-based authentication, Better Auth, JWT, and Stripe checkout flows',
  'Responsive, accessible interfaces built for speed and maintainability',
];

const snapshotItems = [
  {
    label: 'Base',
    value: 'Chattogram, Bangladesh',
    icon: MapPinIcon,
  },
  {
    label: 'Primary Focus',
    value: 'Full-Stack Web Apps (MERN & PostgreSQL)',
    icon: Code2Icon,
  },
  {
    label: 'Education',
    value: 'B.Sc (Hons) Mathematics — 2nd Year',
    icon: SchoolIcon,
  },
];

const About = () => {
  return (
    <section
      className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto scroll-mt-28"
      id="about"
    >
      <GlowCard className="glass-card rounded-[2rem] p-8 sm:p-10 md:p-14 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12 overflow-hidden border border-white/10 shadow-none bg-transparent">
        {/* Left: Cohesive Engineering Snapshot Panel */}
        <motion.div
          className="lg:col-span-5 z-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_ENTRANCE }}
        >
          <div className="rounded-2xl bg-surface-container-low/80 border border-white/10 p-6 sm:p-7 space-y-6">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-medium text-outline">Developer Profile</p>
                <p className="text-lg font-bold text-on-surface">Tawsiful Islam</p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-xs font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                Available
              </span>
            </div>

            <div className="space-y-4">
              {snapshotItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-outline">{item.label}</p>
                      <p className="text-sm font-medium text-on-surface">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3 text-center">
                <p className="text-xl font-bold text-primary">3</p>
                <p className="text-[11px] text-outline mt-0.5">Full-Stack Apps</p>
              </div>
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3 text-center">
                <p className="text-xl font-bold text-primary">14+</p>
                <p className="text-[11px] text-outline mt-0.5">Core Tools</p>
              </div>
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3 text-center">
                <p className="text-xl font-bold text-primary">2</p>
                <p className="text-[11px] text-outline mt-0.5">DB Engines</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Sharp Recruiter/Client-Friendly Bio */}
        <motion.div
          className="lg:col-span-7 z-10 space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_ENTRANCE }}
        >
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-bold text-on-surface">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-sm font-medium text-primary">
              Building practical full-stack products from schema to screen
            </p>
          </div>

          <div className="space-y-4 text-on-surface-variant leading-relaxed text-base max-w-2xl">
            <p>
              I&apos;m a full-stack web developer specializing in Next.js, React, TypeScript,
              Node.js, and Express.js. I design and ship complete web applications across both
              MongoDB and PostgreSQL (with Prisma ORM) — including multi-vendor marketplaces,
              event ticketing systems, and property booking platforms.
            </p>
            <p>
              Alongside my B.Sc (Honours) in Mathematics, I focus on turning complex business
              workflows like role-based access control, transactional bookings, Stripe payments,
              and analytics dashboards into clean, reliable software.
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-on-surface-variant"
              >
                <CheckIcon className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <Button
              asChild
              className="electric-blue-btn px-7 h-11 rounded-xl inline-flex items-center gap-2 font-semibold active:scale-[0.98]"
            >
              <a
                href="https://drive.google.com/file/d/17I1BjNsV_zv22glnUboTMWqOCZ3Tnwtl/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Resume
                <FileTextIcon className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </motion.div>
      </GlowCard>
    </section>
  );
};

export default About;
