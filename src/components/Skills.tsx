'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import Image from 'next/image';
import GlowCard from '@/components/ui/GlowCard';
import { EASE_ENTRANCE } from '@/lib/motion';

interface SkillItem {
  name: string;
  icon: string;
  invert?: boolean;
  hoverMotion?: string;
}

interface SkillCategory {
  id: string;
  title: string;
  skills: SkillItem[];
}

const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      {
        name: 'HTML5',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg',
        hoverMotion: 'group-hover:scale-110 group-hover:-rotate-3',
      },
      {
        name: 'CSS3',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg',
        hoverMotion: 'group-hover:scale-110 group-hover:rotate-3',
      },
      {
        name: 'Tailwind CSS',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg',
        hoverMotion: 'group-hover:scale-110 group-hover:translate-x-0.5',
      },
      {
        name: 'JavaScript (ES6+)',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg',
        hoverMotion: 'group-hover:scale-110 group-hover:-rotate-3',
      },
      {
        name: 'TypeScript',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg',
        hoverMotion: 'group-hover:scale-110 group-hover:rotate-3',
      },
      {
        name: 'React',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg',
        hoverMotion: 'group-hover:scale-110 group-hover:rotate-45',
      },
      {
        name: 'Next.js',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg',
        invert: true,
        hoverMotion: 'group-hover:scale-110 group-hover:-translate-y-0.5',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    skills: [
      {
        name: 'Node.js',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg',
        hoverMotion: 'group-hover:scale-110 group-hover:-translate-y-0.5',
      },
      {
        name: 'Express.js',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original.svg',
        invert: true,
        hoverMotion: 'group-hover:scale-110 group-hover:translate-x-0.5',
      },
    ],
  },
  {
    id: 'database-orm',
    title: 'Database & ORM',
    skills: [
      {
        name: 'MongoDB',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg',
        hoverMotion: 'group-hover:scale-110 group-hover:-translate-y-0.5',
      },
      {
        name: 'PostgreSQL',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg',
        hoverMotion: 'group-hover:scale-110 group-hover:-rotate-3',
      },
      {
        name: 'Prisma',
        icon: '/prisma.svg',
        hoverMotion: 'group-hover:scale-110 group-hover:rotate-6',
      },
    ],
  },
  {
    id: 'authentication',
    title: 'Authentication',
    skills: [
      {
        name: 'Better Auth',
        icon: '/better-auth.svg',
        hoverMotion: 'group-hover:scale-110 group-hover:-translate-y-0.5',
      },
      {
        name: 'JWT',
        icon: '/jwt.svg',
        hoverMotion: 'group-hover:scale-110 group-hover:rotate-30',
      },
    ],
  },
  {
    id: 'tools-design',
    title: 'Tools & Design',
    skills: [
      {
        name: 'Git',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg',
        hoverMotion: 'group-hover:scale-110 group-hover:-rotate-6',
      },
      {
        name: 'Figma',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/figma/figma-original.svg',
        hoverMotion: 'group-hover:scale-110 group-hover:rotate-6',
      },
    ],
  },
];

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_ENTRANCE },
  },
};

const categoryHeadingVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_ENTRANCE },
  },
};

const dividerVariants: Variants = {
  hidden: { scaleX: 0, opacity: 0.35 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.65, ease: EASE_ENTRANCE, delay: 0.08 },
  },
};

const gridVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.075 },
  },
};

const tileVariants: Variants = {
  hidden: { opacity: 0, y: 12, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: EASE_ENTRANCE },
  },
};

const Skills = () => {
  return (
    <section
      className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto scroll-mt-28"
      id="skills"
      aria-labelledby="skills-heading"
    >
      <GlowCard className="glass-card rounded-[2rem] p-8 sm:p-10 md:p-14 flex flex-col gap-10 relative overflow-hidden border border-white/10 shadow-none bg-transparent">
        {/* Extremely slow ambient floating background glow */}
        <motion.div
          className="orbital-glow will-change-transform"
          aria-hidden="true"
          animate={{
            x: [0, 18, -12, 0],
            y: [0, -14, 10, 0],
            opacity: [0.55, 0.85, 0.6, 0.55],
            scale: [1, 1.05, 0.98, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <motion.header
          className="text-center space-y-3 z-10"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2
            id="skills-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-on-surface tracking-tight"
          >
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-on-surface-variant text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            The core stack I use to design, build, and ship full-stack web applications.
          </p>
        </motion.header>

        <div className="space-y-9 z-10">
          {skillCategories.map((category) => (
            <motion.div
              key={category.id}
              aria-labelledby={`skills-cat-${category.id}`}
              className="space-y-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="flex items-center gap-4">
                <motion.h3
                  id={`skills-cat-${category.id}`}
                  variants={categoryHeadingVariants}
                  className="text-base font-semibold text-on-surface tracking-tight whitespace-nowrap"
                >
                  {category.title}
                </motion.h3>
                <motion.div
                  variants={dividerVariants}
                  className="h-px flex-1 bg-white/10 origin-left"
                  aria-hidden="true"
                />
              </div>

              <motion.ul
                className="grid grid-cols-2 lg:grid-cols-4 gap-4"
                variants={gridVariants}
              >
                {category.skills.map((skill) => (
                  <motion.li key={skill.name} variants={tileVariants}>
                    <div className="h-full min-h-[116px] rounded-2xl bg-white/[0.03] border border-white/10 p-5 flex flex-col items-center justify-center gap-3.5 text-center transition-all duration-[250ms] ease-out hover:-translate-y-[5px] hover:bg-white/[0.06] hover:border-primary/45 hover:shadow-[0_10px_28px_rgba(56,189,248,0.16)] group">
                      <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/[0.06] flex items-center justify-center shrink-0 transition-colors duration-[250ms] group-hover:bg-white/[0.08] group-hover:border-primary/25">
                        <Image
                          src={skill.icon}
                          alt=""
                          aria-hidden="true"
                          width={28}
                          height={28}
                          className={`w-7 h-7 object-contain transition-transform duration-[250ms] ease-out ${
                            skill.invert ? 'invert brightness-110' : ''
                          } ${skill.hoverMotion ?? 'group-hover:scale-110'}`}
                        />
                      </div>
                      <span className="text-sm font-medium text-on-surface leading-tight">
                        {skill.name}
                      </span>
                    </div>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>
      </GlowCard>
    </section>
  );
};

export default Skills;
