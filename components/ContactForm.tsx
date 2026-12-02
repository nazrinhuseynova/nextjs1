"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  }

  const field =
    "w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500";

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm">
          <span className="mb-1 block text-xs text-slate-500">Name</span>
          <input name="name" required placeholder="Your name" className={field} />
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-xs text-slate-500">Email</span>
          <input
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className={field}
          />
        </label>
      </div>
      <label className="block text-sm">
        <span className="mb-1 block text-xs text-slate-500">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Your message..."
          className={field}
        />
      </label>
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
      >
        <Send size={15} /> Send Message
      </button>
      {sent && (
        <p className="flex items-center gap-2 text-sm text-emerald-600">
          <CheckCircle2 size={16} /> Thank you! Your message has been sent.
        </p>
      )}
    </form>
  );
}