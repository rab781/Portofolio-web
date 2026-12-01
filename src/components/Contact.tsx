"use client";

import React, { useState, memo, useEffect, useRef } from "react";
import { Mail, MapPin, ArrowRight, CheckCircle, Loader2, Copy, Check, AlertCircle, ArrowUpRight } from "lucide-react";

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
    <div className="max-w-7xl mx-auto px-6 sm:px-12 py-20">
      <div className="grid lg:grid-cols-2 gap-16">
        {/* Contact Info */}
        <div className="min-w-0 space-y-12">
          <div>
            <h2 className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-4">Contact</h2>
            <h3 className="heading-lg text-white mb-6">Let&apos;s start a conversation.</h3>
            <p className="text-lg text-gray-300 leading-relaxed max-w-md">
              Open for AI Engineer internship opportunities, Computer Vision collaborations, or data engineering projects.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-start">
              <Mail className="w-6 h-6 text-[#FF6A1F] mt-1 mr-4" aria-hidden="true" />
              <div className="min-w-0">
                <div className="text-sm text-gray-400 uppercase tracking-wide">Email</div>
                <div className="flex items-center gap-3">
                  <a href="mailto:raihanrabbani199@gmail.com" className="min-w-0 break-all text-base sm:text-xl font-medium text-white hover:text-gray-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA239] rounded-lg px-1 -mx-1">
                    raihanrabbani199@gmail.com
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copy email address"
                    className="text-gray-400 hover:text-white transition-colors p-1 rounded-md hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA239]"
                    title="Copy to clipboard"
                  >
                    {copied ? <Check className="w-5 h-5 text-green-400" aria-hidden="true" /> : <Copy className="w-5 h-5" aria-hidden="true" />}
                  </button>
                  <span className="sr-only" aria-live="polite">
                    {copied ? "Email copied to clipboard" : ""}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-start">
              <MapPin className="w-6 h-6 text-[#FF6A1F] mt-1 mr-4" aria-hidden="true" />
              <div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">Location</div>
                <div className="text-xl font-medium text-white">
                  Jember / Bondowoso, Indonesia
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Form */}
        <div className="min-w-0 bg-white rounded-2xl p-6 sm:p-8 md:p-12 text-[#111111]">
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

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">
                  Name <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  required
                  aria-required="true"
                  maxLength={100}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">
                  Email <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  required
                  aria-required="true"
                  maxLength={255}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-bold text-gray-700 mb-2">
                Subject <span className="text-red-500" aria-hidden="true">*</span>
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                aria-required="true"
                maxLength={200}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all"
                placeholder="AI Engineer Internship Inquiry"
              />
            </div>

            <TextareaWithCounter ref={textareaRef} />

            <button
              type="submit"
              disabled={isSubmitting}
              aria-keyshortcuts={`${modifierKey === '⌘' ? 'Meta' : 'Control'}+Enter`}
              aria-describedby="submit-shortcut-hint"
              className={`w-full bg-[#111111] text-white px-8 py-4 rounded-lg font-bold hover:bg-black transition-all flex items-center justify-center group relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA239] focus-visible:ring-offset-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              <div className="flex items-center justify-center">
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />

                    {/* Keyboard Shortcut Hint */}
                    <div id="submit-shortcut-hint" className="hidden sm:flex items-center ml-3 px-2 py-0.5 rounded text-[0.625rem] font-medium bg-white/10 text-white/80 border border-white/20 transition-opacity opacity-0 group-hover:opacity-100 absolute right-6" aria-hidden="true">
                      <span>{modifierKey}</span>
                      <span className="mx-0.5">+</span>
                      <span>Enter</span>
                    </div>
                  </>
                )}
              </div>
            </button>

            {submitStatus === 'success' && (
              <div
                role="status"
                aria-live="polite"
                className="mt-4 p-4 bg-green-50 text-green-800 rounded-lg flex items-center animate-in fade-in slide-in-from-bottom-2 border border-green-100"
              >
                <CheckCircle className="w-5 h-5 mr-2 shrink-0" />
                <span>Message sent successfully! I&apos;ll get back to you soon.</span>
              </div>
            )}

            {submitStatus === 'error' && (
              <div
                role="alert"
                aria-live="assertive"
                className="mt-4 p-4 bg-red-50 text-red-800 rounded-lg flex items-start animate-in fade-in slide-in-from-bottom-2 border border-red-100"
              >
                <AlertCircle className="w-5 h-5 mr-3 shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="font-semibold">
                    {errorMessage || 'Something went wrong.'}
                  </span>
                  <span className="text-sm mt-1">
                    Please try again or email me directly at{' '}
                    <a href="mailto:raihanrabbani199@gmail.com" className="font-bold underline hover:text-red-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-sm">
                      raihanrabbani199@gmail.com
                    </a>
                  </span>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Footer in Contact Section */}
      <div className="pt-20 mt-8 border-t border-gray-800 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
        <p>© 2026 Mohammad Raihan Rabbani. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a
            href="https://www.linkedin.com/in/mohammadraihanrabbani/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit my LinkedIn profile (opens in a new tab)"
            className="inline-flex items-center gap-1 group hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA239] rounded-sm px-1 -mx-1"
          >
            <span>LinkedIn</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              aria-hidden="true"
            />
          </a>
          <a
            href="https://github.com/rab781"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit my GitHub profile (opens in a new tab)"
            className="inline-flex items-center gap-1 group hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA239] rounded-sm px-1 -mx-1"
          >
            <span>GitHub</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              aria-hidden="true"
            />
          </a>
          <a
            href="https://www.instagram.com/rrab.1/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit my Instagram profile (opens in a new tab)"
            className="inline-flex items-center gap-1 group hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA239] rounded-sm px-1 -mx-1"
          >
            <span>Instagram</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </div>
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
      <div className="flex justify-between items-end mb-2">
        <label htmlFor="message" className="block text-sm font-bold text-gray-700">
          Message <span className="text-red-500" aria-hidden="true">*</span>
        </label>
        <span className={`text-xs ${messageLength > 4800 ? 'text-red-500' : 'text-gray-400'}`} aria-live="polite">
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
        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black transition-all resize-none"
        placeholder="Tell me about your project or internship role..."
      />
    </div>
  );
}));

export default memo(Contact);
