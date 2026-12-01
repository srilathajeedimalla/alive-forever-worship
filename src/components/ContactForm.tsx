"use client";

import { useState, type FormEvent } from "react";
import { CHURCH_INFO } from "@/src/lib/church-data";
import { CheckCircleIcon, PhoneIcon } from "./Icons";

interface FormErrors {
  name?: string;
  contact?: string;
  message?: string;
}

const INQUIRY_TOPICS = [
  "Plan a Visit",
  "Confirm Service Timings",
  "Prayer Request",
  "General Enquiry",
] as const;

export default function ContactForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    topic: string;
    contact: string;
  } | null>(null);

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!contact.trim()) {
      nextErrors.contact = "Please enter a phone number or email address.";
    }
    if (!message.trim()) {
      nextErrors.message = "Please enter a short message or question.";
    }
    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmittedSummary({
      name: name.trim(),
      topic,
      contact: contact.trim(),
    });
    setName("");
    setContact("");
    setMessage("");
  }

  if (submittedSummary) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-logo-teal/40 bg-surface-tint p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircleIcon className="mt-0.5 h-6 w-6 shrink-0 text-logo-teal" />
          <div>
            <h3 className="font-serif text-xl font-bold text-navy">
              Enquiry Prepared, {submittedSummary.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground/85">
              Thank you for reaching out regarding{" "}
              <span className="font-semibold text-navy">
                {submittedSummary.topic}
              </span>{" "}
              ({submittedSummary.contact}). Direct email delivery will be
              connected once the church confirms its official recipient email
              address.
            </p>
            <p className="mt-3 text-sm text-foreground/85">
              For immediate assistance, please call{" "}
              <a
                href={CHURCH_INFO.phoneHref}
                className="inline-flex items-center gap-1 font-semibold text-logo-blue-accessible underline underline-offset-4 hover:text-navy"
              >
                <PhoneIcon className="h-3.5 w-3.5" />
                {CHURCH_INFO.phoneDisplay}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setSubmittedSummary(null)}
              className="mt-5 rounded-lg border border-navy/25 bg-white px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
            >
              Send Another Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label
          htmlFor="visitor-name"
          className="block text-sm font-semibold text-navy"
        >
          Your Name
        </label>
        <input
          id="visitor-name"
          name="name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "visitor-name-error" : undefined}
          placeholder="e.g., Samuel Raj"
          className="mt-1.5 w-full rounded-lg border border-border-subtle bg-white px-4 py-2.5 text-sm text-foreground placeholder:text-foreground/45 focus:border-logo-blue focus:outline-none"
        />
        {errors.name && (
          <p id="visitor-name-error" className="mt-1.5 text-xs font-medium text-red-700">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="visitor-contact"
          className="block text-sm font-semibold text-navy"
        >
          Phone Number or Email
        </label>
        <input
          id="visitor-contact"
          name="contact"
          type="text"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          aria-invalid={Boolean(errors.contact)}
          aria-describedby={
            errors.contact ? "visitor-contact-error" : undefined
          }
          placeholder="+91 ... or name@example.com"
          className="mt-1.5 w-full rounded-lg border border-border-subtle bg-white px-4 py-2.5 text-sm text-foreground placeholder:text-foreground/45 focus:border-logo-blue focus:outline-none"
        />
        {errors.contact && (
          <p
            id="visitor-contact-error"
            className="mt-1.5 text-xs font-medium text-red-700"
          >
            {errors.contact}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="visitor-topic"
          className="block text-sm font-semibold text-navy"
        >
          How Can We Help?
        </label>
        <select
          id="visitor-topic"
          name="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-border-subtle bg-white px-4 py-2.5 text-sm text-foreground focus:border-logo-blue focus:outline-none"
        >
          {INQUIRY_TOPICS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="visitor-message"
          className="block text-sm font-semibold text-navy"
        >
          Message
        </label>
        <textarea
          id="visitor-message"
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "visitor-message-error" : undefined
          }
          placeholder="Let us know when you plan to visit or any questions you have."
          className="mt-1.5 w-full rounded-lg border border-border-subtle bg-white px-4 py-2.5 text-sm text-foreground placeholder:text-foreground/45 focus:border-logo-blue focus:outline-none"
        />
        {errors.message && (
          <p
            id="visitor-message-error"
            className="mt-1.5 text-xs font-medium text-red-700"
          >
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center rounded-lg bg-logo-blue-accessible px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy sm:w-auto"
      >
        Submit Enquiry
      </button>
    </form>
  );
}
