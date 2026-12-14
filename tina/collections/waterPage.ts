import type { Collection } from "tinacms";
import { doNotTranslate, seoField, textarea } from "../shared/fields";

/**
 * The Water activity page (`/<locale>/activities/water/`): scuba diving. One
 * document per language (content/waterPage/en.json); a language without one
 * shows the English text until /translate drafts it.
 *
 * `hideFromSearch` is the "draft" switch, read from the English document only:
 * while it is on, the page is `noindex` and out of the sitemap. The second
 * "Two ways to dive" card and the dive-sites grid have their own "hidden"
 * switches, and the team notes show only where PUBLIC_SHOW_DRAFT_NOTES=true (a
 * preview), never on the live site.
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

const waterPage: Collection = {
  name: "waterPage",
  label: "Water activity page",
  path: "content/waterPage",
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
            { value: "instructor", label: "Person (instructor)" },
            { value: "bag", label: "Bag (gear)" },
            { value: "dive", label: "Bubbles (diving)" },
            { value: "calendar", label: "Calendar" },
            { value: "price", label: "Price tag" },
          ],
          ui: doNotTranslate,
        },
      ],
    },
    {
      type: "object",
      name: "anchors",
      label: "Menu under the header (jumps to a section)",
      fields: [
        { type: "string", name: "ways", label: '"Two ways to dive" link' },
        { type: "string", name: "day", label: '"A dive day" link' },
        { type: "string", name: "where", label: '"Where we dive" link' },
        { type: "string", name: "first", label: '"First dive" link' },
        { type: "string", name: "gear", label: '"Gear" link' },
      ],
    },
    { ...photo("introPhoto", "Intro: tall photo next to the text") },
    { type: "string", name: "intro", label: "Intro", ui: textarea },
    { type: "string", name: "waysTitle", label: "Two ways: heading" },
    { type: "string", name: "waysText", label: "Two ways: text under the heading", ui: textarea },
    {
      type: "object",
      name: "waysCards",
      label: "Two ways: cards",
      list: true,
      ui: { itemProps: (item: Record<string, any>) => ({ label: item?.label || "Card" }) },
      fields: [
        { type: "string", name: "label", label: "Highlighted label" },
        { type: "string", name: "text", label: "Text", ui: textarea },
        { ...photo("photo", "Photo") },
        {
          type: "boolean",
          name: "hidden",
          label: "Hidden",
          description: "Turn on to keep this card off the page until it is confirmed.",
          ui: doNotTranslate,
        },
      ],
    },
    {
      type: "string",
      name: "waysDraftNote",
      label: "Two ways: note for the team (not public)",
      description: "Only shows on a preview where PUBLIC_SHOW_DRAFT_NOTES is on. Never on the live site.",
      ui: { ...textarea, ...doNotTranslate },
    },
    { type: "string", name: "dayTitle", label: "Dive day: heading" },
    {
      type: "object",
      name: "dayItems",
      label: "Dive day: steps",
      list: true,
      ui: { itemProps: (item: Record<string, any>) => ({ label: item?.day || "Step" }) },
      fields: [
        { type: "string", name: "day", label: "Moment", description: 'Shown in bold before the text, e.g. "Morning."' },
        { type: "string", name: "text", label: "Text", ui: textarea },
        { ...photo("photo", "Photo") },
      ],
    },
    { type: "string", name: "dayNote", label: "Dive day: small note under the steps", ui: textarea },
    { type: "string", name: "whereTitle", label: "Where we dive: heading" },
    { type: "string", name: "whereText", label: "Where we dive: text", ui: textarea },
    { ...photo("wherePhoto", "Where we dive: wide photo") },
    {
      type: "boolean",
      name: "whereGridHidden",
      label: "Dive sites grid: hidden",
      description: "Leave on until the list of dive sites is ready.",
      ui: doNotTranslate,
    },
    { type: "string", name: "whereGridText", label: "Dive sites grid: text above it", ui: textarea },
    {
      type: "object",
      name: "whereGrid",
      label: "Dive sites grid: sites (7)",
      list: true,
      ui: { itemProps: (item: Record<string, any>) => ({ label: item?.name || "Dive site" }) },
      fields: [
        { type: "string", name: "name", label: "Site name" },
        { type: "string", name: "line", label: "One line about it" },
        { type: "string", name: "duration", label: "Trip length it fits", description: "1, 3 or 5 days." },
        { ...photo("photo", "Photo") },
      ],
    },
    { ...photo("firstPhoto", "First dive: photo next to the text") },
    { type: "string", name: "firstTitle", label: "First dive: heading" },
    { type: "string", name: "firstText", label: "First dive: text", ui: textarea },
    { type: "string", name: "gearTitle", label: "Gear: heading" },
    { type: "string", name: "gearText", label: "Gear: text", ui: textarea },
    { type: "string", name: "gearNote", label: "Gear: extra line (own paragraph)", ui: textarea },
    { type: "string", name: "beforeTitle", label: "Before you sail: heading" },
    { type: "string", name: "beforeText", label: "Before you sail: text", ui: textarea },
    {
      type: "string",
      name: "beforeSteps",
      label: "Before you sail: the 3 steps",
      list: true,
      description: 'Written with their number, e.g. "1 · Book".',
    },
    { type: "string", name: "priceTitle", label: "Pricing: small label above" },
    { type: "string", name: "priceHighlight", label: "Pricing: highlighted line" },
    { type: "string", name: "priceText", label: "Pricing: sentence under it", ui: textarea },
    { ...photo("ctaPhoto", "Final section: wide background photo") },
    { type: "string", name: "ctaTitle", label: "Final section: heading" },
    { type: "string", name: "ctaText", label: "Final section: text", ui: textarea },
    { type: "string", name: "whatsappLabel", label: "Final section: WhatsApp button text" },
    { type: "string", name: "whatsappMessage", label: "Final section: WhatsApp message (optional)", ui: textarea },
    { type: "string", name: "contactLabel", label: "Final section: Contact button text" },
    { type: "string", name: "contactHref", label: "Final section: Contact button link", description: 'e.g. "/en/contact/".' },
    seoField(),
  ],
};

export default waterPage;
