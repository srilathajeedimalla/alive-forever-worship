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
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!contact.trim()) {
      nextErrors.contact = "Please enter a phone number or email address.";
    }
    if (!message.trim()) nextErrors.message = "Please enter a message.";
    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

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
        className="animate-hero-enter rounded-3xl border border-gold/40 bg-linen p-6 sm:p-8"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircleIcon className="mt-0.5 h-6 w-6 shrink-0 text-burgundy" />
          <div>
            <h3 className="font-serif text-xl font-bold text-espresso">
              Thank You, {submittedSummary.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground/85">
              Your{" "}
              <span className="font-semibold text-espresso">
                {submittedSummary.topic}
              </span>{" "}
              note ({submittedSummary.contact}) is ready. Online email delivery
              will activate once the church connects its official inbox.
            </p>
            <p className="mt-3 text-sm text-foreground/85">
              Need an immediate answer? Call{" "}
              <a
                href={CHURCH_INFO.phoneHref}
                className="inline-flex items-center gap-1 font-semibold text-burgundy underline underline-offset-4 hover:text-gold-accessible"
              >
                <PhoneIcon className="h-3.5 w-3.5" />
                {CHURCH_INFO.phoneDisplay}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setSubmittedSummary(null)}
              className="mt-5 rounded-full border border-border-warm bg-white px-5 py-2 text-sm font-semibold text-espresso transition-colors hover:bg-espresso hover:text-white"
            >
              Send Another Note
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <span className="block text-sm font-semibold text-espresso">
          Topic
        </span>
        <div className="mt-2 flex flex-wrap gap-2">
          {INQUIRY_TOPICS.map((option) => {
            const active = topic === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setTopic(option)}
                aria-pressed={active}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  active
                    ? "bg-burgundy text-white shadow-xs"
                    : "border border-border-warm bg-linen text-espresso hover:bg-border-warm/50"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label
          htmlFor="visitor-name"
          className="block text-sm font-semibold text-espresso"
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
          className="mt-1.5 w-full rounded-xl border border-border-warm bg-white px-4 py-3 text-sm text-foreground placeholder:text-foreground/45 transition-colors focus:border-gold focus:outline-none"
        />
        {errors.name && (
          <p id="visitor-name-error" className="mt-1.5 text-xs font-medium text-burgundy">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="visitor-contact"
          className="block text-sm font-semibold text-espresso"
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
          className="mt-1.5 w-full rounded-xl border border-border-warm bg-white px-4 py-3 text-sm text-foreground placeholder:text-foreground/45 transition-colors focus:border-gold focus:outline-none"
        />
        {errors.contact && (
          <p
            id="visitor-contact-error"
            className="mt-1.5 text-xs font-medium text-burgundy"
          >
            {errors.contact}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="visitor-message"
          className="block text-sm font-semibold text-espresso"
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
          placeholder="Share when you plan to visit, a prayer request, or any question."
          className="mt-1.5 w-full rounded-xl border border-border-warm bg-white px-4 py-3 text-sm text-foreground placeholder:text-foreground/45 transition-colors focus:border-gold focus:outline-none"
        />
        {errors.message && (
          <p
            id="visitor-message-error"
            className="mt-1.5 text-xs font-medium text-burgundy"
          >
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center rounded-full bg-burgundy px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-burgundy-dark sm:w-auto"
      >
        Send Message
      </button>
    </form>
  );
}
