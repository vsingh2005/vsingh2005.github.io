"use client";

import React, { useState } from "react";
import { Check, AlertCircle } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const errs: { [key: string]: string } = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = "Please enter your name (min 2 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      errs.subject = "Please enter a subject (min 3 characters).";
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = "Message must be at least 10 characters.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Direct email client dispatch
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject}`);
    const body = encodeURIComponent(
      `From: ${formData.name} (${formData.email})\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <section id="contact" className="py-20 sm:py-32 scroll-mt-16 border-t border-surface-lightBorder dark:border-surface-darkBorder">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Outreach & Socials */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-5">
              <h2 className="section-title">
                Hiring for Spring 2027 or May 2027? Email me.
              </h2>
              <p className="text-lg text-brand-slate dark:text-gray-300 leading-relaxed font-normal">
                I&apos;m looking for cloud infrastructure, embedded software, and systems engineering roles.
              </p>
            </div>

            {/* Quick Email Copy Box */}
            <div className="space-y-1">
              <span className="text-base text-brand-slate dark:text-gray-400 block font-semibold">
                Email
              </span>
              <div className="flex items-center justify-between gap-3">
                <span className="text-lg font-bold text-brand-navy dark:text-white select-all">
                  {PERSONAL_INFO.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="text-link shrink-0"
                  title="Copy email to clipboard"
                >
                  <span>{copiedEmail ? "Copied!" : "Copy"}</span>
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-xl bg-white dark:bg-surface-darkCard border border-surface-lightBorder dark:border-surface-darkBorder">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-lg bg-brand-lightLime border-2 border-brand-navy flex items-center justify-center mx-auto text-brand-navy">
                    <Check className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold font-display text-brand-navy dark:text-white">
                    Opening your email app
                  </h3>
                  <p className="text-base text-brand-slate dark:text-gray-300 max-w-md mx-auto">
                    Your message should appear as a draft in your email app. If nothing opened, email me directly at <strong>{PERSONAL_INFO.email}</strong>.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="btn-primary"
                  >
                    Write another
                  </button>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit} className="space-y-6">
                  <div className="flex items-center justify-between pb-3 border-b border-surface-lightBorder dark:border-surface-darkBorder">
                    <h3 className="text-base font-bold font-display text-brand-navy dark:text-white">
                      Or start a message here
                    </h3>
                  </div>

                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="contact-name" className="text-base font-semibold text-brand-navy dark:text-gray-200 block">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        required
                        aria-invalid={Boolean(errors.name)}
                        type="text"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: "" });
                        }}
                        placeholder="Alex Chen"
                        className="w-full px-3.5 py-2.5 rounded-md text-base bg-surface-light dark:bg-surface-dark text-brand-navy dark:text-white border border-zinc-500 transition-colors font-sans"
                      />
                      {errors.name && (
                        <p className="text-base text-rose-700 dark:text-rose-400 flex items-center gap-1 mt-0.5">
                          <AlertCircle className="w-4 h-4" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="contact-email" className="text-base font-semibold text-brand-navy dark:text-gray-200 block">
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        required
                        aria-invalid={Boolean(errors.email)}
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: "" });
                        }}
                        placeholder="alex@company.com"
                        className="w-full px-3.5 py-2.5 rounded-md text-base bg-surface-light dark:bg-surface-dark text-brand-navy dark:text-white border border-zinc-500 transition-colors font-sans"
                      />
                      {errors.email && (
                        <p className="text-base text-rose-700 dark:text-rose-400 flex items-center gap-1 mt-0.5">
                          <AlertCircle className="w-4 h-4" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1">
                    <label htmlFor="contact-subject" className="text-base font-semibold text-brand-navy dark:text-gray-200 block">
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        required
                        aria-invalid={Boolean(errors.subject)}
                      type="text"
                      value={formData.subject}
                      onChange={(e) => {
                        setFormData({ ...formData, subject: e.target.value });
                        if (errors.subject) setErrors({ ...errors, subject: "" });
                      }}
                      placeholder="Embedded internship, Spring 2027"
                      className="w-full px-3.5 py-2.5 rounded-md text-base bg-surface-light dark:bg-surface-dark text-brand-navy dark:text-white border border-zinc-500 transition-colors font-sans"
                    />
                    {errors.subject && (
                      <p className="text-base text-rose-700 dark:text-rose-400 flex items-center gap-1 mt-0.5">
                        <AlertCircle className="w-4 h-4" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label htmlFor="contact-message" className="text-base font-semibold text-brand-navy dark:text-gray-200 block">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        aria-invalid={Boolean(errors.message)}
                      rows={4}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: "" });
                      }}
                      placeholder="What are you working on?"
                      className="w-full px-3.5 py-2.5 rounded-md text-base bg-surface-light dark:bg-surface-dark text-brand-navy dark:text-white border border-zinc-500 transition-colors font-sans resize-none"
                    />
                    {errors.message && (
                      <p className="text-base text-rose-700 dark:text-rose-400 flex items-center gap-1 mt-0.5">
                        <AlertCircle className="w-4 h-4" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="btn-primary w-full"
                  >
                    <span>Write the email</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
