import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Flag,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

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
    <section id="contact" className="relative z-10 py-20 pb-28 sm:py-28 sm:pb-36">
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
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-3 text-sm text-[var(--text)] placeholder-[var(--muted)] transition-colors focus:border-[var(--teal)] focus:outline-none"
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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-3 text-sm text-[var(--text)] placeholder-[var(--muted)] transition-colors focus:border-[var(--teal)] focus:outline-none"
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
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="AI project collaboration or full-stack opportunity"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-3 text-sm text-[var(--text)] placeholder-[var(--muted)] transition-colors focus:border-[var(--teal)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-bold text-[var(--text)]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the idea, project scope, or collaboration you have in mind..."
                    className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-3 text-sm text-[var(--text)] placeholder-[var(--muted)] transition-colors focus:border-[var(--teal)] focus:outline-none"
                  />
                </div>

                {feedback && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs leading-relaxed text-[var(--text)]"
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
                    className="btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm disabled:opacity-60"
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

              <div className="mt-6 grid gap-2.5 border-t border-[var(--border)] pt-5 sm:grid-cols-3">
                <a
                  href={`mailto:${links.email}`}
                  className="alpine-chip flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors hover:border-[var(--teal)]"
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
              </div>
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:flex lg:items-end lg:justify-end lg:pt-28">
            <div className="alpine-panel inline-flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-[var(--text)]">
              <Flag className="h-4 w-4 text-[var(--apricot)]" />
              <span>Summit · Karakoram Range</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
