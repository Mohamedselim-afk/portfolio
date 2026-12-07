'use client';

import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { Container } from '@/components/ui';
import { siteConfig } from '@/data/siteConfig';

export function ContactCTA() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Hi Mohamed,\n\n${formData.message}\n\nFrom: ${formData.name}\nEmail: ${formData.email}`
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setStatus('sent');
  };

  return (
    <section className="py-16 sm:py-24 border-t border-stone-200/60 dark:border-white/5 relative overflow-hidden">
      <Container>
        {/* Contact Banner matching Image 4 */}
        <div className="relative rounded-3xl overflow-hidden border border-stone-200 dark:border-white/10 bg-white/80 dark:bg-[#0c0c11] p-5 sm:p-12 lg:p-16 shadow-2xl">
          {/* Wave line artwork background */}
          <div className="absolute inset-0 bg-wave-pattern opacity-60 dark:opacity-40 pointer-events-none" />

          {/* Radial soft purple aura */}
          <div className="absolute -bottom-10 -left-10 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Headline */}
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                <span className="text-stone-900 dark:text-white">Bringing your ideas to life.</span>
                <br />
                <span className="text-gradient-purple">
                  Let&apos;s turn your vision into reality
                </span>
              </h2>

              <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300 leading-relaxed max-w-md">
                Have a project in mind or just want to chat? Let&apos;s connect and explore how we can engineer something impactful together.
              </p>

              <div className="pt-2 text-xs text-stone-500 space-y-1">
                <p>Direct Email: <a href={`mailto:${siteConfig.email}`} className="font-semibold text-purple-600 dark:text-purple-400 hover:underline">{siteConfig.email}</a></p>
                <p>Phone (EG): <span className="font-medium text-stone-700 dark:text-stone-300">+20 102 731 6003</span> &middot; (KSA): <span className="font-medium text-stone-700 dark:text-stone-300">+966 564 055 712</span></p>
              </div>
            </div>

            {/* Right Contact Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-stone-200 dark:border-white/10 bg-stone-50/90 dark:bg-[#14141c]/90 backdrop-blur-xl p-6 sm:p-8 shadow-xl">
                {status === 'sent' && (
                  <div className="mb-4 p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-700 dark:text-purple-300 text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Your mail client has been opened. Thank you!</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-medium text-stone-700 dark:text-stone-300">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your Name"
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-200 dark:border-white/10 bg-white dark:bg-black/40 text-stone-900 dark:text-white placeholder:text-stone-400 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-medium text-stone-700 dark:text-stone-300">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="contact@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-200 dark:border-white/10 bg-white dark:bg-black/40 text-stone-900 dark:text-white placeholder:text-stone-400 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-medium text-stone-700 dark:text-stone-300">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Your message here..."
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-200 dark:border-white/10 bg-white dark:bg-black/40 text-stone-900 dark:text-white placeholder:text-stone-400 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors resize-y"
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs font-semibold bg-stone-900 dark:bg-white text-white dark:text-stone-950 hover:bg-stone-800 dark:hover:bg-stone-200 hover:scale-102 active:scale-98 transition-all shadow-md"
                    >
                      <span>Send Message</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
