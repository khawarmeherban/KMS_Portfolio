import { lazy, Suspense, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';
import { MagneticButton } from '../ui/MagneticButton';
import { SectionHeading } from '../ui/SectionHeading';

const ContactGlobeScene = lazy(() => import('../three/ContactGlobeScene'));

type FormStatus = 'idle' | 'submitting' | 'success' | 'mailto_opened' | 'error';

export function ContactSection() {
  const { contact, links } = PORTFOLIO_CONFIG;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedback, setFeedback] = useState('');

  const hasEndpoint = Boolean(contact.endpoint);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setFeedback('Please complete your name, email address, and message.');
      return;
    }

    // If a real endpoint (Formspree, Web3Forms, or custom API) is configured, POST directly
    if (hasEndpoint) {
      setStatus('submitting');
      setFeedback('');
      try {
        const payload: Record<string, string> = {
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim() || `Portfolio Inquiry from ${name.trim()}`,
          message: message.trim(),
        };

        if (contact.web3formsAccessKey) {
          payload.access_key = contact.web3formsAccessKey;
        }

        const response = await fetch(contact.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error('Submission failed');
        }

        setStatus('success');
        setFeedback('Your message has been delivered. Thank you for reaching out!');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } catch {
        setStatus('error');
        setFeedback(
          `Unable to reach the configured form endpoint right now. Please email directly at ${links.email}.`
        );
      }
      return;
    }

    // Transparent mailto fallback when no backend endpoint is configured
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Collaboration Inquiry — ${name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${links.email}?subject=${mailSubject}&body=${mailBody}`;
    setStatus('mailto_opened');
    setFeedback(
      `Your default email client has been opened with a pre-filled draft to ${links.email}.`
    );
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="08"
          eyebrow="Contact"
          title={contact.heading}
          description={contact.subheading}
        />

        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left column: 3D Globe + Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="glass-panel flex flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-[#4D8DFF] uppercase">
                Direct Channels
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-[#F5F7FA]">
                Let’s connect & collaborate.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#929BAC]">
                Reach out for AI engineering projects, full-stack web applications, technical
                collaborations, or STEM mentorship initiatives.
              </p>
            </div>

            <div className="my-4 h-56 w-full sm:h-64">
              <Suspense
                fallback={
                  <div className="flex h-full items-center justify-center">
                    <div className="h-40 w-40 rounded-full border border-[#4D8DFF]/25 bg-[#080B12]/50 animate-pulse" />
                  </div>
                }
              >
                <ContactGlobeScene />
              </Suspense>
            </div>

            <div className="space-y-3">
              <a
                href={`mailto:${links.email}`}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#080B12]/70 px-4 py-3.5 text-sm text-[#F5F7FA] transition-colors hover:border-[#4D8DFF]/50"
              >
                <span className="flex items-center gap-3 truncate">
                  <Mail className="h-4 w-4 shrink-0 text-[#4D8DFF]" />
                  <span className="truncate font-mono text-xs sm:text-sm">{links.email}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#929BAC]" />
              </a>

              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#080B12]/70 px-4 py-3.5 text-sm text-[#F5F7FA] transition-colors hover:border-[#4D8DFF]/50"
              >
                <span className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-[#4D8DFF]" />
                  <span>LinkedIn · khawar-shah</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#929BAC]" />
              </a>

              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#080B12]/70 px-4 py-3.5 text-sm text-[#F5F7FA] transition-colors hover:border-[#4D8DFF]/50"
              >
                <span className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-[#8B5CF6]" />
                  <span>GitHub · khawarmeherban</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#929BAC]" />
              </a>
            </div>
          </motion.div>

          {/* Right column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs tracking-wider text-[#929BAC] uppercase"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full rounded-2xl border border-white/10 bg-[#080B12]/80 px-4 py-3.5 text-sm text-[#F5F7FA] placeholder-[#64748B] outline-none transition-colors focus:border-[#4D8DFF]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs tracking-wider text-[#929BAC] uppercase"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-2xl border border-white/10 bg-[#080B12]/80 px-4 py-3.5 text-sm text-[#F5F7FA] placeholder-[#64748B] outline-none transition-colors focus:border-[#4D8DFF]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-xs tracking-wider text-[#929BAC] uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="AI Project Collaboration / Full-Stack Opportunity"
                  className="w-full rounded-2xl border border-white/10 bg-[#080B12]/80 px-4 py-3.5 text-sm text-[#F5F7FA] placeholder-[#64748B] outline-none transition-colors focus:border-[#4D8DFF]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs tracking-wider text-[#929BAC] uppercase"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the idea, project scope, or collaboration you have in mind..."
                  className="w-full resize-none rounded-2xl border border-white/10 bg-[#080B12]/80 px-4 py-3.5 text-sm text-[#F5F7FA] placeholder-[#64748B] outline-none transition-colors focus:border-[#4D8DFF]"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-xs leading-relaxed ${
                    status === 'error'
                      ? 'border-rose-500/35 bg-rose-500/10 text-rose-200'
                      : 'border-[#4D8DFF]/35 bg-[#4D8DFF]/10 text-[#BFD7FF]'
                  }`}
                >
                  {status === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4D8DFF]" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <MagneticButton
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#4D8DFF] to-[#6D6BFF] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-10px_rgba(77,141,255,0.65)] transition-all hover:shadow-[0_16px_42px_-8px_rgba(77,141,255,0.8)] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {status === 'submitting'
                    ? 'Sending...'
                    : hasEndpoint
                      ? 'Send Message'
                      : 'Compose Email'}
                </MagneticButton>

                <p className="font-mono text-[11px] text-[#929BAC]">
                  {hasEndpoint
                    ? 'Direct message delivery'
                    : 'Opens your default email client'}
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
