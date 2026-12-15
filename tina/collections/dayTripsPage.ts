import type { Collection } from "tinacms";
import { doNotTranslate, seoField, textarea } from "../shared/fields";

/**
 * The Day Trips page (`/<locale>/day-trips/`): the experience of a day at sea.
 * One document per language (content/dayTripsPage/en.json); a language without
 * one shows the English text until /translate drafts it.
 *
 * `hideFromSearch` is the "draft" switch, read from the English document only:
 * while it is on, the page is `noindex` and out of the sitemap.
 */
const photo = (name: string, label: string) => ({
  type: "object" as const,
  name,
  label,
  fields: [
    { type: "image" as const, name: "image", label: "Photo" },
    { type: "string" as const, name: "imageAlt", label: "Photo alt text", description: "Describe what is in the photo, in a short sentence." },
    {
      type: "string" as const,
      name: "imageNote",
      label: "Placeholder text while there is no photo",
      description: 'Shown in the photo space until a photo is added, e.g. "[FOTO PENDIENTE: …]".',
      ui: doNotTranslate,
    },
  ],
});

const dayTripsPage: Collection = {
  name: "dayTripsPage",
  label: "Day Trips page",
  path: "content/dayTripsPage",
  format: "json",
  ui: {
    allowedActions: { delete: false },
  },
  fields: [
    {
      type: "boolean",
      name: "hideFromSearch",
      label: "Draft: hide this page",
      description: "Leave on until the page is ready. While it is on, the page is hidden from Google and the sitemap. Only the English document's switch counts.",
      ui: doNotTranslate,
    },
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
    { type: "string", name: "intro", label: "Intro", ui: textarea },
    { ...photo("introPhoto", "Intro: tall photo next to the text") },
    { type: "string", name: "tripsEyebrow", label: "Experiences: small label above the heading" },
    { type: "string", name: "tripsTitle", label: "Experiences: heading" },
    {
      type: "object",
      name: "trips",
      label: "The three experiences: cards",
      list: true,
      ui: { itemProps: (item: Record<string, any>) => ({ label: item?.name || "Experience" }) },
      fields: [
        { type: "string", name: "name", label: "Name" },
        { type: "string", name: "duration", label: "How long", description: 'e.g. "3 hours".' },
        { type: "string", name: "text", label: "Text", ui: textarea },
        {
          type: "object",
          name: "prices",
          label: "Prices for the quote calculator (one row per boat and group size)",
          list: true,
          ui: { itemProps: (item: Record<string, any>) => ({ label: `${item?.boat ?? "Boat"} · ${item?.guestsFrom ?? "?"}-${item?.guestsTo ?? "?"} guests · $${item?.price ?? "?"}` }) },
          fields: [
            {
              type: "string",
              name: "boat",
              label: "Boat",
              options: [
                { value: "classic", label: "Classic sailboat" },
                { value: "yacht", label: "Sailing yacht" },
                { value: "catamaran", label: "Catamaran" },
              ],
              ui: doNotTranslate,
            },
            { type: "number", name: "guestsFrom", label: "From how many guests", ui: doNotTranslate },
            { type: "number", name: "guestsTo", label: "Up to how many guests", ui: doNotTranslate },
            { type: "number", name: "price", label: "Price per boat (USD)", ui: doNotTranslate },
          ],
        },
        { ...photo("photo", "Photo") },
      ],
    },
    { type: "string", name: "tripsNote", label: "Experiences: line under the cards", ui: textarea },
    { type: "string", name: "onboardTitle", label: "On board: heading" },
    { type: "string", name: "onboardItems", label: "On board: what is included", list: true },
    { type: "string", name: "notOnboardTitle", label: "Not on board: heading" },
    { type: "string", name: "notOnboardItems", label: "Not on board: what is not included", list: true },
    { type: "string", name: "boatsTitle", label: "Boats: heading" },
    { type: "string", name: "boatsDotsLabel", label: "Boats: label for the slider dots (screen readers)", description: 'Read out before each dot\'s number, e.g. "Go to boat" -> "Go to boat 2".' },
    {
      type: "object",
      name: "boats",
      label: "Boats: cards",
      list: true,
      ui: { itemProps: (item: Record<string, any>) => ({ label: item?.name || "Boat" }) },
      fields: [
        {
          type: "string",
          name: "id",
          label: "Which boat (for the quote calculator)",
          options: [
            { value: "classic", label: "Classic sailboat" },
            { value: "yacht", label: "Sailing yacht" },
            { value: "catamaran", label: "Catamaran" },
          ],
          ui: doNotTranslate,
        },
        { type: "string", name: "name", label: "Type of boat" },
        { type: "string", name: "size", label: "Length", description: 'e.g. "38 ft".' },
        { type: "string", name: "text", label: "Text", ui: textarea },
        { ...photo("photo", "Photo") },
      ],
    },
    { type: "string", name: "boatsNote", label: "Boats: line under the cards", ui: textarea },
    { type: "string", name: "addTitle", label: "Add to your day: heading" },
    {
      type: "object",
      name: "addItems",
      label: "Add to your day: links",
      list: true,
      ui: { itemProps: (item: Record<string, any>) => ({ label: item?.label || "Link" }) },
      fields: [
        { type: "string", name: "label", label: "Text" },
        { type: "string", name: "href", label: "Link", description: 'e.g. "/en/activities/water/".', ui: doNotTranslate },
        { ...photo("photo", "Photo") },
        { type: "number", name: "extraPrice", label: "Quote calculator: price per person (USD)", description: "Added to the quote total for each guest. Leave empty if there is no price yet (it shows the TBC tag).", ui: doNotTranslate },
        { type: "string", name: "extraPriceText", label: "Quote calculator: price as shown", description: 'e.g. "$180-$220". Leave empty to show the price above.', ui: doNotTranslate },
      ],
    },
    { type: "string", name: "addNote", label: "Add to your day: line under the links", ui: textarea },
    { type: "string", name: "quoteTitle", label: "Quote: heading" },
    { type: "string", name: "quoteExperienceLabel", label: "Quote: label for the experience" },
    { type: "string", name: "quoteBoatLabel", label: "Quote: label for the boat" },
    { type: "string", name: "quoteGuestsLabel", label: "Quote: label for the number of guests" },
    { type: "string", name: "quoteDateLabel", label: "Quote: label for the date" },
    { type: "string", name: "quoteExtrasLabel", label: "Quote: label for the extra activities" },
    { type: "string", name: "quotePerBoat", label: "Quote: text after the price", description: 'e.g. "per boat".' },
    { type: "string", name: "quotePerPerson", label: "Quote: text after the price per person", description: 'e.g. "per person".' },
    { type: "string", name: "quoteNote", label: "Quote: small note under the price", ui: textarea },
    { type: "string", name: "quoteExtrasNote", label: "Quote: small note next to the extra activities", description: 'e.g. "Paid separately".' },
    { type: "string", name: "quoteExtrasTotalLabel", label: "Quote: label for the extra activities total" },
    { type: "string", name: "quoteTotalLabel", label: "Quote: label for the estimated total" },
    { type: "string", name: "quoteTbc", label: "Quote: tag next to a price that is not final", description: 'e.g. "TBC".' },
    { type: "string", name: "quoteButton", label: "Quote: WhatsApp button text" },
    {
      type: "string",
      name: "quoteMessage",
      label: "Quote: WhatsApp message",
      description: "Use {experience}, {boat}, {guests}, {date} and {extras}; they are filled in with what the visitor chose.",
      ui: textarea,
    },
    { ...photo("nightPhoto", "Stay the night: background photo") },
    { type: "string", name: "nightTitle", label: "Stay the night: heading" },
    { type: "string", name: "nightText", label: "Stay the night: text", ui: textarea },
    { type: "string", name: "nightButton", label: "Stay the night: button text" },
    { type: "string", name: "nightHref", label: "Stay the night: button link", description: 'e.g. "/en/sail-with-us/".', ui: doNotTranslate },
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
    { ...photo("ctaPhoto", "Final section: wide background photo") },
    { type: "string", name: "ctaTitle", label: "Final section: heading" },
    { type: "string", name: "ctaText", label: "Final section: text", ui: textarea },
    { type: "string", name: "whatsappLabel", label: "Final section: WhatsApp button text" },
    { type: "string", name: "whatsappMessage", label: "Final section: WhatsApp message (optional)", ui: textarea },
    { type: "string", name: "contactLabel", label: "Final section: Contact button text" },
    { type: "string", name: "contactHref", label: "Final section: Contact button link", description: 'e.g. "/en/contact/".', ui: doNotTranslate },
    seoField(),
  ],
};

export default dayTripsPage;
