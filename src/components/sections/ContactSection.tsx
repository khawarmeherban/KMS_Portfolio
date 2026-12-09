/**
 * Section 6 (Contact): Hardened contact form supporting Formspree/Web3Forms API endpoints
 * with CRLF sanitization, email validation, length limits, honeypot, submit cooldown,
 * 10s AbortController timeout, and a safe length-bounded mailto: fallback.
 */
import { useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Facebook,
  Flag,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';
import { useReveal } from '../../hooks/useReveal';
import { useTilt3D } from '../../hooks/useTilt3D';
import { SectionHeading } from '../ui/SectionHeading';

type FormStatus = 'idle' | 'submitting' | 'success' | 'mailto_opened' | 'error';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const COOLDOWN_MS = 5000;
const FETCH_TIMEOUT_MS = 10000;

function stripHeaderChars(value: string): string {
  return value.replace(/[\r\n\0]+/g, ' ').trim();
}

export function ContactSection() {
  const { contact, links } = PORTFOLIO_CONFIG;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedback, setFeedback] = useState('');
  const lastSubmitRef = useRef<number>(0);

  const reveal = useReveal<HTMLElement>();
  const summitCardTilt = useTilt3D<HTMLDivElement>({ maxTilt: 5, scale: 1.015 });

  const hasEndpoint = Boolean(contact.endpoint);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Silent abort if honeypot field is filled by automated bots
    if (botcheck.trim()) {
      setStatus('success');
      setFeedback('Your message has been delivered. Thank you for reaching out!');
      return;
    }

    const now = Date.now();
    if (now - lastSubmitRef.current < COOLDOWN_MS) {
      setStatus('error');
      setFeedback('Please wait a few seconds before sending another message.');
      return;
    }

    const cleanName = stripHeaderChars(name).slice(0, 100);
    const cleanEmail = stripHeaderChars(email).slice(0, 254);
    const cleanSubject = stripHeaderChars(subject).slice(0, 150);
    const cleanMessage = message.replace(/\0/g, '').trim().slice(0, 2000);

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setStatus('error');
      setFeedback('Please complete your name, email address, and message.');
      return;
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    lastSubmitRef.current = now;

    if (hasEndpoint) {
      setStatus('submitting');
      setFeedback('');
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

      try {
        const payload: Record<string, string> = {
          name: cleanName,
          email: cleanEmail,
          subject: cleanSubject || `Portfolio Inquiry from ${cleanName}`,
          message: cleanMessage,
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
          signal: controller.signal,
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
      } finally {
        window.clearTimeout(timeoutId);
      }
      return;
    }

    const mailSubject = encodeURIComponent(
      cleanSubject || `Portfolio Collaboration Inquiry — ${cleanName}`
    );
    const bodyPrefix = `Name: ${cleanName}\nEmail: ${cleanEmail}\n\n`;
    const safeMailMessage = cleanMessage.slice(0, 1200);
    const mailBody = encodeURIComponent(`${bodyPrefix}${safeMailMessage}`);
    const mailtoUrl = `mailto:${links.email}?subject=${mailSubject}&body=${mailBody}`;

    window.location.href = mailtoUrl.slice(0, 1850);
    setStatus('mailto_opened');
    setFeedback(
      `Your default email client has been opened with a pre-filled draft to ${links.email}.`
    );
  };

  return (
    <section
      id="contact"
      ref={reveal.ref}
      className={`reveal relative z-10 py-20 pb-28 sm:py-28 sm:pb-36 ${reveal.visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Summit · Contact"
              title="Let's build something intelligent"
              description={contact.subheading}
            />

            <div data-no-canvas-drag="true" className="alpine-panel rounded-2xl p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Hidden honeypot against automated spam */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-botcheck">Leave this field blank</label>
                  <input
                    id="contact-botcheck"
                    name="botcheck"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={botcheck}
                    onChange={(e) => setBotcheck(e.target.value)}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-bold text-[var(--text)]"
                    >
                      Your name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={100}
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-3 text-sm text-[var(--text)] placeholder-[var(--muted)] transition-colors focus:border-[var(--teal)] focus:ring-2 focus:ring-[var(--teal)]/25 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-bold text-[var(--text)]"
                    >
                      Email address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-3 text-sm text-[var(--text)] placeholder-[var(--muted)] transition-colors focus:border-[var(--teal)] focus:ring-2 focus:ring-[var(--teal)]/25 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-bold text-[var(--text)]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    maxLength={150}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="AI project collaboration or full-stack opportunity"
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-3 text-sm text-[var(--text)] placeholder-[var(--muted)] transition-colors focus:border-[var(--teal)] focus:ring-2 focus:ring-[var(--teal)]/25 focus:outline-none"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold text-[var(--text)]"
                    >
                      Message *
                    </label>
                    <span className="font-mono text-[11px] text-[var(--muted)]">
                      {message.length}/2000
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the idea, project scope, or collaboration you have in mind..."
                    className="w-full resize-none rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-3 text-sm text-[var(--text)] placeholder-[var(--muted)] transition-colors focus:border-[var(--teal)] focus:ring-2 focus:ring-[var(--teal)]/25 focus:outline-none"
                  />
                </div>

                {feedback && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 text-xs leading-relaxed text-[var(--text)]"
                  >
                    {status === 'error' ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--apricot)]" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--teal)]" />
                    )}
                    <span>{feedback}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-primary btn-shimmer inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {status === 'submitting'
                      ? 'Sending...'
                      : hasEndpoint
                        ? 'Send message'
                        : 'Compose email'}
                  </button>

                  <p className="text-xs text-[var(--muted)]">
                    {hasEndpoint ? 'Direct message delivery' : 'Opens your default email client'}
                  </p>
                </div>
              </form>

              <div className="mt-6 grid gap-2.5 border-t border-[var(--border)] pt-5 sm:grid-cols-2 lg:grid-cols-3">
                <a
                  href={`mailto:${links.email}`}
                  className="alpine-chip flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors hover:border-[var(--teal)] sm:col-span-2 lg:col-span-1"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Mail className="h-4 w-4 shrink-0 text-[var(--teal)]" />
                    <span className="truncate">{links.email}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--muted)]" />
                </a>

                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="alpine-chip flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors hover:border-[var(--teal)]"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin className="h-4 w-4 text-[var(--teal)]" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted)]" />
                </a>

                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="alpine-chip flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors hover:border-[var(--teal)]"
                >
                  <span className="flex items-center gap-2">
                    <Github className="h-4 w-4 text-[var(--teal)]" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted)]" />
                </a>

                <a
                  href={links.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="alpine-chip flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors hover:border-[var(--teal)]"
                >
                  <span className="flex items-center gap-2">
                    <Facebook className="h-4 w-4 text-[var(--teal)]" />
                    <span>Facebook</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted)]" />
                </a>

                <a
                  href={links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="alpine-chip flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors hover:border-[var(--teal)]"
                >
                  <span className="flex items-center gap-2">
                    <Instagram className="h-4 w-4 text-[var(--teal)]" />
                    <span>Instagram</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted)]" />
                </a>
              </div>
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:justify-end lg:pt-24">
            <div
              ref={summitCardTilt.ref}
              data-no-canvas-drag="true"
              onMouseMove={summitCardTilt.onMouseMove}
              onMouseLeave={summitCardTilt.onMouseLeave}
              className="alpine-panel tilt-card max-w-xs overflow-hidden rounded-2xl p-5 text-xs"
            >
              <div className="relative z-[3]">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-wider text-[var(--teal)] uppercase">
                    <Flag className="h-3.5 w-3.5 text-[var(--apricot)]" />
                    <span>Summit · Karakoram</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--teal)]/35 bg-[var(--teal)]/12 px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--teal)]">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-pulse-ring absolute inset-0 rounded-full bg-[var(--teal)]" />
                      <span className="relative h-2 w-2 rounded-full bg-[var(--teal)]" />
                    </span>
                    Available
                  </span>
                </div>

                {/* Creative 2D/3D Summit Signal Beacon Visualizer */}
                <div className="relative mx-auto my-4 flex h-32 w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 240 120"
                    className="h-full w-full"
                  >
                    <g className="animate-orbit-slow" style={{ transformOrigin: '120px 60px' }}>
                      <circle
                        cx="120"
                        cy="60"
                        r="48"
                        fill="none"
                        stroke="var(--teal)"
                        strokeOpacity="0.35"
                        strokeWidth="1"
                        strokeDasharray="5 7"
                      />
                      <circle cx="168" cy="60" r="3" fill="var(--teal)" />
                    </g>
                    <g className="animate-orbit-reverse" style={{ transformOrigin: '120px 60px' }}>
                      <circle
                        cx="120"
                        cy="60"
                        r="30"
                        fill="none"
                        stroke="var(--apricot)"
                        strokeOpacity="0.4"
                        strokeWidth="1"
                        strokeDasharray="3 5"
                      />
                      <circle cx="120" cy="30" r="2.5" fill="var(--apricot)" />
                    </g>
                    <path
                      d="M16 98 L68 58 L96 74 L120 44 L148 76 L176 56 L224 98"
                      fill="none"
                      stroke="var(--teal)"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                      strokeDasharray="4 5"
                      className="animate-signal-dash"
                    />
                    <circle cx="120" cy="60" r="14" fill="var(--teal)" fillOpacity="0.14" />
                    <circle cx="120" cy="60" r="5" fill="var(--apricot)" />
                  </svg>
                  <span
                    aria-hidden="true"
                    className="animate-pulse-ring pointer-events-none absolute h-10 w-10 rounded-full border border-[var(--apricot)]/70"
                  />
                </div>

                <p className="mt-3 leading-relaxed text-[var(--muted)]">
                  Open for AI Engineering, Full-Stack roles, STEM/Robotics consulting, and MS
                  Computer Science research collaborations.
                </p>

                <div className="mt-4 space-y-1.5 border-t border-[var(--border)] pt-3 font-mono text-[11px] text-[var(--muted)]">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-[var(--apricot)]" />
                    <span>Rawalpindi, Pakistan</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-[var(--teal)]" />
                    <span>PKT · UTC+5 (Remote Friendly)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
