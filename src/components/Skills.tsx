'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, Variants } from 'framer-motion';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlowCard from '@/components/ui/GlowCard';
import { Progress } from '@/components/ui/progress';
import { EASE_ENTRANCE, prefersReducedMotion } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

interface SkillItem {
  name: string;
  icon: string;
  level: number;
}

interface SkillCategory {
  title: string;
  description: string;
  skills: SkillItem[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    description: 'Accessible, responsive interfaces and component architecture.',
    skills: [
      { name: 'HTML5', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg', level: 98 },
      { name: 'CSS3', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg', level: 95 },
      { name: 'Tailwind CSS', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg', level: 95 },
      { name: 'JavaScript (ES6+)', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg', level: 92 },
      { name: 'TypeScript', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg', level: 85 },
      { name: 'React', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg', level: 90 },
      { name: 'Next.js', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg', level: 90 },
    ],
  },
  {
    title: 'Backend & APIs',
    description: 'RESTful services, middleware, and business logic.',
    skills: [
      { name: 'Node.js', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg', level: 85 },
      { name: 'Express.js', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original.svg', level: 85 },
    ],
  },
  {
    title: 'Databases & Auth',
    description: 'Relational and document modeling, ORM workflows, and sessions.',
    skills: [
      { name: 'MongoDB', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg', level: 80 },
      { name: 'PostgreSQL', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg', level: 80 },
      { name: 'Prisma', icon: '/prisma.svg', level: 80 },
    ],
  },
  {
    title: 'Tooling & Design',
    description: 'Version control, UI prototyping, and collaboration.',
    skills: [
      { name: 'Git', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg', level: 88 },
      { name: 'Figma', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/figma/figma-original.svg', level: 80 },
    ],
  },
];

const SkillBar = ({ level }: { level: number }) => {
  const barRef = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      const id = requestAnimationFrame(() => setValue(level));
      return () => cancelAnimationFrame(id);
    }

    const proxy = { v: 0 };
    const tween = gsap.to(proxy, {
      v: level,
      duration: 1.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: barRef.current,
        start: 'top 95%',
      },
      onUpdate: () => setValue(proxy.v),
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [level]);

  return (
    <div ref={barRef} className="w-full space-y-1.5">
      <div className="flex justify-between text-[11px] text-outline">
        <span>Proficiency</span>
        <span className="text-on-surface-variant font-medium">{level}%</span>
      </div>
      <Progress
        value={value}
        aria-label={`Skill proficiency ${level}%`}
        className="bg-surface-container-highest h-1.5 rounded-full"
      />
    </div>
  );
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: EASE_ENTRANCE,
    },
  },
};

const Skills = () => {
  return (
    <section
      className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto scroll-mt-28"
      id="skills"
    >
      <GlowCard className="glass-card rounded-[2rem] p-8 sm:p-10 md:p-14 flex flex-col gap-10 relative overflow-hidden border border-white/10 shadow-none bg-transparent">
        <div className="orbital-glow" aria-hidden="true" />

        <motion.div
          className="text-center space-y-3 z-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: EASE_ENTRANCE }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-on-surface">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-on-surface-variant text-base md:text-lg max-w-2xl mx-auto">
            Organized by layer — from UI engineering and APIs to database modeling and tooling.
          </p>
        </motion.div>

        <div className="space-y-8 z-10">
          {skillCategories.map((category) => (
            <div key={category.title} className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 border-b border-white/10 pb-2.5">
                <h3 className="text-lg font-semibold text-on-surface">{category.title}</h3>
                <p className="text-xs sm:text-sm text-outline">{category.description}</p>
              </div>

              <motion.div
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                transition={{ staggerChildren: 0.04 }}
              >
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    variants={cardVariants}
                    className="rounded-xl bg-white/[0.04] border border-white/10 p-4 flex flex-col items-center text-center gap-3 hover:border-primary/45 hover:bg-white/[0.06] hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(56,189,248,0.12)] transition-all duration-200 group"
                  >
                    <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-white/[0.06] p-2.5 group-hover:scale-110 transition-transform duration-200">
                      <Image
                        src={skill.icon}
                        alt={skill.name}
                        width={28}
                        height={28}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <p className="text-on-surface font-medium text-sm leading-tight">
                      {skill.name}
                    </p>
                    <SkillBar level={skill.level} />
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>

        <p className="text-xs text-outline text-center z-10">
          Also experienced with Better Auth, JWT, Stripe, Cloudinary, shadcn/ui, Framer Motion, and Vercel deployments.
        </p>
      </GlowCard>
    </section>
  );
};

export default Skills;
