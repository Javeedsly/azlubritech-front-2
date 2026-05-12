"use client";

import { useState, type FormEvent } from "react";

import { CONTACT_MESSAGES_CREATE_URL } from "@/lib/contact-messages";
import type { ContactFormCopy } from "./contact-copy";

type Props = {
  copy: ContactFormCopy;
};

type SubmitStatus = "idle" | "sending" | "sent" | "error" | "errorApi";

export default function ContactForm({ copy }: Props) {
  const [status, setStatus] = useState<SubmitStatus>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const fullName = String(data.get("fullName") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!fullName || !email || !subject || !message) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(CONTACT_MESSAGES_CREATE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          subject,
          message,
        }),
      });

      if (!res.ok) {
        setStatus("errorApi");
        return;
      }

      setStatus("sent");
      form.reset();
    } catch {
      setStatus("errorApi");
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm md:p-8">
      <h2 className="text-lg font-semibold text-slate-900 md:text-xl">{copy.title}</h2>
      <p className="mt-1 text-sm text-slate-600">{copy.intro}</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700">
            {copy.labelName}
          </label>
          <input
            id="contact-name"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            className="mt-1.5 w-full rounded-xl border border-[#f97316] bg-white px-4 py-2.5 text-sm text-slate-900 outline-none ring-1 ring-[#f97316] transition placeholder:text-slate-400"
            placeholder={copy.placeholderName}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700">
            {copy.labelEmail}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="mt-1.5 w-full rounded-xl border border-[#f97316] bg-white px-4 py-2.5 text-sm text-slate-900 outline-none ring-1 ring-[#f97316] transition placeholder:text-slate-400"
            placeholder={copy.placeholderEmail}
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-slate-700">
            {copy.labelPhone}{" "}
            <span className="font-normal text-slate-400">{copy.phoneOptional}</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="mt-1.5 w-full rounded-xl border border-[#f97316] bg-white px-4 py-2.5 text-sm text-slate-900 outline-none ring-1 ring-[#f97316] transition placeholder:text-slate-400"
            placeholder={copy.placeholderPhone}
          />
        </div>
        <div>
          <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-700">
            {copy.labelSubject}
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            autoComplete="off"
            required
            className="mt-1.5 w-full rounded-xl border border-[#f97316] bg-white px-4 py-2.5 text-sm text-slate-900 outline-none ring-1 ring-[#f97316] transition placeholder:text-slate-400"
            placeholder={copy.placeholderSubject}
          />
        </div>
        <div>
          <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700">
            {copy.labelMessage}
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            className="mt-1.5 w-full resize-y rounded-xl border border-[#f97316] bg-white px-4 py-2.5 text-sm text-slate-900 outline-none ring-1 ring-[#f97316] transition placeholder:text-slate-400"
            placeholder={copy.placeholderMessage}
          />
        </div>

        {status === "error" && (
          <p className="text-sm text-red-600" role="alert">
            {copy.errorFill}
          </p>
        )}
        {status === "errorApi" && (
          <p className="text-sm text-red-600" role="alert">
            {copy.errorApi}
          </p>
        )}
        {status === "sent" && (
          <p className="text-sm text-emerald-700" role="status">
            {copy.successThanks}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full rounded-xl bg-[#f97316] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#162d52] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "sending" ? copy.sending : copy.submit}
        </button>
      </form>
    </div>
  );
}
