'use client';

import React from 'react';
import {
  CheckCircle2Icon,
  MapPinIcon,
  SchoolIcon,
  StarIcon,
} from '@/components/colorful-icons';
import GlowCard from '@/components/ui/GlowCard';
import { Badge } from '@/components/ui/badge';

const coursework = [
  'Calculus & Real Analysis',
  'Linear & Abstract Algebra',
  'Differential Equations',
  'Numerical Methods',
];

const Education = () => {
  return (
    <section
      className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto scroll-mt-28 space-y-8"
      id="education"
    >
      <div className="text-center space-y-3">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-on-surface">
          Education &amp; <span className="gradient-text">Training</span>
        </h2>
        <p className="text-on-surface-variant text-base md:text-lg max-w-2xl mx-auto">
          Academic grounding in mathematics paired with hands-on full-stack software development.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Academic Degree */}
        <GlowCard className="lg:col-span-7 bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-[2rem] p-7 sm:p-9 space-y-6 shadow-none">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
                <SchoolIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-on-surface">
                  B.Sc (Honours) in Mathematics
                </h3>
                <p className="text-sm text-on-surface-variant flex items-center gap-1.5 mt-0.5">
                  <MapPinIcon className="w-3.5 h-3.5 shrink-0" />
                  Govt. City College, Chattogram
                </p>
              </div>
            </div>
            <Badge
              variant="outline"
              className="border-primary/30 bg-primary/10 text-primary font-medium"
            >
              2nd Year (Running)
            </Badge>
          </div>

          <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
            Studying core mathematics to strengthen analytical reasoning, structured problem
            solving, and algorithmic thinking — foundations that directly carry over to database
            design, state modeling, and debugging complex software systems.
          </p>

          <div className="pt-2 border-t border-white/10 space-y-3">
            <p className="text-xs font-medium text-outline">Relevant Coursework</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {coursework.map((subject) => (
                <li
                  key={subject}
                  className="flex items-center gap-2.5 text-sm text-on-surface-variant"
                >
                  <CheckCircle2Icon className="w-4 h-4 shrink-0" />
                  <span>{subject}</span>
                </li>
              ))}
            </ul>
          </div>
        </GlowCard>

        {/* Certification */}
        <GlowCard className="lg:col-span-5 bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-[2rem] p-7 sm:p-9 flex flex-col justify-between gap-6 shadow-none">
          <div className="space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
                <StarIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-on-surface">
                  AI-Powered Web Development
                </h3>
                <p className="text-sm text-on-surface-variant mt-0.5">
                  Programming Hero
                </p>
              </div>
            </div>

            <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
              Intensive full-stack program covering modern React, Next.js, TypeScript, Node.js,
              Express.js, MongoDB, authentication, deployment workflows, and AI-assisted
              engineering.
            </p>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-wrap gap-2">
            <Badge variant="outline" className="border-white/15 bg-white/[0.04] text-on-surface-variant font-normal">
              Batch 13
            </Badge>
            <Badge variant="outline" className="border-white/15 bg-white/[0.04] text-on-surface-variant font-normal">
              Level 1
            </Badge>
            <Badge variant="outline" className="border-white/15 bg-white/[0.04] text-on-surface-variant font-normal">
              EJP &amp; SCIC
            </Badge>
          </div>
        </GlowCard>
      </div>
    </section>
  );
};

export default Education;
