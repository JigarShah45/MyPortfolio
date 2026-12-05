'use client';

import React, { useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import HorizonGridCanvas from '@/components/canvas/HorizonGridCanvas';
import Reveal3D from '@/components/ui/Reveal3D';
import Tilt3DCard from '@/components/ui/Tilt3DCard';
import {
  CONTACT_CHANNELS,
  FORMSPREE_FORM_ID,
  SOCIAL_LINKS,
  type ContactChannel,
  type SocialLink,
} from '@/data/portfolio';

interface ContactSectionProps {
  copiedKey: string | null;
  onCopy: (value: string, key: string, label: string) => void;
}

const CHANNEL_ICON: Record<ContactChannel['key'], React.ComponentType<{ className?: string }>> = {
  email: Mail,
  phone: Phone,
  location: MapPin,
};
const XIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const SOCIAL_ICON: Record<SocialLink['id'], React.ComponentType<{ className?: string }>> = {
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
    x: XIcon,
  // instagram:({ className }) => <img src="/icons/instagram.svg" alt="Instagram" className={className} />,
};

export default function ContactSection({ copiedKey, onCopy }: ContactSectionProps) {
  const [state, handleSubmit, reset] = useForm(FORMSPREE_FORM_ID);
  const [formKey, setFormKey] = useState(0);

  const handleReset = () => {
    reset();
    setFormKey((k) => k + 1);
  };

  return (
    <section
      id="contact"
      className="relative z-20 scroll-mt-24 py-24 sm:py-32 border-t border-[#CDCBCA]/10 overflow-hidden"
    >
      <HorizonGridCanvas />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal3D>
          <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#D41514] mb-3">
                <Sparkles className="w-4 h-4" />
                05 / Initiate Transmission
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#CDCBCA] tracking-tight">
                Let&apos;s Engineer the Future
              </h2>
            </div>

            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#0d0d0d]/90 border border-[#D41514]/40 backdrop-blur-md self-start md:self-auto">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D41514] opacity-80" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#D41514]" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#CDCBCA]/90">
                Available for Full-Stack Roles &amp; Projects
              </span>
            </div>
          </div>
        </Reveal3D>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Dynamic 3D Contact Channel & Social Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {CONTACT_CHANNELS.map((channel, idx) => {
              const Icon = CHANNEL_ICON[channel.key];
              const isCopied = copiedKey === channel.key;
              return (
                <Reveal3D key={channel.key} delay={idx * 65}>
                  <Tilt3DCard className="p-5" maxTilt={5}>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="p-3 rounded-xl bg-[#121212] border border-[#CDCBCA]/15 text-[#D41514] shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#CDCBCA]/50">
                            {channel.label}
                          </div>
                          {channel.href ? (
                            <a
                              href={channel.href}
                              className="text-sm sm:text-base font-medium text-[#CDCBCA] hover:text-white truncate block mt-0.5 transition-colors"
                            >
                              {channel.value}
                            </a>
                          ) : (
                            <div className="text-sm sm:text-base font-medium text-[#CDCBCA] mt-0.5">
                              {channel.value}
                            </div>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onCopy(channel.value, channel.key, channel.copyLabel)}
                        aria-label={`Copy ${channel.copyLabel}`}
                        className="p-2.5 rounded-xl bg-[#121212] border border-[#CDCBCA]/15 text-[#CDCBCA] hover:border-[#D41514] hover:text-white transition-colors shrink-0"
                      >
                        {isCopied ? (
                          <Check className="w-4 h-4 text-[#D41514]" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </Tilt3DCard>
                </Reveal3D>
              );
            })}

            {/* Social Cards (LinkedIn & GitHub only — Portfolio/Globe removed) */}
            <div className="grid grid-cols-2 gap-4 mt-auto pt-1">
              {SOCIAL_LINKS.map((social, idx) => {
                const Icon = SOCIAL_ICON[social.id];
                return (
                  <Reveal3D key={social.id} delay={210 + idx * 65}>
                    <Tilt3DCard className="p-5 h-full group" maxTilt={6}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col justify-between h-full gap-4"
                      >
                        <div className="flex items-center justify-between">
                          <div className="p-2.5 rounded-xl bg-[#121212] border border-[#CDCBCA]/15 text-[#D41514] group-hover:bg-[#D41514] group-hover:text-white group-hover:border-[#D41514] transition-all">
                            <Icon className="w-5 h-5" />
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#CDCBCA]/40 group-hover:text-[#D41514] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </div>
                        <div>
                          <div className="font-display text-base font-bold text-[#CDCBCA] group-hover:text-white transition-colors">
                            {social.label}
                          </div>
                          <div className="font-mono text-[10px] uppercase tracking-wider text-[#CDCBCA]/50 mt-0.5 truncate">
                            {social.handle}
                          </div>
                        </div>
                      </a>
                    </Tilt3DCard>
                  </Reveal3D>
                );
              })}
            </div>
          </div>

          {/* Right Column: Dynamic 3D Formspree Contact Deck */}
          <Reveal3D delay={120} className="lg:col-span-7">
            <Tilt3DCard className="p-6 sm:p-8 h-full" maxTilt={3}>
              <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[#CDCBCA]/10">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D41514]">
                    Direct Message Console
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#CDCBCA] mt-0.5">
                    Send a Message
                  </h3>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#121212] border border-[#CDCBCA]/15 text-[#CDCBCA]/65">
                  Powered by Formspree
                </span>
              </div>

              {state.succeeded ? (
                <div className="py-12 text-center space-y-4 animate-modalIn my-auto">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-[#D41514]/15 border border-[#D41514]/50 flex items-center justify-center text-[#D41514] shadow-[0_0_30px_rgba(212,21,20,0.4)]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-display text-2xl sm:text-3xl font-bold text-[#CDCBCA]">
                    Transmission Confirmed
                  </h4>
                  <p className="text-sm text-[#CDCBCA]/75 max-w-md mx-auto leading-relaxed">
                    Your message has been delivered directly to Jigar Shah via Formspree. Expect a
                    response shortly.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-4 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#121212] border border-[#CDCBCA]/20 font-mono text-xs uppercase tracking-widest text-[#CDCBCA] hover:border-[#D41514] hover:text-white transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form key={formKey} onSubmit={handleSubmit} className="space-y-5 flex-1 flex flex-col">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="c-name"
                        className="block font-mono text-[11px] uppercase tracking-widest text-[#CDCBCA]/70 mb-2"
                      >
                        Your Name *
                      </label>
                      <input
                        id="c-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Jordan Vance"
                        className="w-full px-4 py-3.5 rounded-xl bg-[#080808] border border-[#CDCBCA]/15 text-sm text-[#CDCBCA] placeholder:text-[#CDCBCA]/30 focus:outline-none focus:border-[#D41514] transition-colors"
                      />
                      <ValidationError
                        prefix="Name"
                        field="name"
                        errors={state.errors}
                        className="mt-1.5 font-mono text-xs text-[#ff7372]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="c-email"
                        className="block font-mono text-[11px] uppercase tracking-widest text-[#CDCBCA]/70 mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="c-email"
                        name="email"
                        type="email"
                        required
                        placeholder="jordan@studio.io"
                        className="w-full px-4 py-3.5 rounded-xl bg-[#080808] border border-[#CDCBCA]/15 text-sm text-[#CDCBCA] placeholder:text-[#CDCBCA]/30 focus:outline-none focus:border-[#D41514] transition-colors"
                      />
                      <ValidationError
                        prefix="Email"
                        field="email"
                        errors={state.errors}
                        className="mt-1.5 font-mono text-xs text-[#ff7372]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="c-subject"
                      className="block font-mono text-[11px] uppercase tracking-widest text-[#CDCBCA]/70 mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="c-subject"
                      name="subject"
                      type="text"
                      placeholder="Full-Stack Role / Freelance Architecture"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#080808] border border-[#CDCBCA]/15 text-sm text-[#CDCBCA] placeholder:text-[#CDCBCA]/30 focus:outline-none focus:border-[#D41514] transition-colors"
                    />
                  </div>

                  <div className="flex-1">
                    <label
                      htmlFor="c-message"
                      className="block font-mono text-[11px] uppercase tracking-widest text-[#CDCBCA]/70 mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="c-message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Share details about the opportunity, project goals, or timeline..."
                      className="w-full px-4 py-3.5 rounded-xl bg-[#080808] border border-[#CDCBCA]/15 text-sm text-[#CDCBCA] placeholder:text-[#CDCBCA]/30 focus:outline-none focus:border-[#D41514] transition-colors resize-none"
                    />
                    <ValidationError
                      prefix="Message"
                      field="message"
                      errors={state.errors}
                      className="mt-1.5 font-mono text-xs text-[#ff7372]"
                    />
                  </div>

                  <ValidationError
                    errors={state.errors}
                    className="p-3.5 rounded-xl bg-[#D41514]/15 border border-[#D41514]/45 font-mono text-xs text-[#ff7372]"
                  />

                  <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={state.submitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-[#D41514] text-white font-mono text-xs uppercase tracking-widest font-semibold hover:bg-[#b81110] disabled:opacity-70 shadow-[0_0_30px_rgba(212,21,20,0.4)] hover:shadow-[0_0_45px_rgba(212,21,20,0.65)] transition-all"
                    >
                      {state.submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Transmitting...
                        </>
                      ) : (
                        <>
                          Transmit Message
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>

                    <span className="font-mono text-[11px] text-[#CDCBCA]/45">
                      Response time: &lt; 24 hrs
                    </span>
                  </div>
                </form>
              )}
            </Tilt3DCard>
          </Reveal3D>
        </div>
      </div>
    </section>
  );
}
