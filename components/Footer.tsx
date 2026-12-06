import Link from "next/link";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-line print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-[14px] sm:px-6 md:flex-row md:items-center md:justify-between">
        <p className="text-muted">
          <span className="font-serif text-[18px] text-ink">Ordinance</span>
          <span className="ml-3">Built by a Livingston student. Not legal advice.</span>
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-muted">
          <li><Link className="hover:text-ink" href="/about">About and limits</Link></li>
          <li><a className="hover:text-ink" href={SITE.codeUrl} target="_blank" rel="noreferrer">Livingston code on eCode360</a></li>
          <li><a className="hover:text-ink" href={SITE.townshipUrl} target="_blank" rel="noreferrer">Township website</a></li>
        </ul>
      </div>
    </footer>
  );
}
