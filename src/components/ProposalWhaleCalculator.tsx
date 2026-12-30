import { useState } from "preact/hooks";

/**
 * The price calculator of the whale shark section: the boat for the whole day,
 * plus either seats in the shared panga (per guest) or the private panga (per
 * turn). Every number and word comes from the editor (see the field help in
 * tina/collections/groupProposal.ts); this only adds them up.
 */
interface Boat { name: string; price: number }
interface Turn { name: string; time?: string }
interface Props {
  boatLabel: string;
  boats: Boat[];
  excursionLabel: string;
  noneLabel: string;
  sharedLabel: string;
  sharedPrice: number;
  sharedMax: number;
  guestsLabel: string;
  privateLabel: string;
  privatePrice: number;
  turnsLabel: string;
  turns: Turn[];
  guests: number;
  boatLine: string;
  excursionLine: string;
  totalLabel: string;
  perGuestLabel: string;
}

const money = (n: number) => `US$${Math.round(n).toLocaleString("en-US")}`;
const choice =
  "flex cursor-pointer items-center gap-3 rounded border border-ink/20 bg-white px-4 py-3 text-[.95rem] transition-colors has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink motion-reduce:transition-none";
const legend = "font-mono text-[.66rem] tracking-[.18em] text-ink/64 uppercase";

export default function ProposalWhaleCalculator(p: Props) {
  const [boat, setBoat] = useState(0);
  const [mode, setMode] = useState<"none" | "shared" | "private">("none");
  const [people, setPeople] = useState(Math.min(p.guests || 1, p.sharedMax || 14));
  const [picked, setPicked] = useState<boolean[]>(p.turns.map((_, i) => i === 0));

  const boatTotal = p.boats[boat]?.price ?? 0;
  const turnCount = picked.filter(Boolean).length;
  const excursion = mode === "shared" ? people * p.sharedPrice : mode === "private" ? turnCount * p.privatePrice : 0;
  const total = boatTotal + excursion;
  const setPeopleSafe = (n: number) => setPeople(Math.max(1, Math.min(p.sharedMax || 14, n || 1)));

  return (
    <div class="grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-16">
      <div class="space-y-9">
        <fieldset>
          <legend class={`${legend} mb-4`}>{p.boatLabel}</legend>
          <div class="grid gap-2.5">
            {p.boats.map((b, i) => (
              <label class={choice}>
                <input type="radio" name="whale-boat" class="sr-only" checked={boat === i} onChange={() => setBoat(i)} />
                <span class="flex-1 font-semibold">{b.name}</span>
                <span>{money(b.price)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend class={`${legend} mb-4`}>{p.excursionLabel}</legend>
          <div class="grid gap-2.5">
            <label class={choice}>
              <input type="radio" name="whale-mode" class="sr-only" checked={mode === "none"} onChange={() => setMode("none")} />
              <span class="flex-1">{p.noneLabel}</span>
            </label>
            <label class={choice}>
              <input type="radio" name="whale-mode" class="sr-only" checked={mode === "shared"} onChange={() => setMode("shared")} />
              <span class="flex-1">{p.sharedLabel}</span>
              <span>{money(p.sharedPrice)}</span>
            </label>
            <label class={choice}>
              <input type="radio" name="whale-mode" class="sr-only" checked={mode === "private"} onChange={() => setMode("private")} />
              <span class="flex-1">{p.privateLabel}</span>
              <span>{money(p.privatePrice)}</span>
            </label>
          </div>
        </fieldset>

        {mode === "shared" && (
          <div>
            <label class={`${legend} mb-4 block`} for="whale-people">{p.guestsLabel}</label>
            <div class="flex items-center gap-3">
              <button type="button" class="size-11 rounded border border-ink/26 bg-white text-xl leading-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink" aria-label="−" onClick={() => setPeopleSafe(people - 1)}>−</button>
              <input id="whale-people" type="number" inputmode="numeric" min={1} max={p.sharedMax} value={people} onInput={(e) => setPeopleSafe(parseInt((e.currentTarget as HTMLInputElement).value, 10))} class="h-11 w-20 rounded border border-ink/26 bg-white text-center text-[1rem] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink" />
              <button type="button" class="size-11 rounded border border-ink/26 bg-white text-xl leading-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink" aria-label="+" onClick={() => setPeopleSafe(people + 1)}>+</button>
            </div>
          </div>
        )}

        {mode === "private" && (
          <fieldset>
            <legend class={`${legend} mb-4`}>{p.turnsLabel}</legend>
            <div class="grid gap-2.5">
              {p.turns.map((t, i) => (
                <label class={choice}>
                  <input type="checkbox" class="sr-only" checked={picked[i]} onChange={() => setPicked(picked.map((v, j) => (j === i ? !v : v)))} />
                  <span class="flex-1">{t.name}{t.time ? ` · ${t.time}` : ""}</span>
                  <span>{money(p.privatePrice)}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}
      </div>

      <div class="self-start rounded-lg border border-ink/14 bg-white p-7 md:p-9" aria-live="polite">
        <dl class="space-y-4 text-[.98rem]">
          <div class="flex justify-between gap-6"><dt class="text-ink/72">{p.boatLine} · {p.boats[boat]?.name}</dt><dd class="font-semibold">{money(boatTotal)}</dd></div>
          {mode !== "none" && (
            <div class="flex justify-between gap-6">
              <dt class="text-ink/72">{p.excursionLine} · {mode === "shared" ? `${people} × ${money(p.sharedPrice)}` : `${turnCount} × ${money(p.privatePrice)}`}</dt>
              <dd class="font-semibold">{money(excursion)}</dd>
            </div>
          )}
        </dl>
        <div class="mt-6 flex items-baseline justify-between gap-6 border-t border-ink/14 pt-6">
          <span class={legend}>{p.totalLabel}</span>
          <span class="text-[clamp(1.7rem,5vw,2.2rem)] leading-none font-semibold">{money(total)}</span>
        </div>
        {p.guests > 0 && (
          <p class="mt-3 text-right text-[.9rem] text-ink/64">≈ {money(total / p.guests)} {p.perGuestLabel}</p>
        )}
      </div>
    </div>
  );
}
