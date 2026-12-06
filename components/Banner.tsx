import { SITE } from "@/lib/site";

export function Banner() {
  return (
    <div role="note" className="border-b border-line bg-paper-2 text-[12.5px] leading-snug text-muted print:border-black print:bg-white print:text-black">
      <p className="mx-auto max-w-6xl px-4 py-2 sm:px-6 sm:text-center">{SITE.disclaimer}</p>
    </div>
  );
}
