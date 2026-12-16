import type { Collection } from "tinacms";
import { doNotTranslate, textarea } from "../shared/fields";

/**
 * The Day Trip Catamaran page (`/<locale>/day-trip-catamaran/`): one private day
 * on a catamaran, from La Paz to Isla Espíritu Santo and Balandra. English only
 * for now (content/dayTripCatamaranPage/en.json). The page is always hidden from
 * Google and the sitemap, and is not in the menu.
 *
 * The price is not typed here: it is read from the Day Trips page ("A day in
 * Espíritu Santo", Catamaran option), so there is one place to change it.
 */
const photo = (name: string, label: string) => ({
  type: "object" as const,
  name,
  label,
  fields: [
    { type: "image" as const, name: "image", label: "Photo" },
    { type: "string" as const, name: "imageAlt", label: "Photo alt text", description: "Describe what is in the photo, in a short sentence." },
  ],
});

const dayTripCatamaranPage: Collection = {
  name: "dayTripCatamaranPage",
  label: "Day Trip Catamaran page",
  path: "content/dayTripCatamaranPage",
  format: "json",
  ui: {
    allowedActions: { delete: false },
  },
  fields: [
    { type: "string", name: "title", label: "Title (h1)", required: true },
    { type: "string", name: "subtitle", label: "Subtitle under the title", ui: textarea },
    { type: "image", name: "heroImage", label: "Hero photo" },
    { type: "string", name: "heroImageAlt", label: "Hero photo alt text" },
    {
      type: "object",
      name: "facts",
      label: "Strip under the hero (4 short facts)",
      list: true,
      ui: { itemProps: (item: Record<string, any>) => ({ label: item?.label || "Fact" }) },
      fields: [
        { type: "string", name: "label", label: "Text" },
        {
          type: "string",
          name: "icon",
          label: "Icon",
          options: [
            { value: "group", label: "Two people (your group)" },
            { value: "crew", label: "Anchor (the crew)" },
            { value: "lunch", label: "Fork and knife (food)" },
            { value: "clock", label: "Clock (hours)" },
            { value: "sun", label: "Sun" },
            { value: "waves", label: "Waves" },
          ],
          ui: doNotTranslate,
        },
      ],
    },

    // The video
    { type: "string", name: "videoTitle", label: "Video: heading" },
    { type: "string", name: "videoUrl", label: "Video: YouTube link", description: "A normal YouTube link. It loads only after the visitor allows it, and never starts by itself." },
    photo("videoCover", "Video: cover photo (shown before it loads)"),
    { type: "string", name: "videoLoadLabel", label: "Video: button text before it loads" },
    { type: "string", name: "videoConsentNote", label: "Video: line about YouTube", ui: textarea },

    // The boat
    { type: "string", name: "boatTitle", label: "The boat: heading" },
    { type: "string", name: "boatIntro", label: "The boat: intro text", ui: textarea },
    {
      type: "object",
      name: "zones",
      label: "The boat: photos by area (one block per area of the boat)",
      list: true,
      ui: { itemProps: (item: Record<string, any>) => ({ label: item?.name || "Area" }) },
      fields: [
        { type: "string", name: "name", label: "Area of the boat", description: 'e.g. "Outdoor dining".' },
        { type: "string", name: "caption", label: "Short caption", ui: textarea },
        {
          type: "object",
          name: "photos",
          label: "Photos (the first one is shown larger)",
          list: true,
          ui: { itemProps: (item: Record<string, any>) => ({ label: item?.imageAlt || "Photo" }) },
          fields: [
            { type: "image", name: "image", label: "Photo" },
            { type: "string", name: "imageAlt", label: "Photo alt text", description: "Describe what is in the photo, in a short sentence." },
            {
              type: "boolean",
              name: "small",
              label: "Small photo: show it small, do not enlarge on click",
              description: "Turn on for photos that are under 800 px wide, so they never look blurry.",
              ui: doNotTranslate,
            },
          ],
        },
      ],
    },
    { type: "string", name: "specsTitle", label: "Boat facts: heading" },
    { type: "string", name: "specs", label: "Boat facts: lines", list: true },
    { type: "string", name: "specsNote", label: "Boat facts: line under the list", ui: textarea },
    { ...photo("plan", "Deck plan: photo") },
    { type: "string", name: "planCaption", label: "Deck plan: caption" },

    // Your day
    { type: "string", name: "dayTitle", label: "Your day: heading" },
    { type: "string", name: "dayNote", label: "Your day: line under the heading", ui: textarea },
    {
      type: "object",
      name: "steps",
      label: "Your day: steps, in order",
      list: true,
      ui: { itemProps: (item: Record<string, any>) => ({ label: item?.title || "Step" }) },
      fields: [
        { type: "string", name: "time", label: "When", description: 'e.g. "About 9:00" or "Morning".' },
        { type: "string", name: "title", label: "Title" },
        { type: "string", name: "text", label: "Text", ui: textarea },
        {
          type: "object",
          name: "photos",
          label: "Photos (optional; the first one is shown larger)",
          list: true,
          ui: { itemProps: (item: Record<string, any>) => ({ label: item?.imageAlt || "Photo" }) },
          fields: [
            { type: "image", name: "image", label: "Photo" },
            { type: "string", name: "imageAlt", label: "Photo alt text" },
          ],
        },
      ],
    },
    { type: "string", name: "placesNote", label: "Your day: line about the protected places", ui: textarea },

    // Lunch
    { type: "string", name: "lunchTitle", label: "Lunch: heading" },
    { type: "string", name: "lunchText", label: "Lunch: text", ui: textarea },
    { type: "string", name: "lunchNote", label: "Lunch: extra line (optional)", ui: textarea },
    {
      type: "object",
      name: "lunchPhotos",
      label: "Lunch: photos",
      list: true,
      ui: { itemProps: (item: Record<string, any>) => ({ label: item?.imageAlt || "Photo" }) },
      fields: [
        { type: "image", name: "image", label: "Photo" },
        { type: "string", name: "imageAlt", label: "Photo alt text" },
      ],
    },

    // Wine on board (inside the lunch section)
    { type: "string", name: "wineTitle", label: "Wine on board: heading" },
    { type: "string", name: "wineText", label: "Wine on board: text", ui: textarea },
    { type: "string", name: "winePriceLine", label: "Wine on board: price line" },
    photo("winePhoto", "Wine on board: photo"),
    { type: "string", name: "winePhotoCaption", label: "Wine on board: photo caption" },
    {
      type: "object",
      name: "wines",
      label: "Wine on board: example wines",
      list: true,
      ui: { itemProps: (item: Record<string, any>) => ({ label: item?.name || "Wine" }) },
      fields: [
        { type: "string", name: "kind", label: "Type (Rosé, White, Red, Sparkling…)" },
        { type: "string", name: "name", label: "Wine", ui: doNotTranslate },
        { type: "string", name: "origin", label: "Country and region" },
        { type: "string", name: "text", label: "One line about it", ui: textarea },
      ],
    },

    // Gear
    { type: "string", name: "gearTitle", label: "On board: heading" },
    {
      type: "object",
      name: "gearGroups",
      label: "On board: groups of gear",
      list: true,
      ui: { itemProps: (item: Record<string, any>) => ({ label: item?.title || "Group" }) },
      fields: [
        { type: "string", name: "title", label: "Group name", description: 'e.g. "In the water".' },
        {
          type: "string",
          name: "icon",
          label: "Icon",
          options: [
            { value: "waves", label: "Waves" },
            { value: "sun", label: "Sun" },
            { value: "crew", label: "Anchor" },
            { value: "group", label: "Two people" },
          ],
          ui: doNotTranslate,
        },
        { type: "string", name: "items", label: "Items", list: true },
      ],
    },

    // Price
    { type: "string", name: "priceTitle", label: "Price: heading" },
    { type: "number", name: "priceGuests", label: "Price: number of guests the boat takes", description: "Used for \"up to 8 guests\" and to work out the price per guest.", ui: doNotTranslate },
    { type: "string", name: "priceCurrency", label: "Price: currency written before the amount", description: 'Leave empty for "$". The Spanish page uses "US$".', ui: doNotTranslate },
    { type: "string", name: "priceBoatLabel", label: "Price: words after the price", description: 'e.g. "per boat".' },
    { type: "string", name: "priceGuestsLine", label: "Price: guests line", description: 'Use {guests} for the number, e.g. "up to {guests} guests".' },
    { type: "string", name: "pricePerGuestLine", label: "Price: per guest line", description: 'Use {price} and {guests}, e.g. "from {price} per guest at {guests}".' },
    { type: "string", name: "includedTitle", label: "Included: heading" },
    { type: "string", name: "included", label: "Included: list", list: true },
    { type: "string", name: "notIncludedTitle", label: "Not included: heading" },
    { type: "string", name: "notIncluded", label: "Not included: list", list: true },

    // Add-ons
    { type: "string", name: "addonsTitle", label: "Add-ons: heading" },
    {
      type: "object",
      name: "addons",
      label: "Add-ons: cards",
      list: true,
      ui: { itemProps: (item: Record<string, any>) => ({ label: item?.name || "Add-on" }) },
      fields: [
        { type: "string", name: "name", label: "Name" },
        { type: "string", name: "group", label: "Group", description: "Paid separately, or Included in the day.", ui: doNotTranslate, options: [{ value: "paid", label: "Paid separately" }, { value: "included", label: "Included" }] },
        { type: "string", name: "badge", label: "Badge (not shown)", description: "No longer shown on the page." },
        { type: "string", name: "text", label: "Text", ui: textarea },
        { type: "string", name: "price", label: "Price line", description: 'e.g. "Price on request" or "Included".' },
        { type: "string", name: "contactMessage", label: "WhatsApp message", description: "The message the button writes for the visitor.", ui: textarea },
        { type: "string", name: "linkHref", label: "Button goes to a place on this page (optional)", description: 'e.g. "#wine". Replaces the WhatsApp button for this card.' },
        { type: "string", name: "linkLabel", label: "Text of that button" },
        { type: "string", name: "pending", label: "Reminder while the price is not final", description: "Shown on the page in small type. Leave empty once the price is confirmed.", ui: doNotTranslate },
        { ...photo("photo", "Photo") },
      ],
    },
    { type: "string", name: "addonsPaidLabel", label: "Add-ons: label above the paid cards" },
    { type: "string", name: "addonsIncludedLabel", label: "Add-ons: label above the included cards" },
    { type: "string", name: "addonsButtonLabel", label: "Add-ons: button text on the cards" },
    { type: "string", name: "addonsNote", label: "Add-ons: note under the cards", ui: textarea },

    // FAQ
    { type: "string", name: "faqTitle", label: "Good to know: heading" },
    {
      type: "object",
      name: "faq",
      label: "Good to know: questions",
      list: true,
      ui: { itemProps: (item: Record<string, any>) => ({ label: item?.question || "Question" }) },
      fields: [
        { type: "string", name: "question", label: "Question" },
        { type: "string", name: "answer", label: "Answer", ui: textarea },
      ],
    },

    // Final call to action
    { ...photo("ctaPhoto", "Final section: wide background photo") },
    { type: "string", name: "ctaTitle", label: "Final section: heading" },
    { type: "string", name: "ctaText", label: "Final section: text", ui: textarea },
    { type: "string", name: "signature", label: "Final section: signature line" },
    { type: "string", name: "whatsappLabel", label: "Final section: WhatsApp button text" },
    { type: "string", name: "whatsappMessage", label: "Final section: WhatsApp message", ui: textarea },
    { type: "string", name: "contactLabel", label: "Final section: Contact button text" },
    { type: "string", name: "contactHref", label: "Final section: Contact button link", description: 'e.g. "/en/contact/".', ui: doNotTranslate },
  ],
};

export default dayTripCatamaranPage;
