"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { EXAMPLES } from "@/lib/site";
import { ArrowRight, Search } from "./icons";

export function HeroAsk() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const go = (text: string) => {
    if (text.trim().length < 3) return;
    router.push(`/ask?q=${encodeURIComponent(text.trim())}`);
  };

  return (
    <div className="w-full">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          go(q);
        }}
        className="flex items-center rounded-lg border border-line-strong bg-surface p-1.5 transition-colors focus-within:border-ink"
      >
        <Search size={19} className="ml-3 shrink-0 text-faint" />
        <label htmlFor="hero-q" className="sr-only">What do you want to build or do?</label>
        <input
          id="hero-q"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="What do you want to build or do?"
          className="min-w-0 flex-1 bg-transparent px-3 py-3 text-[16px] text-ink outline-none placeholder:text-faint"
          maxLength={500}
          autoComplete="off"
        />
        <button
          type="submit"
          className="btn inline-flex shrink-0 items-center gap-1.5 rounded-md bg-ink px-4 py-2.5 text-[15px] font-medium text-white hover:bg-ink-2 disabled:opacity-40"
          disabled={q.trim().length < 3}
        >
          Ask <ArrowRight size={16} />
        </button>
      </form>
      <div className="mt-4 flex flex-wrap gap-2">
        {EXAMPLES.slice(0, 6).map((ex) => (
          <button
            key={ex.label}
            type="button"
            onClick={() => go(ex.q)}
            className="rounded-md border border-line bg-surface px-3 py-1.5 text-[13.5px] text-ink-2 transition-colors hover:border-line-strong hover:bg-paper-2"
          >
            {ex.label}
          </button>
        ))}
      </div>
    </div>
  );
}
