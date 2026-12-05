"use client";

import { useState } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { contact } from "@/lib/content";

const serviceOptions = [
  "Full marketing partnership",
  "Social media management",
  "Content & reel production",
  "Performance ads & lead generation",
  "SEO & search",
  "Website or landing page",
  "UI/UX design",
  "AI marketing & automation",
  "Not sure yet",
];

const field =
  "w-full rounded-xl bg-white px-4 py-3.5 text-[15px] text-ink ring-1 ring-ink/12 outline-none transition placeholder:text-ink/35 focus:ring-2 focus:ring-violet";
const label = "mb-2 block text-sm font-semibold text-ink/80";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", service: "", budget: "", message: "" });
  const [sent, setSent] = useState(false);

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `New enquiry from ${form.name}${form.company ? ` (${form.company})` : ""}`;
    const body = [
      `Name: ${form.name}`,
      `Company: ${form.company}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Interested in: ${form.service}`,
      `Monthly budget: ${form.budget}`,
      "",
      form.message,
    ].join("\n");
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center rounded-3xl bg-white p-10 text-center ring-1 ring-ink/8">
        <CircleCheck className="size-14 text-violet" />
        <h3 className="mt-5 text-2xl font-bold">Thanks, {form.name.split(" ")[0] || "there"}!</h3>
        <p className="mt-2 max-w-sm text-ink/60">
          Your email app should have opened with your message. Hit send and we&apos;ll reply within 24 hours.
        </p>
        <button onClick={() => setSent(false)} className="mt-6 text-sm font-semibold text-violet">Edit my message</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-3xl bg-white p-6 shadow-[0_30px_80px_-30px_rgb(16_13_38/0.25)] ring-1 ring-ink/8 sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Your name *</label>
          <input id="name" name="name" required value={form.name} onChange={set} className={field} placeholder="Full name" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="company" className={label}>Company</label>
          <input id="company" name="company" value={form.company} onChange={set} className={field} placeholder="Brand or business name" autoComplete="organization" />
        </div>
        <div>
          <label htmlFor="email" className={label}>Email *</label>
          <input id="email" name="email" type="email" required value={form.email} onChange={set} className={field} placeholder="you@company.com" autoComplete="email" />
        </div>
        <div>
          <label htmlFor="phone" className={label}>Phone / WhatsApp</label>
          <input id="phone" name="phone" type="tel" value={form.phone} onChange={set} className={field} placeholder="+91" autoComplete="tel" />
        </div>
        <div>
          <label htmlFor="service" className={label}>What do you need help with?</label>
          <select id="service" name="service" value={form.service} onChange={set} className={field}>
            <option value="">Choose one</option>
            {serviceOptions.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="budget" className={label}>Monthly budget</label>
          <input id="budget" name="budget" value={form.budget} onChange={set} className={field} placeholder="Optional" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>Tell us about your goals *</label>
          <textarea id="message" name="message" required rows={5} value={form.message} onChange={set} className={field}
            placeholder="What are you trying to achieve? Who are your customers? Any deadlines?" />
        </div>
      </div>
      <button type="submit" className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full brand-gradient px-7 py-4 font-semibold text-white shadow-lg shadow-violet/25 transition hover:-translate-y-0.5 sm:w-auto">
        Send my enquiry <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </button>
      <p className="mt-4 text-sm text-ink/45">We reply within 24 hours. No commitment required.</p>
    </form>
  );
}
