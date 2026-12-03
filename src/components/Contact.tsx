"use client";

import React, { useState, memo, useEffect, useRef } from "react";
import { ArrowRight, CheckCircle, Loader2, Copy, Check, AlertCircle, ArrowUpRight } from "lucide-react";

const FIELD_CLASS =
  "w-full rounded-xl border-2 border-ink/60 bg-white px-4 py-3 text-ink placeholder:text-ink/65 transition-colors focus-visible:border-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink/20";

const LABEL_CLASS = "mb-2 block text-sm font-bold";

const socialLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/mohammadraihanrabbani/" },
  { name: "GitHub", href: "https://github.com/rab781" },
  { name: "Instagram", href: "https://www.instagram.com/rrab.1/" },
];

function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [modifierKey, setModifierKey] = useState('Ctrl');
  const [isMac, setIsMac] = useState(false);
  const textareaRef = useRef<{ resetCount: () => void }>(null);
  const timeoutRef = useRef<NodeJS.Timeout>(null);
  const isMounted = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    isMounted.current = true;

    let detectedIsMac = false;
    if (typeof navigator !== 'undefined') {
      detectedIsMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
    }
    setIsMac(detectedIsMac);
    setModifierKey(detectedIsMac ? '⌘' : 'Ctrl');

    return () => {
      isMounted.current = false;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText("raihanrabbani199@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      website: formData.get("website"),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!isMounted.current) return;

      if (response.ok) {
        formRef.current?.reset();
        if (textareaRef.current) {
          textareaRef.current.resetCount();
        }
        setSubmitStatus('success');
      } else {
        try {
          const payload = await response.json();
          if (payload?.error && typeof payload.error === 'string') {
            setErrorMessage(payload.error);
          }
        } catch {
          // Ignore invalid JSON error bodies
        }
        setSubmitStatus('error');
      }
    } catch (error) {
      if (!isMounted.current) return;
      console.error("Error submitting form:", error);
      setSubmitStatus('error');
    } finally {
      if (isMounted.current) {
        setIsSubmitting(false);
        timeoutRef.current = setTimeout(() => {
          if (isMounted.current) {
            setSubmitStatus('idle');
          }
        }, 5000);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    if (
      e.key === 'Enter' &&
      ((isMac && e.metaKey) || (!isMac && e.ctrlKey))
    ) {
      e.preventDefault();
      formRef.current?.requestSubmit();
    }
  };

  return (
    <section className="section-inner">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Contact Info */}
        <div className="min-w-0 lg:col-span-6">
          <h2 className="reveal-title text-[length:clamp(4rem,1.5rem+8vw,8.5rem)] font-extrabold leading-[0.88] tracking-[-0.035em]">
            <span className="block">Let&apos;s</span>{" "}
            <span className="block">connect</span>
          </h2>
          {/* Wave that echoes the ground line under the hero; it draws in from the left on scroll */}
          <svg
            viewBox="0 0 320 24"
            preserveAspectRatio="none"
            className="wipe-in mt-3 h-5 w-[15rem] sm:h-6 sm:w-[24rem]"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M6 16C46 2 86 2 126 12s80 10 120-2c26-8 52-6 68 2" stroke="#2FA866" strokeWidth="10" strokeLinecap="round" fill="none" />
          </svg>
          <p className="section-lead">
            Open for AI Engineer internship opportunities, Computer Vision collaborations, or data engineering projects.
          </p>

          <dl className="reveal mt-12 space-y-8">
            <div>
              <dt className="font-semibold">Email</dt>
              <dd className="mt-1 flex items-center gap-3">
                <a href="mailto:raihanrabbani199@gmail.com" className="min-w-0 rounded-lg font-display text-xl font-extrabold underline decoration-2 underline-offset-4 [overflow-wrap:anywhere] hover:decoration-4 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink sm:text-3xl">
                  {/* Narrow screens wrap before the @ instead of mid-word */}
                  raihanrabbani199<wbr />@gmail.com
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy email address"
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-paper transition-[background-color,scale] duration-300 ease-pop hover:scale-110 hover:bg-white active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink"
                  title="Copy to clipboard"
                >
                  {copied ? <Check className="anim-pop-in h-5 w-5" aria-hidden="true" /> : <Copy className="h-5 w-5" aria-hidden="true" />}
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? "Email copied to clipboard" : ""}
                </span>
              </dd>
            </div>

            <div>
              <dt className="font-semibold">Location</dt>
              <dd className="mt-1 font-display text-xl font-extrabold sm:text-3xl">
                Jember / Bondowoso, Indonesia
              </dd>
            </div>
          </dl>
        </div>

        {/* Form */}
        <div className="reveal min-w-0 self-start rounded-[2rem] bg-paper p-6 [--i:1] sm:p-10 lg:col-span-6">
          <form ref={formRef} onSubmit={handleSubmit} onKeyDown={handleKeyDown} className="space-y-6">
            {/* Honeypot field for spam protection */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                type="text"
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label htmlFor="name" className={LABEL_CLASS}>
                  Name <span className="text-rust" aria-hidden="true">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  required
                  aria-required="true"
                  maxLength={100}
                  className={FIELD_CLASS}
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className={LABEL_CLASS}>
                  Email <span className="text-rust" aria-hidden="true">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  required
                  aria-required="true"
                  maxLength={255}
                  className={FIELD_CLASS}
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className={LABEL_CLASS}>
                Subject <span className="text-rust" aria-hidden="true">*</span>
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                aria-required="true"
                maxLength={200}
                className={FIELD_CLASS}
                placeholder="AI Engineer Internship Inquiry"
              />
            </div>

            <TextareaWithCounter ref={textareaRef} />

            <button
              type="submit"
              disabled={isSubmitting}
              aria-keyshortcuts={`${modifierKey === '⌘' ? 'Meta' : 'Control'}+Enter`}
              aria-describedby="submit-shortcut-hint"
              className={`btn group w-full justify-between bg-ink py-3 pl-6 pr-3 text-paper hover:bg-black ${isSubmitting ? 'cursor-not-allowed opacity-70' : ''}`}
            >
              {isSubmitting ? (
                <span className="flex min-h-9 items-center">
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" aria-hidden="true" />
                  Sending...
                </span>
              ) : (
                <>
                  <span>Send message</span>
                  <span className="flex items-center gap-3">
                    {/* Keyboard Shortcut Hint */}
                    <span id="submit-shortcut-hint" className="hidden items-center rounded border border-paper/30 px-2 py-0.5 text-xs font-medium opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:flex" aria-hidden="true">
                      <span>{modifierKey}</span>
                      <span className="mx-0.5">+</span>
                      <span>Enter</span>
                    </span>
                    <span className="btn-icon bg-sun text-ink">
                      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </span>
                </>
              )}
            </button>

            {submitStatus === 'success' && (
              <div
                role="status"
                aria-live="polite"
                className="anim-pop-in mt-4 flex items-center rounded-xl bg-leaf p-4 font-semibold"
              >
                <CheckCircle className="mr-2 h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Message sent successfully! I&apos;ll get back to you soon.</span>
              </div>
            )}

            {submitStatus === 'error' && (
              <div
                role="alert"
                aria-live="assertive"
                className="anim-pop-in mt-4 flex items-start rounded-xl border-2 border-rust bg-white p-4"
              >
                <AlertCircle className="mr-3 mt-0.5 h-5 w-5 shrink-0 text-rust" aria-hidden="true" />
                <div className="flex min-w-0 flex-col">
                  <span className="font-semibold">
                    {errorMessage || 'Something went wrong.'}
                  </span>
                  <span className="mt-1 text-sm">
                    Please try again or email me directly at{' '}
                    <a href="mailto:raihanrabbani199@gmail.com" className="break-all rounded-sm font-bold underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink">
                      raihanrabbani199@gmail.com
                    </a>
                  </span>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Footer: the extra padding keeps links clear of the scroll-to-top button */}
      <footer className="mt-20 flex flex-col items-center justify-between gap-4 border-t-2 border-ink/20 pb-14 pt-8 text-center text-sm font-semibold md:flex-row md:pb-0 md:pr-14 md:text-left">
        <p>© 2026 Mohammad Raihan Rabbani. All rights reserved.</p>
        <div className="flex gap-6">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit my ${link.name} profile (opens in a new tab)`}
              className="group -mx-1 -my-1 inline-flex items-center gap-1 rounded-sm px-1 py-1 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <span>{link.name}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </footer>
    </section>
  );
}

const TextareaWithCounter = memo(React.forwardRef<{ resetCount: () => void }>((props, ref) => {
  const [messageLength, setMessageLength] = useState(0);

  React.useImperativeHandle(ref, () => ({
    resetCount: () => setMessageLength(0)
  }));
  TextareaWithCounter.displayName = "TextareaWithCounter";

  return (
    <div>
      <div className="mb-2 flex items-end justify-between">
        <label htmlFor="message" className="block text-sm font-bold">
          Message <span className="text-rust" aria-hidden="true">*</span>
        </label>
        <span className={`text-xs ${messageLength > 4800 ? 'font-bold text-rust' : 'text-ink/70'}`} aria-live="polite">
          {messageLength}/5000
        </span>
      </div>
      <textarea
        id="message"
        name="message"
        required
        aria-required="true"
        maxLength={5000}
        onChange={(e) => setMessageLength(e.target.value.length)}
        rows={4}
        className={`${FIELD_CLASS} resize-none`}
        placeholder="Tell me about your project or internship role..."
      />
    </div>
  );
}));

export default memo(Contact);
