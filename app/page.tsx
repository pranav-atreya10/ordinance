import Link from "next/link";
import { HeroIllustration, StaffChartArt, StepArt } from "@/components/Graphics";
import { Reveal } from "@/components/Reveal";
import { WaitlistForm } from "@/components/WaitlistForm";

const steps = [
  { kind: "ask" as const, title: "Ask in your own words", body: "Something like “Can I put a shed in my backyard?” Add your zone if you know it." },
  { kind: "find" as const, title: "We find the sections", body: "Ordinance matches your question to Livingston code sections that were pasted in by hand." },
  { kind: "answer" as const, title: "Read a plain answer", body: "Every rule is cited and linked. If the rules don't cover it, it says so." },
];

const limits = [
  "It never invents rules, fees, or measurements.",
  "Every rule links to its section on eCode360.",
  "It always points you to the Construction or Zoning office.",
  "It doesn't keep your address unless you choose to save a pre-check.",
];

export default function Home() {
  return (
    <>
      <section className="relative">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px]"
          style={{ background: "radial-gradient(ellipse 60% 60% at 30% 0%, rgb(180 150 100 / 0.05), transparent 70%)" }}
        />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-16 pb-24 sm:px-6 sm:pt-24 sm:pb-32 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="animate-rise text-[13px] text-muted">Coming soon for Livingston, NJ residents and small businesses</p>
            <h1 className="animate-rise mt-5 max-w-3xl font-serif text-[48px] leading-[1.05] tracking-[-0.03em] text-ink [animation-delay:60ms] sm:text-[64px]">
              Know the permit rules before you build.
            </h1>
            <p className="animate-rise mt-6 max-w-xl text-[17px] leading-relaxed text-muted [animation-delay:120ms]">
              Ordinance is almost ready. Say what you want to do and it reads the township code and tells you, in plain English, whether you likely need a
              permit and which rules apply. Join the waitlist and we&apos;ll email you when it opens.
            </p>
            <div className="animate-rise mt-10 max-w-2xl [animation-delay:180ms]">
              <div id="waitlist" className="scroll-mt-24">
                <WaitlistForm />
              </div>
            </div>
          </div>
          <div className="animate-rise mx-auto w-full max-w-md [animation-delay:240ms] lg:max-w-none">
            <HeroIllustration className="h-auto w-full" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2 className="font-serif text-[34px] leading-[1.1] tracking-[-0.02em] sm:text-[44px]">How it works</h2>
        </Reveal>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal index={i} className="h-full">
                <div className="h-full rounded-xl border border-line bg-surface p-7">
                  <StepArt kind={s.kind} />
                  <span className="mt-6 block font-mono text-[12px] text-faint">0{i + 1}</span>
                  <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.01em]">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto mt-32 max-w-6xl px-4 sm:px-6">
        <div className="grid gap-4 md:grid-cols-[1.4fr_1fr]">
          <Reveal className="h-full">
            <div className="h-full rounded-xl border border-line bg-paper-2 p-8 sm:p-10">
              <h2 className="font-serif text-[30px] leading-[1.1] tracking-[-0.02em] sm:text-[38px]">Honest about its limits</h2>
              <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-muted">
                Ordinance is a student project, not a township website. It only knows the code sections that were copied in by hand.
              </p>
              <ul className="mt-8 space-y-3 text-[15px] text-ink-2">
                {limits.map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-[9px] size-1 shrink-0 rounded-full bg-ink" /> {t}
                  </li>
                ))}
              </ul>
              <Link href="/about" className="mt-8 inline-block text-[15px] font-medium text-ink underline underline-offset-4 decoration-line-strong hover:decoration-ink">
                Read the full limits
              </Link>
            </div>
          </Reveal>
          <Reveal index={1} className="h-full">
            <div className="flex h-full flex-col rounded-xl border border-line bg-surface p-8 sm:p-10">
              <StaffChartArt />
              <span className="mt-6 w-fit rounded-full bg-sky-soft px-2.5 py-1 text-[11px] font-medium tracking-[0.05em] text-sky uppercase">Township staff</span>
              <h2 className="mt-4 font-serif text-[26px] leading-[1.15] tracking-[-0.02em]">See what residents are confused about</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                A private dashboard will show the most-asked questions, the code sections people ask about, and the questions the rules couldn&apos;t answer.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
