"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle } from "./icons";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      // If a Formspree link is set, signups go to the owner's inbox. Otherwise use our own database route.
      const formUrl = process.env.NEXT_PUBLIC_WAITLIST_FORM_URL;
      const honeypot = (e.currentTarget as HTMLFormElement).website?.value ?? "";
      const body = formUrl
        ? new URLSearchParams({ email: email.trim(), ...(honeypot ? { _gotcha: honeypot } : {}) })
        : JSON.stringify({ email, website: honeypot });
      const res = await fetch(formUrl || "/api/waitlist", {
        method: "POST",
        headers: formUrl ? { accept: "application/json" } : { "content-type": "application/json" },
        body,
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && (data.ok || formUrl)) return setState("done");
      setMsg(data.errors?.map((x: { field?: string; message?: string }) => [x.field, x.message].filter(Boolean).join(": ")).join(". ") || data.error || "Something went wrong. Please try again.");
      setState("error");
    } catch {
      setMsg("Could not reach the server. Please try again.");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div role="status" className="flex items-start gap-3 rounded-lg border border-line bg-forest-soft p-4 text-[15px] text-forest-deep">
        <CheckCircle size={20} className="mt-0.5 shrink-0" />
        <p>You&apos;re on the list. We&apos;ll email you once when Ordinance opens.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="w-full" noValidate>
      <div className="flex items-center rounded-lg border border-line-strong bg-surface p-1.5 transition-colors focus-within:border-ink">
        <label htmlFor="waitlist-email" className="sr-only">Email address</label>
        <input
          id="waitlist-email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          maxLength={254}
          className="min-w-0 flex-1 bg-transparent px-3 py-3 text-[16px] text-ink outline-none placeholder:text-faint"
        />
        {/* Honeypot: hidden from people, bots fill it in. */}
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <button
          type="submit"
          disabled={state === "sending" || email.trim().length < 5}
          className="btn inline-flex shrink-0 items-center gap-1.5 rounded-md bg-ink px-4 py-2.5 text-[15px] font-medium text-white hover:bg-ink-2 disabled:opacity-40"
        >
          {state === "sending" ? "Joining…" : "Join the waitlist"} <ArrowRight size={16} />
        </button>
      </div>
      <p className="mt-4 text-[13.5px] text-muted" aria-live="polite">
        {state === "error" ? <span className="text-rose">{msg}</span> : "Free. One email when it opens. No spam."}
      </p>
    </form>
  );
}
