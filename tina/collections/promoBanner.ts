import type { Collection } from "tinacms";
import { doNotTranslate } from "../shared/fields";

/**
 * The thin announcement strip at the very top of every page
 * (src/components/PromoBanner.astro). One document per language
 * (content/promoBanner/en.json). A language that has no document yet shows
 * the English one (loadPromoBanner), until /translate drafts it.
 *
 * `hideFrom` is read twice: at build time (the strip isn't rendered once the
 * date has passed) and in the visitor's browser (so it disappears on its own,
 * without waiting for a new deploy). Mexico City is UTC-6 all year.
 */
const promoBanner: Collection = {
  name: "promoBanner",
  label: "Promo banner",
  path: "content/promoBanner",
  format: "json",
  fields: [
    {
      type: "string",
      name: "text",
      label: "Text",
      required: true,
      description: "The one-line message, shown on tablets and computers.",
    },
    {
      type: "string",
      name: "shortText",
      label: "Short text (phones)",
      description: "A shorter version so it still fits on one line on a phone. Leave empty to use the text above.",
    },
    {
      type: "string",
      name: "href",
      label: "Link",
      required: true,
      description: 'Where the whole banner goes when clicked, e.g. "/en/contact/".',
    },
    {
      type: "string",
      name: "closeLabel",
      label: "Close button label",
      description: 'Read aloud by screen readers for the X, e.g. "Close announcement".',
    },
    {
      type: "string",
      name: "hideFrom",
      label: "Hide from (date and time)",
      description:
        'The banner disappears by itself from this moment, written as 2027-01-01T00:00:00-06:00 (the -06:00 is Mexico City time). Leave empty to keep it showing.',
      ui: doNotTranslate,
    },
  ],
};

export default promoBanner;
