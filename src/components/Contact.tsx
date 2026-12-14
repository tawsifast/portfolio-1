'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2Icon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  PhoneIcon,
} from '@/components/colorful-icons';
import { toast } from 'sonner';
import GlowCard from '@/components/ui/GlowCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { EASE_ENTRANCE } from '@/lib/motion';

interface FormData {
  name: string;
  email: string;
  projectType: string;
  message: string;
  honeypot: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const Contact = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    projectType: '',
    message: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Enter your name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Enter a valid email address (for example, you@example.com).';
    }
    if (!formData.message.trim()) {
      nextErrors.message = 'Add a short message about your project or role.';
    }
    return nextErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setFeedbackMessage('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setFeedbackMessage('Check the highlighted fields and try again.');
      return;
    }

    setErrors({});
    setStatus('loading');
    setFeedbackMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Could not send message. Please try again.');
      }

      setStatus('success');
      setFeedbackMessage("Message sent. I'll reply to your email soon.");
      toast.success("Message sent. I'll get back to you soon.");
      setFormData({ name: '', email: '', projectType: '', message: '', honeypot: '' });
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Something went wrong. Please try again.';
      setStatus('error');
      setFeedbackMessage(message);
      toast.error(message);
    }
  };

  return (
    <section
      className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto scroll-mt-28 py-4"
      id="contact"
    >
      <GlowCard className="bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 sm:p-10 md:p-14 flex flex-col items-center space-y-8 shadow-none">
        <div className="text-center space-y-3 max-w-2xl z-10">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_ENTRANCE }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold text-on-surface"
          >
            Let&apos;s Work <span className="gradient-text">Together</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5, ease: EASE_ENTRANCE }}
            viewport={{ once: true }}
            className="text-on-surface-variant text-base leading-relaxed"
          >
            Open to full-time roles, internships, and freelance projects. Share a few details
            about what you&apos;re building and I&apos;ll follow up directly.
          </motion.p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="w-full max-w-3xl flex flex-col gap-5 z-10"
        >
          <input
            type="text"
            name="honeypot"
            value={formData.honeypot}
            onChange={handleChange}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-xs font-medium text-on-surface-variant">
                Name *
              </Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
                placeholder="Your full name"
                type="text"
                className="h-11 px-4 rounded-xl bg-white/[0.04] border-white/15 text-on-surface placeholder:text-outline/75 focus:bg-white/[0.08]"
              />
              {errors.name && (
                <p id="name-error" className="text-xs text-rose-300">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs font-medium text-on-surface-variant">
                Email *
              </Label>
              <Input
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                placeholder="you@example.com"
                type="email"
                className="h-11 px-4 rounded-xl bg-white/[0.04] border-white/15 text-on-surface placeholder:text-outline/75 focus:bg-white/[0.08]"
              />
              {errors.email && (
                <p id="email-error" className="text-xs text-rose-300">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="projectType" className="text-xs font-medium text-on-surface-variant">
              Project or Inquiry Type
            </Label>
            <Input
              id="projectType"
              name="projectType"
              value={formData.projectType}
              onChange={handleChange}
              placeholder="e.g., Full-time role, Web application, Freelance build"
              type="text"
              className="h-11 px-4 rounded-xl bg-white/[0.04] border-white/15 text-on-surface placeholder:text-outline/75 focus:bg-white/[0.08]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="text-xs font-medium text-on-surface-variant">
              Message *
            </Label>
            <Textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'message-error' : undefined}
              placeholder="Tell me about your project, timeline, or opportunity..."
              rows={4}
              className="min-h-28 px-4 py-3 rounded-xl bg-white/[0.04] border-white/15 text-on-surface placeholder:text-outline/75 focus:bg-white/[0.08]"
            />
            {errors.message && (
              <p id="message-error" className="text-xs text-rose-300">
                {errors.message}
              </p>
            )}
          </div>

          {feedbackMessage && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-xl px-4 py-3 text-sm flex items-center gap-2.5 border ${
                status === 'success'
                  ? 'bg-emerald-500/10 border-emerald-400/30 text-emerald-200'
                  : 'bg-rose-500/10 border-rose-400/30 text-rose-200'
              }`}
            >
              {status === 'success' && <CheckCircle2Icon className="w-4 h-4 shrink-0" />}
              <span>{feedbackMessage}</span>
            </div>
          )}

          <Button
            type="submit"
            disabled={status === 'loading'}
            className="electric-blue-btn h-12 px-8 rounded-xl font-semibold text-sm disabled:opacity-60 disabled:cursor-not-allowed w-full sm:w-auto sm:self-end inline-flex items-center justify-center gap-2"
          >
            {status === 'loading' ? 'Sending...' : 'Send Message'}
            {status !== 'loading' && <MessageCircleIcon className="w-4 h-4" />}
          </Button>
        </form>

        <Separator className="bg-white/10 z-10" />

        <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-8 text-on-surface-variant text-sm justify-center z-10">
          <a
            href="tel:+8801403794140"
            className="flex items-center gap-2.5 hover:text-primary transition-colors"
          >
            <PhoneIcon className="w-4 h-4 shrink-0" />
            <span>+88 01403794140</span>
          </a>
          <div className="flex items-center gap-2.5">
            <MapPinIcon className="w-4 h-4 shrink-0" />
            <span>Chawkbazar, Chattogram, Bangladesh</span>
          </div>
          <a
            href="mailto:tawsifislam0070@gmail.com"
            className="flex items-center gap-2.5 hover:text-primary transition-colors"
          >
            <MailIcon className="w-4 h-4 shrink-0" />
            <span>tawsifislam0070@gmail.com</span>
          </a>
        </div>
      </GlowCard>
    </section>
  );
};

export default Contact;
