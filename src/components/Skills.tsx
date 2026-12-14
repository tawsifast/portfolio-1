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
      },
      {
        name: 'CSS3',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg',
      },
      {
        name: 'Tailwind CSS',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg',
      },
      {
        name: 'JavaScript (ES6+)',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg',
      },
      {
        name: 'TypeScript',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg',
      },
      {
        name: 'React',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg',
      },
      {
        name: 'Next.js',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg',
        invert: true,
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
      },
      {
        name: 'Express.js',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original.svg',
        invert: true,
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
      },
      {
        name: 'PostgreSQL',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg',
      },
      {
        name: 'Prisma',
        icon: '/prisma.svg',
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
      },
      {
        name: 'JWT',
        icon: '/jwt.svg',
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
      },
      {
        name: 'Figma',
        icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/figma/figma-original.svg',
      },
    ],
  },
];

const tileVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: EASE_ENTRANCE,
    },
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
        <div className="orbital-glow" aria-hidden="true" />

        <motion.header
          className="text-center space-y-3 z-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: EASE_ENTRANCE }}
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
            <div
              key={category.id}
              aria-labelledby={`skills-cat-${category.id}`}
              className="space-y-4"
            >
              <div className="flex items-center gap-4">
                <h3
                  id={`skills-cat-${category.id}`}
                  className="text-base font-semibold text-on-surface tracking-tight whitespace-nowrap"
                >
                  {category.title}
                </h3>
                <div className="h-px flex-1 bg-white/10" aria-hidden="true" />
              </div>

              <motion.ul
                className="grid grid-cols-2 lg:grid-cols-4 gap-4"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                transition={{ staggerChildren: 0.04 }}
              >
                {category.skills.map((skill) => (
                  <motion.li key={skill.name} variants={tileVariants}>
                    <div className="h-full min-h-[116px] rounded-2xl bg-white/[0.03] border border-white/10 p-5 flex flex-col items-center justify-center gap-3.5 text-center transition-all duration-200 hover:-translate-y-1 hover:bg-white/[0.06] hover:border-primary/45 hover:shadow-[0_8px_24px_rgba(56,189,248,0.14)] group">
                      <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/[0.06] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                        <Image
                          src={skill.icon}
                          alt=""
                          aria-hidden="true"
                          width={28}
                          height={28}
                          className={`w-7 h-7 object-contain ${
                            skill.invert ? 'invert brightness-110' : ''
                          }`}
                        />
                      </div>
                      <span className="text-sm font-medium text-on-surface leading-tight">
                        {skill.name}
                      </span>
                    </div>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          ))}
        </div>
      </GlowCard>
    </section>
  );
};

export default Skills;
