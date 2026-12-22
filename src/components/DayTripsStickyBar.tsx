import { useEffect, useState } from "preact/hooks";

/**
 * The bar fixed at the bottom of phones on the Day Trips page: the estimated
 * total of the quote and a button that sends it on WhatsApp. The quote
 * calculator (DayTripsQuote.tsx) announces every change with a `daytrip:quote`
 * event; this bar only shows what it is told. It goes away while the footer
 * is on screen, so it never covers it, and it does not exist from `md` up.
 * The floating WhatsApp button is switched off on this page for phones
 * (BaseLayout `hideWhatsAppMobile`), so the two never overlap.
 */
interface Props {
  /** Small label above the total, e.g. "Estimated total". */
  label: string;
  /** The button text, e.g. "Request on WhatsApp". */
  button: string;
  /** Tina click-to-edit markers. */
  fields?: { label?: string; button?: string };
}
interface Quote {
  total: string;
  href: string;
}

export default function DayTripsStickyBar({ label, button, fields = {} }: Props) {
  const [quote, setQuote] = useState<Quote | null>(() => (typeof window === "undefined" ? null : (window as unknown as { __dayTripQuote?: Quote }).__dayTripQuote ?? null));
  const [atFooter, setAtFooter] = useState(false);

  useEffect(() => {
    const on = (e: Event) => setQuote((e as CustomEvent<Quote>).detail);
    window.addEventListener("daytrip:quote", on);
    const early = (window as unknown as { __dayTripQuote?: Quote }).__dayTripQuote;
    if (early) setQuote(early);
    const footer = document.querySelector("footer");
    let io: IntersectionObserver | undefined;
    if (footer && "IntersectionObserver" in window) {
      io = new IntersectionObserver(([entry]) => setAtFooter(entry.isIntersecting));
      io.observe(footer);
    }
    return () => {
      window.removeEventListener("daytrip:quote", on);
      io?.disconnect();
    };
  }, []);

  if (!quote?.total || !quote.href || atFooter) return null;
  return (
    <div class="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-ink/15 bg-surface px-5 py-3 md:hidden" role="region" aria-label={label}>
      <p class="min-w-0">
        <span class="block font-mono text-[.64rem] tracking-[.12em] text-ink/60 uppercase" data-tina-field={fields.label}>{label}</span>
        <span class="block text-[1.15rem] leading-[1.2] font-medium tabular-nums">{quote.total}</span>
      </p>
      <a
        href={quote.href}
        target="_blank"
        rel="noopener"
        class="inline-flex min-h-11 shrink-0 items-center justify-center rounded border border-transparent bg-ink px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-ink-hover focus-visible:bg-ink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        data-tina-field={fields.button}
      >
        {button}
      </a>
    </div>
  );
}
