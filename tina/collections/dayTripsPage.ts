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
    { type: "string", name: "pricesLabel", label: "Experiences: text of the price drop-down", description: 'e.g. "Prices per boat".' },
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
          name: "options",
          label: "Price options (shown when the visitor opens the price drop-down)",
          list: true,
          ui: { itemProps: (item: Record<string, any>) => ({ label: item?.label || "Option" }) },
          fields: [
            { type: "string", name: "label", label: "Boat and group size", description: 'e.g. "Classic sailboat · 2 to 4 guests".' },
            { type: "string", name: "price", label: "Price", description: 'e.g. "$1,050".', ui: doNotTranslate },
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
    {
      type: "object",
      name: "boats",
      label: "Boats: cards",
      list: true,
      ui: { itemProps: (item: Record<string, any>) => ({ label: item?.name || "Boat" }) },
      fields: [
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
      ],
    },
    { type: "string", name: "addNote", label: "Add to your day: line under the links", ui: textarea },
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
