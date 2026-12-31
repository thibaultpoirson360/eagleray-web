import { useEffect, useState } from "preact/hooks";

/**
 * The quote calculator on the Day Trips page. It follows the order of the
 * page: the experience, then the boat, then the guests and the date, then the
 * wine and the activities. The price per boat updates, and the button opens
 * WhatsApp with a message that already says what the visitor chose. Nothing
 * is stored or sent from the page: the visitor sends the message from their
 * own WhatsApp, which carries their number.
 *
 * Prices are rows in content/dayTripsPage/en.json (one per boat). A boat's
 * price covers the guests of its first row; each guest above that adds
 * `extraGuest`, up to the most the boat takes. The guest selector always goes
 * to `maxGuests`; the numbers a boat cannot take are disabled, so an
 * impossible quote cannot be built. The house wines are the first wine
 * choice, at $0; the three upgrades replace it (one wine choice at a time).
 * An activity marked `fullDayOnly` cannot be added to the sunset.
 *
 * The total is also sent, as an event, to the bar fixed at the bottom of
 * phones (DayTripsStickyBar.tsx). The button copies Button.astro's classes (an
 * Astro component cannot run here). Without JavaScript the page shows the
 * first choice and the button still works.
 */
interface Price {
  boat: string;
  guestsFrom: number;
  guestsTo: number;
  price: number;
  /** USD for each guest above `guestsTo`, up to `maxGuests`. */
  extraGuest?: number;
  maxGuests?: number;
}
interface Trip {
  name: string;
  prices: Price[];
  /** The full day on the islands (the sunset is not). */
  fullDay?: boolean;
}
interface Boat {
  id: string;
  name: string;
  size?: string;
}
interface Extra {
  label: string;
  /** USD per person, added to the total. No price: the text shows instead. */
  price?: number;
  /** The price as it is shown (e.g. "On request"); defaults to `price`. */
  priceText?: string;
  /** Only with the full day. */
  fullDayOnly?: boolean;
  /** The price is for the whole group (e.g. a private panga), added once. */
  perGroup?: boolean;
  /** Shown after the price, e.g. "+ tax (16%)". */
  priceNote?: string;
}
interface Wine {
  label: string;
  /** USD for the whole group. 0 for the house wines. */
  price: number;
}
interface Props {
  trips: Trip[];
  boats: Boat[];
  extras: Extra[];
  wines: Wine[];
  maxGuests: number;
  whatsapp?: string;
  message: string;
  labels: {
    experience: string; boat: string; guests: string; date: string; extras: string; wine: string;
    perBoat: string; perPerson: string; perGroup: string; moreGuests: string; maxGuests: string;
    additionalGuests: string; boatLine: string; fullDayOnly: string; note: string; extrasNote: string;
    total: string; button: string;
  };
  /** Tina click-to-edit markers, one per label (strings from tinaField()). */
  fields?: Partial<Record<"experience" | "boat" | "guests" | "date" | "extras" | "wine" | "perBoat" | "perPerson" | "moreGuests" | "note" | "extrasNote" | "total" | "button", string>>;
}

/** The most guests a boat takes on this experience. */
const capOf = (trip: Trip | undefined, boatId: string) => Math.max(0, ...(trip?.prices.filter((p) => p.boat === boatId).map((p) => p.maxGuests ?? p.guestsTo) ?? []));
/** The boat's price, and the guests above the ones it covers. */
const quoteOf = (trip: Trip | undefined, boatId: string, guests: number) => {
  const rows = trip?.prices.filter((p) => p.boat === boatId) ?? [];
  const exact = rows.find((p) => guests >= p.guestsFrom && guests <= p.guestsTo);
  if (exact) return { base: exact.price, covers: exact.guestsTo, extraN: 0, extraEach: 0 };
  const more = rows.find((p) => p.extraGuest && guests > p.guestsTo && guests <= (p.maxGuests ?? p.guestsTo));
  return more ? { base: more.price, covers: more.guestsTo, extraN: guests - more.guestsTo, extraEach: more.extraGuest ?? 0 } : undefined;
};

const money = (n: number) => `$${n.toLocaleString("en-US")} USD`;
const fill = (t: string, vars: Record<string, string | number>) => Object.entries(vars).reduce((s, [k, v]) => s.replace(`{${k}}`, String(v)), t);

const chip = (on: boolean, disabled = false) =>
  `min-h-11 rounded-sm border px-4 py-2.5 text-left text-[.9rem] leading-[1.3] transition-colors motion-reduce:transition-none ${
    on ? "border-ink bg-ink text-surface" : disabled ? "cursor-not-allowed border-ink/10 text-ink/40" : "border-ink/20 text-ink/80 hover:border-ink/50"
  }`;

export default function DayTripsQuote({ trips, boats, extras, wines, maxGuests, whatsapp, message, labels, fields = {} }: Props) {
  const [tripIx, setTripIx] = useState(0);
  const [boatId, setBoatId] = useState<string>(() => boats.find((b) => trips[0]?.prices.some((p) => p.boat === b.id))?.id ?? boats[0]?.id ?? "");
  const [guests, setGuests] = useState(2);
  const [wineIx, setWineIx] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [date, setDate] = useState("");

  // A "Choose this day" button elsewhere on the page can choose the experience for the visitor.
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
  const cap = Math.min(maxGuests, capOf(trip, boatId)) || maxGuests;
  const capFor = (t: Trip | undefined, id: string) => Math.min(maxGuests, capOf(t, id)) || maxGuests;
  const q = quoteOf(trip, boatId, guests);

  const chooseTrip = (i: number) => {
    setTripIx(i);
    const next = trips[i];
    // The activities the sunset cannot have leave the quote.
    if (!next.fullDay) setPicked((cur) => cur.filter((x) => !extras[x]?.fullDayOnly));
    // Keep the boat if this experience offers it, otherwise move to the first one it does.
    let id = boatId;
    if (!next.prices.some((p) => p.boat === boatId)) {
      const first = boats.find((b) => next.prices.some((p) => p.boat === b.id));
      if (first) id = first.id;
    }
    setBoatId(id);
    setGuests((g) => Math.min(g, capFor(next, id)));
  };
  const chooseBoat = (id: string) => {
    setBoatId(id);
    setGuests((g) => Math.min(g, capFor(trip, id)));
  };
  const toggle = (i: number) => setPicked((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i]));

  const wine = wines[wineIx];
  const pickedExtras = picked.flatMap((i) => (extras[i] ? [extras[i]] : []));
  const extraLines = pickedExtras.map((e) => ({ e, amount: e.price != null ? (e.perGroup ? e.price : e.price * guests) : undefined }));
  const extrasTotal = extraLines.reduce((sum, l) => sum + (l.amount ?? 0), 0);
  const boatTotal = q ? q.base + q.extraN * q.extraEach : undefined;
  const total = boatTotal != null ? boatTotal + (wine?.price ?? 0) + extrasTotal : undefined;
  const boatName = boat ? `${boat.name}${boat.size ? ` · ${boat.size}` : ""}` : "";
  const text = message
    .replace("{experience}", trip?.name ?? "")
    .replace("{boat}", boat ? `${boat.name}${boat.size ? ` (${boat.size})` : ""}` : "")
    .replace("{guests}", String(guests))
    .replace("{date}", date ? new Date(`${date}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "___")
    .replace("{wine}", wine?.label ?? "-")
    .replace("{extras}", pickedExtras.length ? pickedExtras.map((e) => e.label).join(", ") : "-");
  const href = whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}` : undefined;

  // The bar at the bottom of phones shows the same total and sends the same message.
  useEffect(() => {
    const detail = { total: total != null ? money(total) : "", href: href ?? "" };
    (window as unknown as { __dayTripQuote?: typeof detail }).__dayTripQuote = detail;
    window.dispatchEvent(new CustomEvent("daytrip:quote", { detail }));
  }, [total, href]);

  const legend = "mb-3 font-mono text-[.68rem] tracking-[.12em] text-ink/60 uppercase md:text-[.7rem]";
  const line = "flex items-baseline justify-between gap-4 py-2.5 text-[.9rem] text-ink/75";

  return (
    <div class="@container">
    <div class="grid gap-10 @3xl:grid-cols-12 @3xl:gap-14">
      <div class="grid gap-8 @3xl:col-span-7">
        <fieldset>
          <legend class={legend} data-tina-field={fields.experience}>{labels.experience}</legend>
          <div class="grid gap-2 @xl:grid-cols-2">
            {trips.map((t, i) => (
              <button type="button" class={chip(i === tripIx)} aria-pressed={i === tripIx} onClick={() => chooseTrip(i)}>
                {t.name}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend class={legend} data-tina-field={fields.boat}>{labels.boat}</legend>
          <div class="grid grid-cols-1 gap-2 @md:grid-cols-2 @2xl:grid-cols-3">
            {boats.map((b) => {
              const ok = offers(b.id);
              return (
                <button type="button" class={chip(b.id === boatId, !ok)} aria-pressed={b.id === boatId} disabled={!ok} onClick={() => chooseBoat(b.id)}>
                  {b.name}
                  {b.size && <span class="ml-2 font-mono text-[.64rem] tracking-[.1em] uppercase opacity-70">{b.size}</span>}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend class={legend} data-tina-field={fields.guests}>{labels.guests}</legend>
          <div class="grid grid-cols-4 gap-2 @md:grid-cols-8">
            {Array.from({ length: maxGuests }, (_, k) => k + 1).map((n) => {
              const over = n > cap;
              return (
                <button type="button" class={`${chip(n === guests, over)} text-center`} aria-pressed={n === guests} disabled={over} onClick={() => setGuests(n)}>
                  {n}
                </button>
              );
            })}
          </div>
          {cap < maxGuests && labels.maxGuests && (
            <p class="mt-3 text-[.85rem] leading-[1.6] text-ink/70" aria-live="polite" data-tina-field={fields.guests}>
              {fill(labels.maxGuests, { boat: boat?.name ? `${boat.name}${boat.size ? ` ${boat.size}` : ""}` : "", n: cap })}
            </p>
          )}
          {labels.moreGuests && <p class="mt-3 text-[.8rem] leading-[1.6] text-ink/60" data-tina-field={fields.moreGuests}>{labels.moreGuests}</p>}
        </fieldset>

        <fieldset>
          <legend class={legend} data-tina-field={fields.date}>{labels.date}</legend>
          <input
            type="date"
            value={date}
            min={new Date().toISOString().slice(0, 10)}
            onInput={(e) => setDate((e.target as HTMLInputElement).value)}
            class="min-h-11 w-full max-w-[14rem] rounded-sm border border-ink/20 bg-white px-4 py-2.5 text-[.9rem] text-ink/80 transition-colors hover:border-ink/50 focus-visible:border-ink motion-reduce:transition-none"
          />
        </fieldset>

        {wines.length > 0 && (
          <fieldset>
            <legend class={legend} data-tina-field={fields.wine}>{labels.wine}</legend>
            <div class="grid gap-2 @md:grid-cols-2" role="radiogroup" aria-label={labels.wine}>
              {wines.map((w, i) => (
                <button type="button" role="radio" aria-checked={i === wineIx} class={chip(i === wineIx)} onClick={() => setWineIx(i)}>
                  {w.label}
                  <span class="mt-1 block font-mono text-[.64rem] tracking-[.1em] uppercase opacity-70">{money(w.price)}{w.price > 0 && labels.perGroup ? ` ${labels.perGroup}` : ""}</span>
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {extras.length > 0 && (
          <fieldset>
            <legend class={legend}>
              <span data-tina-field={fields.extras}>{labels.extras}</span>
              {labels.extrasNote && <span class="ml-3 tracking-[.08em] normal-case text-ink/50" data-tina-field={fields.extrasNote}>· {labels.extrasNote}</span>}
            </legend>
            <div class="grid gap-2 @md:grid-cols-2">
              {extras.map((e, i) => {
                const blocked = !!e.fullDayOnly && !trip?.fullDay;
                const on = picked.includes(i) && !blocked;
                return (
                  <button type="button" class={chip(on, blocked)} aria-pressed={on} disabled={blocked} onClick={() => toggle(i)}>
                    {e.label}
                    <span class="mt-1 block font-mono text-[.64rem] tracking-[.1em] uppercase opacity-70">
                      {e.price != null ? `${money(e.price)} ${e.perGroup ? labels.perGroup : labels.perPerson}${e.priceNote ? ` ${e.priceNote}` : ""}` : e.priceText ?? ""}
                    </span>
                    {blocked && labels.fullDayOnly && <span class="mt-1 block text-[.78rem] leading-[1.4] normal-case tracking-normal">{labels.fullDayOnly}</span>}
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}
      </div>

      <div class="self-start border-t border-ink/15 pt-8 @3xl:col-span-5 @3xl:border-t-0 @3xl:border-l @3xl:pt-0 @3xl:pl-10">
        <p class="text-[.9rem] leading-[1.6] text-ink/70" aria-live="polite">
          {trip?.name} · {boatName} · {guests} {labels.guests.toLowerCase()}
        </p>
        <dl class="mt-4 divide-y divide-ink/10 border-y border-ink/10" aria-live="polite">
          <div class={line}>
            <dt>{q ? fill(labels.boatLine, { boat: boatName, guests: q.covers }) : boatName}</dt>
            <dd class="tabular-nums" data-tina-field={fields.perBoat}>{q ? money(q.base) : "-"}</dd>
          </div>
          {q && q.extraN > 0 && (
            <div class={line}>
              <dt>{fill(labels.additionalGuests, { n: q.extraN, price: money(q.extraEach) })}</dt>
              <dd class="tabular-nums">{money(q.extraN * q.extraEach)}</dd>
            </div>
          )}
          {wine && (
            <div class={line}>
              <dt>{wine.label}</dt>
              <dd class="tabular-nums">{money(wine.price)}</dd>
            </div>
          )}
          {extraLines.map(({ e, amount }) => (
            <div class={line}>
              <dt>{e.label}{amount != null && guests > 1 && !e.perGroup ? `, ${guests} x ${money(e.price ?? 0)}` : ""}{e.priceNote ? ` ${e.priceNote}` : ""}</dt>
              <dd class="text-right tabular-nums">{amount != null ? money(amount) : e.priceText ?? ""}</dd>
            </div>
          ))}
        </dl>
        <p class="mt-5 flex flex-wrap items-baseline justify-between gap-x-3 text-[2rem] leading-[1.1] font-light tracking-[-.01em]" aria-live="polite">
          <span class="text-[.9rem] font-normal tracking-normal text-ink/70" data-tina-field={fields.total}>{labels.total}</span>
          <span>{total != null ? money(total) : "-"}</span>
        </p>
        {total != null && (
          <p class="mt-2 text-right text-[.8rem] text-ink/60" aria-live="polite">
            {money(Math.round(total / guests))} <span data-tina-field={fields.perPerson}>{labels.perPerson}</span>
          </p>
        )}
        {labels.note && <p class="mt-5 max-w-[34ch] text-[.8rem] leading-[1.6] text-ink/60" data-tina-field={fields.note}>{labels.note}</p>}
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener"
            class="mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded border border-transparent bg-ink px-7 py-4 text-center text-sm font-medium whitespace-normal text-white transition duration-500 ease-soft hover:-translate-y-0.5 hover:bg-ink-hover focus-visible:bg-ink-hover motion-reduce:transition-none"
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
