import Link from "next/link";

export function Mark({ className = "" }: { className?: string }) {
  return (
    <span className={`grid size-7 place-items-center rounded-md bg-ink text-[17px] leading-none text-white ${className}`} aria-hidden>
      <span className="font-serif -mt-px">§</span>
    </span>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Ordinance home">
      <Mark />
      <span className="font-serif text-[22px] leading-none tracking-[-0.02em] text-ink">Ordinance</span>
    </Link>
  );
}
