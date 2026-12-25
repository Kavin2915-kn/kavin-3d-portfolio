import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  Github,
  Info,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import { SectionHeader } from '../components/SectionHeader';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const copyText = async (text: string, setter: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    setter(true);
    window.setTimeout(() => setter(false), 2200);
  };

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim());
    if (!emailOk) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 3) {
      next.subject = 'Please add a short subject.';
    }
    if (values.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setSubmittedNotice(false);
      return;
    }

    const body = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      '',
      form.message.trim(),
    ].join('\n');

    const mailtoUrl = `mailto:${portfolioConfig.contact.email}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(body)}`;

    setSubmittedNotice(true);
    window.location.href = mailtoUrl;
  };

  const buildPlainDraft = () =>
    `To: ${portfolioConfig.contact.email}\nSubject: ${form.subject || '(No subject)'}\nFrom: ${form.name} <${form.email}>\n\n${form.message}`;

  return (
    <section
      id="contact"
      className="relative z-10 border-t border-neutral-200/70 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="Get In Touch"
          title="Let's"
          accent="Connect"
          description="Open to AI/ML internships, collaborative student projects, hackathons, and software engineering opportunities."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Contact Channels */}
          <div className="space-y-4 lg:col-span-5">
            {/* Email Card + Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              className="rounded-3xl border border-neutral-200/90 bg-[#F8F8F8] p-5 transition-colors hover:border-[#C62828]/35"
            >
              <div className="flex items-start justify-between gap-3">
                <a
                  href={portfolioConfig.contact.mailtoHref}
                  className="group flex min-w-0 items-center gap-3.5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#C62828] text-white">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] text-[#666666]">
                      Gmail / Email
                    </p>
                    <p className="mt-0.5 truncate font-display text-sm font-bold text-[#171717] transition-colors group-hover:text-[#C62828] sm:text-[15px]">
                      {portfolioConfig.contact.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => copyText(portfolioConfig.contact.email, setCopiedEmail)}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-3 py-1.5 text-[11px] font-semibold text-[#171717] transition-colors hover:border-[#C62828] hover:text-[#C62828]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C62828]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Phone Card */}
            <motion.a
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ delay: 0.06 }}
              href={portfolioConfig.contact.phoneHref}
              className="group flex items-center gap-3.5 rounded-3xl border border-neutral-200/90 bg-[#F8F8F8] p-5 transition-colors hover:border-[#C62828]/35"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FDF2F2] text-[#C62828] transition-colors group-hover:bg-[#C62828] group-hover:text-white">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] text-[#666666]">
                  Phone
                </p>
                <p className="mt-0.5 font-display text-[15px] font-bold text-[#171717] transition-colors group-hover:text-[#C62828]">
                  +91 {portfolioConfig.contact.phoneDisplay}
                </p>
              </div>
            </motion.a>

            {/* Social Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <a
                href={portfolioConfig.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-3xl border border-neutral-200/90 bg-[#F8F8F8] p-5 transition-colors hover:border-[#C62828]/35"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#171717] shadow-xs transition-colors group-hover:bg-[#C62828] group-hover:text-white">
                  <Github className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-[#171717]">
                    GitHub
                  </p>
                  <p className="truncate text-[11px] text-[#666666]">
                    Kavin2915-kn
                  </p>
                </div>
              </a>

              <a
                href={portfolioConfig.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-3xl border border-neutral-200/90 bg-[#F8F8F8] p-5 transition-colors hover:border-[#C62828]/35"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#171717] shadow-xs transition-colors group-hover:bg-[#C62828] group-hover:text-white">
                  <Linkedin className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-[#171717]">
                    LinkedIn
                  </p>
                  <p className="truncate text-[11px] text-[#666666]">
                    kavin-kn
                  </p>
                </div>
              </a>
            </div>

            {/* Location badge */}
            <div className="flex items-center gap-3 rounded-3xl border border-neutral-200/70 bg-white p-5">
              <MapPin className="h-5 w-5 shrink-0 text-[#C62828]" />
              <p className="text-sm text-[#666666]">
                {portfolioConfig.personal.location}
              </p>
            </div>
          </div>

          {/* Validated Contact Form (honestly drafts via mailto) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            className="rounded-[2rem] border border-neutral-200/90 bg-[#F8F8F8] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-6 flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-bold text-[#171717]">
                  Compose a Message
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#666666]">
                  Validated client-side form that opens a pre-filled draft in your
                  default email client addressed directly to Kavin.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-[#171717]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your name"
                    className={`w-full rounded-2xl border bg-white px-4 py-3 text-sm text-[#171717] placeholder:text-neutral-400 focus:border-[#C62828] focus:outline-none ${
                      errors.name ? 'border-[#E53935]' : 'border-neutral-200'
                    }`}
                  />
                  {errors.name ? (
                    <p className="mt-1 text-[11px] font-medium text-[#C62828]">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-[#171717]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    className={`w-full rounded-2xl border bg-white px-4 py-3 text-sm text-[#171717] placeholder:text-neutral-400 focus:border-[#C62828] focus:outline-none ${
                      errors.email ? 'border-[#E53935]' : 'border-neutral-200'
                    }`}
                  />
                  {errors.email ? (
                    <p className="mt-1 text-[11px] font-medium text-[#C62828]">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold text-[#171717]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, subject: e.target.value }));
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  placeholder="Internship inquiry / Project collaboration"
                  className={`w-full rounded-2xl border bg-white px-4 py-3 text-sm text-[#171717] placeholder:text-neutral-400 focus:border-[#C62828] focus:outline-none ${
                    errors.subject ? 'border-[#E53935]' : 'border-neutral-200'
                  }`}
                />
                {errors.subject ? (
                  <p className="mt-1 text-[11px] font-medium text-[#C62828]">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-[#171717]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Share details about the role, internship, or project..."
                  className={`w-full resize-y rounded-2xl border bg-white px-4 py-3 text-sm text-[#171717] placeholder:text-neutral-400 focus:border-[#C62828] focus:outline-none ${
                    errors.message ? 'border-[#E53935]' : 'border-neutral-200'
                  }`}
                />
                {errors.message ? (
                  <p className="mt-1 text-[11px] font-medium text-[#C62828]">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C62828] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_-12px_rgba(198,40,40,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8E1B1B]"
                >
                  <Send className="h-4 w-4" />
                  Open Email Draft
                </button>

                <button
                  type="button"
                  onClick={() => copyText(buildPlainDraft(), setCopiedDraft)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#171717] transition-colors hover:border-[#C62828] hover:text-[#C62828]"
                >
                  {copiedDraft ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C62828]" />
                      Draft Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Message
                    </>
                  )}
                </button>
              </div>

              {submittedNotice ? (
                <div className="flex items-start gap-2.5 rounded-2xl border border-[#C62828]/25 bg-[#FDF2F2] px-4 py-3 text-xs leading-relaxed text-[#8E1B1B]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C62828]" />
                  <span>
                    Email draft prepared for your mail app. If no email client
                    opened automatically, click <strong>Copy Message</strong> and
                    send it to <strong>{portfolioConfig.contact.email}</strong>.
                  </span>
                </div>
              ) : (
                <p className="flex items-start gap-2 text-[11px] leading-relaxed text-[#666666]">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C62828]" />
                  <span>
                    No backend email service is connected yet, so this form does
                    not silently transmit data — it creates an email draft in
                    your device&apos;s mail client.
                  </span>
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
