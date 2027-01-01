"use client";

import React, { useState } from "react";
import { Shoulders } from "@/components/layout/Shoulders";
import { Check, AlertCircle } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { mailTo } from "@/lib/mail";

export function ContactSection({ asPage = false }: { asPage?: boolean }) {
  const Title = asPage ? "h1" : "h2";
  const Sub = asPage ? "h2" : "h3";
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs: { [key: string]: string } = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = "Please add your name.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errs.email = "That email doesn't look right. Can you check it?";
    }

    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      errs.subject = "Please add a subject.";
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = "Please write a little more, at least 10 characters.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Direct email client dispatch
    mailTo(
      `[Portfolio Inquiry] ${formData.subject}`,
      `From: ${formData.name} (${formData.email})\n\nMessage:\n${formData.message}`
    );

    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-14 sm:py-20">
      <Shoulders kind="traces" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Outreach & Socials */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-5">
              <Title className="section-title">
                Hiring? I can start in January 2027, and I&apos;d love to hear from you.
              </Title>
              <p className="text-lg text-brand-slate dark:text-gray-300 leading-relaxed font-normal">
                I&apos;m looking for work in cloud infrastructure, embedded software, or systems engineering. If you just want to talk about a project, that&apos;s fine too.
              </p>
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
                  <div className="w-14 h-14 rounded-xl bg-brand-lightLime border-2 border-brand-navy flex items-center justify-center mx-auto text-brand-navy">
                    <Check className="w-7 h-7" />
                  </div>
                  <Sub className="text-2xl font-extrabold font-display text-brand-navy dark:text-white">
                    Opening your email app
                  </Sub>
                  <p className="text-base text-brand-slate dark:text-gray-300 max-w-md mx-auto">
                    You should see your message there as a draft. If nothing opened, you can find my contact details in my <a href={PERSONAL_INFO.resumePdf} target="_blank" rel="noopener noreferrer" className="underline">resume</a>.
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
                    <Sub className="text-base font-extrabold font-display text-brand-navy dark:text-white">
                      Write to me
                    </Sub>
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
                        placeholder="Jane Doe"
                        className="w-full px-3.5 py-2.5 rounded-xl text-base bg-surface-light dark:bg-surface-dark text-brand-navy dark:text-white border border-zinc-500 transition-colors font-sans"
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
                        placeholder="jane.doe@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl text-base bg-surface-light dark:bg-surface-dark text-brand-navy dark:text-white border border-zinc-500 transition-colors font-sans"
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
                      placeholder="Cloud engineering role"
                      className="w-full px-3.5 py-2.5 rounded-xl text-base bg-surface-light dark:bg-surface-dark text-brand-navy dark:text-white border border-zinc-500 transition-colors font-sans"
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
                      className="w-full px-3.5 py-2.5 rounded-xl text-base bg-surface-light dark:bg-surface-dark text-brand-navy dark:text-white border border-zinc-500 transition-colors font-sans resize-none"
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
