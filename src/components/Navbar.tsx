'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MenuIcon } from '@/components/colorful-icons';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetClose,
} from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';

const navLinks = [
  { name: 'Home', id: 'hero', href: '/#hero' },
  { name: 'About', id: 'about', href: '/#about' },
  { name: 'Skills', id: 'skills', href: '/#skills' },
  { name: 'Education', id: 'education', href: '/#education' },
  { name: 'Projects', id: 'projects', href: '/#projects' },
  { name: 'Contact', id: 'contact', href: '/#contact' },
];

const Navbar = () => {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (pathname !== '/') {
      return;
    }

    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const effectiveActive = pathname.startsWith('/projects') ? 'projects' : activeSection;

  return (
    <header
      className={`w-full sticky top-0 z-50 border-b transition-colors duration-300 ${
        isScrolled
          ? 'bg-background-custom/90 backdrop-blur-xl border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'bg-background-custom/60 backdrop-blur-md border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 h-20 flex items-center justify-between gap-4">
        {/* Left: Profile Avatar & Brand */}
        <Link
          href="/#hero"
          className="flex items-center gap-3 rounded-full pr-2 transition-opacity hover:opacity-90"
        >
          <Avatar className="w-10 h-10 border-2 border-primary/50 profile-glow">
            <AvatarImage src="/userImage.png" alt="Tawsiful Islam" />
            <AvatarFallback className="bg-primary/10 text-primary font-bold">T</AvatarFallback>
          </Avatar>
          <span className="font-bold text-on-surface tracking-tight hidden sm:inline">
            Tawsif<span className="text-primary">.</span>
          </span>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/10 rounded-full p-1"
        >
          {navLinks.map((link) => {
            const isActive = effectiveActive === link.id;
            return (
              <Link
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setActiveSection(link.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'bg-primary/15 text-primary border border-primary/30'
                    : 'text-on-surface-variant hover:text-white border border-transparent'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          <Button
            asChild
            className="hidden md:inline-flex electric-blue-btn font-semibold px-5 h-10 rounded-full text-sm"
          >
            <Link href="/#contact">Hire me</Link>
          </Button>

          {/* Mobile Menu (Sheet) */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-white hover:bg-white/10 hover:text-white"
                aria-label="Toggle mobile menu"
              >
                <MenuIcon className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="bg-background-custom/95 backdrop-blur-xl border-white/10 w-72"
            >
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex flex-col space-y-2 pt-10">
                {navLinks.map((link) => {
                  const isActive = effectiveActive === link.id;
                  return (
                    <SheetClose key={link.id} asChild>
                      <Link
                        href={link.href}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => setActiveSection(link.id)}
                        className={`text-base font-medium py-2.5 px-4 rounded-xl transition-colors ${
                          isActive
                            ? 'bg-primary/15 text-primary border border-primary/30'
                            : 'text-on-surface-variant hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {link.name}
                      </Link>
                    </SheetClose>
                  );
                })}
              </div>
              <Separator className="bg-white/10 my-5" />
              <SheetClose asChild>
                <Button
                  asChild
                  className="electric-blue-btn font-semibold px-6 h-11 rounded-xl text-center w-full"
                >
                  <Link href="/#contact">Hire me</Link>
                </Button>
              </SheetClose>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
