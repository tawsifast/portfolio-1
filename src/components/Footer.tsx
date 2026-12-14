import React from 'react';
import Link from 'next/link';
import {
  ChevronUpIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SendIcon,
} from '@/components/colorful-icons';
import { GithubIcon, LinkedinIcon } from '@/components/social-icons';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

const quickLinks = [
  { name: 'Home', href: '/#hero' },
  { name: 'About', href: '/#about' },
  { name: 'Skills', href: '/#skills' },
  { name: 'Education', href: '/#education' },
  { name: 'Projects', href: '/#projects' },
  { name: 'Contact', href: '/#contact' },
];

const engineeringFocus = [
  'Full-Stack Web Applications',
  'REST APIs & Authentication',
  'Database Design (SQL & NoSQL)',
  'Responsive UI Engineering',
];

const Footer = () => {
  return (
    <footer className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto mt-10 mb-10 relative z-10">
      <Card className="glass-card rounded-[2rem] p-8 sm:p-10 md:p-12 border border-white/10 shadow-none bg-transparent">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/#hero" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-container rounded-xl flex items-center justify-center">
                <span className="text-on-primary-fixed font-bold text-lg">TI</span>
              </div>
              <span className="text-xl font-bold text-on-surface tracking-tight">
                Tawsiful <span className="text-primary">Islam</span>
              </span>
            </Link>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Full Stack Developer building reliable web applications with Next.js, TypeScript,
              Node.js, MongoDB, and PostgreSQL.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://github.com/tawsifast"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-2 rounded-lg bg-white/[0.04] border border-white/10 text-on-surface-variant hover:text-primary hover:border-primary/40 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/tawsif-islam"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-2 rounded-lg bg-white/[0.04] border border-white/10 text-on-surface-variant hover:text-primary hover:border-primary/40 transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="text-on-surface font-semibold text-base">Navigation</h4>
            <ul className="space-y-2.5 text-on-surface-variant text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Focus Areas */}
          <div className="space-y-4">
            <h4 className="text-on-surface font-semibold text-base">What I Build</h4>
            <ul className="space-y-2.5 text-on-surface-variant text-sm">
              {engineeringFocus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-on-surface font-semibold text-base">Get in Touch</h4>
            <div className="space-y-3 text-on-surface-variant text-sm">
              <a
                href="tel:+8801403794140"
                className="flex gap-2.5 items-center hover:text-primary transition-colors"
              >
                <PhoneIcon className="w-4 h-4 shrink-0" />
                <span>+88 01403794140</span>
              </a>
              <a
                href="mailto:tawsifislam0070@gmail.com"
                className="flex gap-2.5 items-center hover:text-primary transition-colors break-all"
              >
                <MailIcon className="w-4 h-4 shrink-0" />
                <span>tawsifislam0070@gmail.com</span>
              </a>
              <p className="flex gap-2.5 items-center">
                <MapPinIcon className="w-4 h-4 shrink-0" />
                <span>Chattogram, Bangladesh</span>
              </p>
              <Button
                asChild
                className="electric-blue-btn px-5 h-10 rounded-xl inline-flex items-center gap-2 font-semibold mt-2 text-sm"
              >
                <Link href="/#contact">
                  <SendIcon className="w-4 h-4" />
                  Send a Message
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <Separator className="bg-white/10 mt-10 mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-outline">
          <p>© {new Date().getFullYear()} Tawsiful Islam. Built with Next.js &amp; TypeScript.</p>
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors"
          >
            Back to top
            <ChevronUpIcon className="w-4 h-4" />
          </a>
        </div>
      </Card>
    </footer>
  );
};

export default Footer;
