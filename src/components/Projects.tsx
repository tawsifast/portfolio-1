'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import GlowCard from './ui/GlowCard';
import { EASE_ENTRANCE } from '@/lib/motion';

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: EASE_ENTRANCE,
    },
  }),
};

const Projects = () => {
  return (
    <section
      className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto scroll-mt-28 space-y-10"
      id="projects"
    >
      <div className="text-center space-y-3 relative">
        <div className="orbital-glow" aria-hidden="true" />
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-on-surface relative">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="text-on-surface-variant text-base md:text-lg max-w-2xl mx-auto relative">
          Full-stack case studies featuring authentication, payments, real-time workflows, and role-based dashboards.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="h-full"
          >
            <GlowCard className="project-card rounded-2xl p-5 flex flex-col h-full border border-white/10 shadow-none bg-transparent group">
              <ProjectCard project={project} />
            </GlowCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
