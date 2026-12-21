import { useEffect, useState } from "preact/hooks";

/**
 * The quote calculator on the Day Trips page. The visitor picks an experience,
 * a boat, how many of them there are and, if they want, extra activities; the
 * price per boat updates, and the button opens WhatsApp with a message that
 * already says what they chose. Nothing is stored or sent from the page: the
 * visitor sends the message from their own WhatsApp, which carries their number.
 *
 * Prices are rows in content/dayTripsPage/en.json (one per boat). Extra
 * activities are priced per person and added to the estimate; one without a
 * price only goes into the message. The estimate is also in the message. The
 * button copies Button.astro's classes (an Astro component cannot run here).
 * Without JavaScript the page shows the first choice and the button still works.
 */
interface Price {
  boat: string;
  guestsFrom: number;
  guestsTo: number;
  price: number;
}
interface Trip {
  name: string;
  prices: Price[];
  /** A small photo on the choice (the same one as its card above). */
  image?: string;
}
interface Boat {
  id: string;
  name: string;
  size?: string;
  image?: string;
}
interface Extra {
  label: string;
  /** USD per person, added to the total. No price yet: shows the TBC tag. */
  price?: number;
  /** The price as it is shown (e.g. a range); defaults to `price`. */
  priceText?: string;
  /** A small photo on the choice. */
  image?: string;
}
interface Props {
  trips: Trip[];
  boats: Boat[];
  extras: Extra[];
  maxGuests: number;
  whatsapp?: string;
  message: string;
  labels: { experience: string; boat: string; guests: string; date: string; extras: string; perBoat: string; perPerson: string; note: string; extrasNote: string; extrasTotal: string; total: string; tbc: string; button: string };
  /** Tina click-to-edit markers, one per label (strings from tinaField()). */
  fields?: Partial<Record<"experience" | "boat" | "guests" | "date" | "extras" | "perBoat" | "perPerson" | "note" | "extrasNote" | "extrasTotal" | "total" | "tbc" | "button", string>>;
}

const money = (n: number) => `$${n.toLocaleString("en-US")} USD`;

const photoChip = (on: boolean, disabled = false) =>
  `group flex flex-col overflow-hidden rounded-sm border text-left transition-colors motion-reduce:transition-none ${
    on ? "border-ink" : disabled ? "cursor-not-allowed border-ink/10" : "border-ink/20 hover:border-ink/50"
  }`;
const photoLabel = (on: boolean, disabled = false) =>
  `block flex-1 px-4 py-2.5 text-[.85rem] leading-[1.3] transition-colors motion-reduce:transition-none ${
    on ? "bg-ink text-surface" : disabled ? "text-ink/30" : "bg-white text-ink/80"
  }`;

const chip = (on: boolean, disabled = false) =>
  `rounded-sm border px-4 py-2.5 text-left text-[.85rem] leading-[1.3] transition-colors motion-reduce:transition-none ${
    on ? "border-ink bg-ink text-surface" : disabled ? "cursor-not-allowed border-ink/10 text-ink/30" : "border-ink/20 text-ink/80 hover:border-ink/50"
  }`;

export default function DayTripsQuote({ trips, boats, extras, maxGuests, whatsapp, message, labels, fields = {} }: Props) {
  const [tripIx, setTripIx] = useState(0);
  const [boatId, setBoatId] = useState<string>(() => boats.find((b) => trips[0]?.prices.some((p) => p.boat === b.id))?.id ?? boats[0]?.id ?? "");
  const [guests, setGuests] = useState(2);
  const [picked, setPicked] = useState<number[]>([]);
  const [date, setDate] = useState("");

  // A "Quote your day" button elsewhere on the page can choose the day for the visitor.
  useEffect(() => {
    const pick = (i: number) => Number.isInteger(i) && trips[i] && chooseTrip(i);
    const early = (window as unknown as { __dayTripChoice?: number }).__dayTripChoice;
    if (early != null) pick(early);
    const onChoose = (e: Event) => pick((e as CustomEvent<number>).detail);
    window.addEventListener("daytrip:choose", onChoose);
    return () => window.removeEventListener("daytrip:choose", onChoose);
  }, []);

  const trip = trips[tripIx];
  const offers = (id: string) => !!trip?.prices.some((p) => p.boat === id);
  const boat = boats.find((b) => b.id === boatId);
  const row = trip?.prices.find((p) => p.boat === boatId && guests >= p.guestsFrom && guests <= p.guestsTo);

  const chooseTrip = (i: number) => {
    setTripIx(i);
    // Keep the boat if this experience offers it, otherwise move to the first one it does.
    const next = trips[i];
    if (!next.prices.some((p) => p.boat === boatId)) {
      const first = boats.find((b) => next.prices.some((p) => p.boat === b.id));
      if (first) setBoatId(first.id);
    }
  };
  const toggle = (i: number) => setPicked((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i]));

  const extrasTotal = picked.reduce((sum, i) => sum + (extras[i]?.price ?? 0) * guests, 0);
  const estimate = row ? money(row.price + extrasTotal) : "-";
  const text = (message
    .replace("{experience}", trip?.name ?? "")
    .replace("{boat}", boat ? `${boat.name}${boat.size ? ` (${boat.size})` : ""}` : "")
    .replace("{guests}", String(guests))
    .replace("{date}", date ? new Date(`${date}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "___")
    .replace("{extras}", picked.length ? picked.map((i) => extras[i].label).join(", ") : "-"))
    .replace("{estimate}", estimate);
  const href = whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}` : undefined;

  const legend = "mb-3 font-mono text-[.64rem] tracking-[.12em] text-ink/56 uppercase md:text-[.7rem]";

  return (
    <div class="@container">
    <div class="grid gap-10 @3xl:grid-cols-12 @3xl:gap-14">
      <div class="grid gap-8 @3xl:col-span-7">
        <fieldset>
          <legend class={legend} data-tina-field={fields.experience}>{labels.experience}</legend>
          <div class="grid grid-cols-2 gap-2 @xl:grid-cols-3">
            {trips.map((t, i) => (
              <button type="button" class={photoChip(i === tripIx)} aria-pressed={i === tripIx} onClick={() => chooseTrip(i)}>
                {t.image && <img src={t.image} alt="" loading="lazy" decoding="async" class="h-20 w-full object-cover" />}
                <span class={photoLabel(i === tripIx)}>{t.name}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend class={legend} data-tina-field={fields.boat}>{labels.boat}</legend>
          <div class="grid grid-cols-2 gap-2 @xl:grid-cols-3">
            {boats.map((b) => {
              const ok = offers(b.id);
              return (
                <button type="button" class={photoChip(b.id === boatId, !ok)} aria-pressed={b.id === boatId} disabled={!ok} onClick={() => setBoatId(b.id)}>
                  {b.image && <img src={b.image} alt="" loading="lazy" decoding="async" class={`h-20 w-full object-cover ${ok ? "" : "opacity-35 grayscale"}`} />}
                  <span class={photoLabel(b.id === boatId, !ok)}>
                    {b.name}
                    {b.size && <span class="ml-2 font-mono text-[.64rem] tracking-[.1em] uppercase opacity-60">{b.size}</span>}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend class={legend} data-tina-field={fields.guests}>{labels.guests}</legend>
          <div class="flex flex-wrap gap-2">
            {Array.from({ length: maxGuests }, (_, k) => k + 1).map((n) => (
              <button type="button" class={`${chip(n === guests)} w-11 text-center`} aria-pressed={n === guests} onClick={() => setGuests(n)}>
                {n}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend class={legend} data-tina-field={fields.date}>{labels.date}</legend>
          <input
            type="date"
            value={date}
            min={new Date().toISOString().slice(0, 10)}
            onInput={(e) => setDate((e.target as HTMLInputElement).value)}
            class="w-full max-w-[14rem] rounded-sm border border-ink/20 bg-white px-4 py-2.5 text-[.85rem] text-ink/80 transition-colors hover:border-ink/50 focus-visible:border-ink motion-reduce:transition-none"
          />
        </fieldset>

        {extras.length > 0 && (
          <fieldset>
            <legend class={legend}>
              <span data-tina-field={fields.extras}>{labels.extras}</span>
              {labels.extrasNote && <span class="ml-3 tracking-[.08em] normal-case text-ink/45" data-tina-field={fields.extrasNote}>· {labels.extrasNote}</span>}
            </legend>
            <div class="grid grid-cols-2 gap-2 @xl:grid-cols-3">
              {extras.map((e, i) => (
                <button type="button" class={photoChip(picked.includes(i))} aria-pressed={picked.includes(i)} onClick={() => toggle(i)}>
                  {e.image && <img src={e.image} alt="" loading="lazy" decoding="async" class="h-20 w-full object-cover" />}
                  <span class={photoLabel(picked.includes(i))}>
                    {e.label}
                    <span class="mt-1.5 block font-mono text-[.64rem] tracking-[.1em] uppercase opacity-60">
                      {e.price || e.priceText ? `${e.priceText ?? money(e.price ?? 0)}${e.price ? ` ${labels.perPerson}` : ""}` : labels.tbc}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </fieldset>
        )}
      </div>

      <div class="self-start border-t border-ink/15 pt-8 @3xl:col-span-5 @3xl:border-t-0 @3xl:border-l @3xl:pt-0 @3xl:pl-10">
        <p class="text-[.9rem] leading-[1.6] text-ink/70" aria-live="polite">
          {trip?.name} · {boat?.name} · {guests}
        </p>
        <p class="mt-4 flex flex-wrap items-baseline gap-x-3 text-[2rem] leading-[1.1] font-light tracking-[-.01em]" aria-live="polite">
          {row ? money(row.price) : "—"}
          <span class="text-[.85rem] font-normal tracking-normal text-ink/60" data-tina-field={fields.perBoat}>{labels.perBoat}</span>
        </p>
        {row && (
          <p class="mt-2 text-[.8rem] text-ink/55" aria-live="polite">
            {money(Math.round(row.price / guests))} <span data-tina-field={fields.perPerson}>{labels.perPerson}</span>
          </p>
        )}
        {extrasTotal > 0 && (
          <div class="mt-6 border-t border-ink/15 pt-5" aria-live="polite">
            <p class="flex items-baseline justify-between gap-4 text-[.9rem] text-ink/70">
              <span data-tina-field={fields.extrasTotal}>{labels.extrasTotal}</span>
              <span>+ {money(extrasTotal)}</span>
            </p>
            {row && (
              <p class="mt-3 flex items-baseline justify-between gap-4 text-[1.1rem]">
                <span data-tina-field={fields.total}>{labels.total}</span>
                <span class="font-medium">{money(row.price + extrasTotal)}</span>
              </p>
            )}
            {row && (
              <p class="mt-1 text-right text-[.8rem] text-ink/55">
                {money(Math.round((row.price + extrasTotal) / guests))} {labels.perPerson}
              </p>
            )}
          </div>
        )}
        {labels.note && <p class="mt-5 max-w-[34ch] text-[.8rem] leading-[1.6] text-ink/55" data-tina-field={fields.note}>{labels.note}</p>}
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener"
            class="mt-8 inline-flex items-center justify-center gap-2 rounded border border-transparent bg-ink px-7 py-4 text-center text-sm font-medium whitespace-normal text-white transition duration-500 ease-soft hover:-translate-y-0.5 hover:bg-ink-hover focus-visible:bg-ink-hover motion-reduce:transition-none"
            data-tina-field={fields.button}
          >
            {labels.button}
          </a>
        )}
      </div>
    </div>
    </div>
  );
}
