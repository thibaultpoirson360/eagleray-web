/**
 * The boat switch of a day-tour proposal (ProposalBoatSwitch.astro): picks
 * which boat's blocks are visible, with a soft fade and no reload. The link
 * can carry #sail or #powercat (or any boat's link name) to open one
 * directly; #pricing opens the price block of the chosen boat.
 */
const root = document.querySelector<HTMLElement>("[data-boat-switch]");

if (root) {
  const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-boat-panel]"));
  const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-boat-card]"));
  const links = Array.from(root.querySelectorAll<HTMLElement>("[data-boat-bar] [data-boat-pick]"));
  const slugs = panels.map((p) => p.dataset.boatPanel as string);
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let active = root.dataset.boatActive ?? slugs[0];

  const mark = (slug: string) => {
    cards.forEach((c) => c.setAttribute("data-selected", String(c.dataset.boatCard === slug)));
    links.forEach((l) => (l.dataset.boatPick === slug ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current")));
    root.dataset.boatActive = slug;
  };

  const select = (slug: string, opts: { animate?: boolean; scroll?: boolean; hash?: boolean } = {}) => {
    if (!slugs.includes(slug)) return;
    const { animate = true, scroll = false, hash = true } = opts;
    const from = panels.find((p) => p.dataset.boatPanel === active);
    const to = panels.find((p) => p.dataset.boatPanel === slug)!;
    const changed = slug !== active;
    active = slug;
    mark(slug);
    if (hash) history.replaceState(null, "", `#${slug}`);
    if (changed && from) {
      if (animate && !reduced()) {
        from.style.opacity = "0";
        window.setTimeout(() => {
          from.hidden = true;
          from.style.opacity = "";
          to.style.opacity = "0";
          to.hidden = false;
          requestAnimationFrame(() => requestAnimationFrame(() => (to.style.opacity = "1")));
          window.setTimeout(() => (to.style.opacity = ""), 350);
        }, 250);
      } else {
        from.hidden = true;
        to.hidden = false;
      }
    }
    if (scroll) {
      const go = () => to.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
      changed && animate && !reduced() ? window.setTimeout(go, 280) : go();
    }
  };

  // The bar switches in place. A click anywhere on a card (its button included) picks that boat and goes to its blocks.
  links.forEach((el) =>
    el.addEventListener("click", (e) => {
      e.preventDefault();
      select(el.dataset.boatPick as string);
    }),
  );
  cards.forEach((card) =>
    card.addEventListener("click", (e) => {
      if ((e.target as HTMLElement).closest("a")) e.preventDefault();
      select(card.dataset.boatCard as string, { scroll: true });
    }),
  );

  // Any link to #pricing (e.g. the opening photo's button) opens the price block of the chosen boat.
  const openPrice = () => {
    const price = root.querySelector<HTMLDetailsElement>(`#price-${active}`);
    if (!price) return;
    price.open = true;
    price.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
  };
  document.querySelectorAll<HTMLAnchorElement>('a[href="#pricing"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      openPrice();
    }),
  );

  const fromHash = () => {
    const h = location.hash.replace("#", "");
    if (slugs.includes(h)) {
      select(h, { animate: false, hash: false });
      return true;
    }
    if (h === "pricing") openPrice();
    return false;
  };
  fromHash();
  window.addEventListener("hashchange", fromHash);
}
