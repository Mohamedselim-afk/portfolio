import { Metadata } from 'next';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { Container, SectionHeading, GithubIcon, LinkedinIcon } from '@/components/ui';
import { ContactForm } from '@/components/contact/ContactForm';
import { siteConfig } from '@/data/siteConfig';

export const metadata: Metadata = {
  title: 'Contact & Hire',
  description:
    'Get in touch with Mohamed Selim for mobile development, system architecture, or full-time opportunities.',
};

export default function ContactPage() {
  return (
    <div className="py-16 sm:py-24">
      <Container>
        {/* Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <SectionHeading
            title="Let's Discuss Your Next Software Project"
            subtitle="I'm open to full-time roles, long-term contracts, and high-impact engineering opportunities. Feel free to send a message or contact me directly via phone or email."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Form */}
          <div className="lg:col-span-7 rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/60 p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-bold text-stone-900 dark:text-stone-100 tracking-tight mb-2">
              Send an Inquiry
            </h2>
            <p className="text-sm text-stone-500 dark:text-stone-400 mb-6">
              Fill out this form and it will prepare a structured email directly to my primary inbox.
            </p>
            <ContactForm />
          </div>

          {/* Right Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/60 p-6 sm:p-8 shadow-sm space-y-6">
              <h2 className="text-xl font-bold text-stone-900 dark:text-stone-100 tracking-tight">
                Direct Contact Channels
              </h2>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 border border-blue-100 dark:border-blue-900/40">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block">
                      Email
                    </span>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="font-medium text-stone-900 dark:text-stone-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-100 dark:border-emerald-900/40">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block">
                      Egypt Phone / WhatsApp
                    </span>
                    <a
                      href="tel:+201027316003"
                      className="font-medium text-stone-900 dark:text-stone-100 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                    >
                      +20 102 731 6003
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-100 dark:border-emerald-900/40">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block">
                      Saudi Arabia Phone
                    </span>
                    <a
                      href="tel:+966564055712"
                      className="font-medium text-stone-900 dark:text-stone-100 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                    >
                      +966 564 055 712
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0 border border-purple-100 dark:border-purple-900/40">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block">
                      Location & Relocation
                    </span>
                    <span className="font-medium text-stone-900 dark:text-stone-100">
                      Cairo, Egypt &middot; Available for Remote or On-Site in KSA / Gulf
                    </span>
                  </div>
                </li>
              </ul>

              {/* Professional Profiles */}
              <div className="pt-6 border-t border-stone-100 dark:border-stone-800 space-y-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block">
                  Professional Profiles
                </span>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={siteConfig.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-800 text-xs font-medium text-stone-800 dark:text-stone-200 transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub Profile</span>
                  </a>
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-stone-200 dark:border-stone-800 hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:text-blue-600 text-xs font-medium text-stone-800 dark:text-stone-200 transition-colors"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5" />
                    <span>LinkedIn Profile</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Response Time Guarantee */}
            <div className="rounded-2xl border border-stone-200/80 dark:border-stone-800/80 bg-stone-50/50 dark:bg-stone-900/30 p-5 flex items-center gap-3">
              <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
              <p className="text-xs text-stone-600 dark:text-stone-400">
                <span className="font-semibold text-stone-900 dark:text-stone-100">Quick Response: </span>
                I typically respond to inquiries and recruiters within 24 business hours.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
