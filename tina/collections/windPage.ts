import type { Collection } from "tinacms";
import { doNotTranslate, seoField, textarea } from "../shared/fields";

/**
 * The Wind activity page (`/<locale>/activities/wind/`): kite and wing foil.
 * One document per language (content/windPage/en.json); a language without one
 * shows the English text until /translate drafts it.
 *
 * `hideFromSearch` is the "draft" switch, read from the English document only:
 * while it is on, the page is `noindex` and out of the sitemap. The "Kite &
 * Wine" block has its own "hidden" switch, and the captain's note shows only
 * where PUBLIC_SHOW_DRAFT_NOTES=true (a preview), never on the live site.
 */
const photo = (name: string, label: string) => ({
  type: "object" as const,
  name,
  label,
  fields: [
    { type: "image" as const, name: "image", label: "Photo" },
    { type: "string" as const, name: "imageAlt", label: "Photo alt text" },
    {
      type: "string" as const,
      name: "imageNote",
      label: "Placeholder text while there is no photo",
      description: 'Shown in the photo space until a photo is added, e.g. "[FOTO PENDIENTE: La Ventana]".',
      ui: doNotTranslate,
    },
  ],
});

const windPage: Collection = {
  name: "windPage",
  label: "Wind activity page",
  path: "content/windPage",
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
            { value: "lessons", label: "Sailboat (lessons)" },
            { value: "wing", label: "Wing" },
            { value: "kite", label: "Kite" },
            { value: "calendar", label: "Calendar" },
            { value: "price", label: "Price tag" },
          ],
          ui: doNotTranslate,
        },
      ],
    },
    { ...photo("introPhoto", "Intro: tall photo next to the text") },
    {
      type: "string",
      name: "intro",
      label: "Intro",
      ui: textarea,
      description: "Leave an empty line between paragraphs.",
    },
    {
      type: "object",
      name: "anchors",
      label: "Menu under the header (jumps to a section)",
      fields: [
        { type: "string", name: "start", label: '"Where you start" link' },
        { type: "string", name: "ventana", label: '"La Ventana" link' },
        { type: "string", name: "weekend", label: '"The weekend" link' },
        { type: "string", name: "gear", label: '"Gear" link' },
      ],
    },
    { type: "string", name: "startTitle", label: "Levels: heading" },
    { type: "string", name: "startTagBeach", label: 'Levels: label "Starts from the beach"' },
    { type: "string", name: "startTagBoat", label: 'Levels: label "Starts from the boat"' },
    { ...photo("startKitePhoto", "Levels: small photo on the Kite card") },
    { ...photo("startWingPhoto", "Levels: small photo on the Wing foil card") },
    {
      type: "object",
      name: "startColumns",
      label: "Levels: card titles (Kite, Wing foil)",
      fields: [
        { type: "string", name: "level", label: "First column" },
        { type: "string", name: "kite", label: "Second column" },
        { type: "string", name: "wing", label: "Third column" },
      ],
    },
    {
      type: "object",
      name: "startRows",
      label: "Levels: one row per level (up to 4)",
      list: true,
      ui: { itemProps: (item: Record<string, any>) => ({ label: item?.level || "Row" }) },
      fields: [
        { type: "string", name: "level", label: "Level" },
        { type: "string", name: "kite", label: "Kite", ui: textarea },
        { type: "string", name: "wing", label: "Wing foil", ui: textarea },
        {
          type: "string",
          name: "kiteStart",
          label: "Kite starts from",
          options: [
            { value: "beach", label: "The beach" },
            { value: "boat", label: "The boat" },
          ],
          ui: doNotTranslate,
        },
        {
          type: "string",
          name: "wingStart",
          label: "Wing foil starts from",
          options: [
            { value: "beach", label: "The beach" },
            { value: "boat", label: "The boat" },
          ],
          ui: doNotTranslate,
        },
      ],
    },
    { type: "string", name: "startNote", label: "Text under the levels", ui: textarea },
    { type: "string", name: "ventanaTitle", label: "La Ventana: heading" },
    { type: "string", name: "ventanaText", label: "La Ventana: text", ui: textarea },
    { ...photo("ventanaPhotoA", "La Ventana: first photo") },
    { ...photo("ventanaPhotoB", "La Ventana: second photo (the restaurant)") },
    { ...photo("ventanaPhotoC", "La Ventana: third photo (kite on the beach)") },
    {
      type: "string",
      name: "ventanaPlaces",
      label: "La Ventana: place names on the restaurant photo",
      list: true,
      ui: doNotTranslate,
    },
    { type: "string", name: "weekendTitle", label: "Weekend: heading" },
    { type: "string", name: "weekendIntro", label: "Weekend: opening text", ui: textarea },
    {
      type: "string",
      name: "weekendMap",
      label: "Weekend: the three places on the map (in order)",
      list: true,
    },
    {
      type: "object",
      name: "weekendDays",
      label: "Weekend: days",
      list: true,
      ui: { itemProps: (item: Record<string, any>) => ({ label: item?.day || "Day" }) },
      fields: [
        { type: "string", name: "day", label: "Day", description: 'Shown in bold before the text, e.g. "Friday."' },
        { type: "string", name: "text", label: "Text", ui: textarea },
        { ...photo("photo", "Photo") },
      ],
    },
    { type: "string", name: "weekendOutro", label: "Weekend: closing text", ui: textarea },
    {
      type: "string",
      name: "weekendDraftNote",
      label: "Weekend: note for the team (not public)",
      description: "Only shows on a preview where PUBLIC_SHOW_DRAFT_NOTES is on. Never on the live site.",
      ui: { ...textarea, ...doNotTranslate },
    },
    { type: "string", name: "ownTitle", label: "Ride on your own: heading" },
    { type: "string", name: "ownText", label: "Ride on your own: text", ui: textarea },
    { type: "string", name: "gearTitle", label: "Gear: heading" },
    { type: "string", name: "gearText", label: "Gear: text", ui: textarea },
    { type: "string", name: "priceHighlight", label: "Price: highlighted line", description: 'The one line that stands out, e.g. "From $360 per person per day on top of your expedition".' },
    { type: "string", name: "priceText", label: "Price: sentence under it", ui: textarea },
    { type: "string", name: "priceButton", label: "Price: WhatsApp button text", description: 'e.g. "Ask for a quote".' },
    { type: "string", name: "priceMessage", label: "Price: WhatsApp message (optional)", ui: textarea },
    { type: "string", name: "beforeTitle", label: "Before you sail: heading" },
    { type: "string", name: "beforeText", label: "Before you sail: text", ui: textarea },
    {
      type: "string",
      name: "beforeSteps",
      label: "Before you sail: the 3 steps",
      list: true,
      description: 'Written with their number, e.g. "1 · Book".',
    },
    {
      type: "boolean",
      name: "wineHidden",
      label: "Kite & Wine block: hidden",
      description: "Leave on until the Kite & Wine page is ready.",
      ui: doNotTranslate,
    },
    { type: "string", name: "wineTitle", label: "Kite & Wine: heading" },
    { type: "string", name: "wineText", label: "Kite & Wine: text", ui: textarea, description: "Anything written as [PENDIENTE…] is never shown." },
    { type: "string", name: "wineButtonLabel", label: "Kite & Wine: button text" },
    { type: "string", name: "wineButtonHref", label: "Kite & Wine: button link", description: 'The Kite & Wine page, e.g. "/en/landing/kite-and-wine/". The button shows once this is filled.' },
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

export default windPage;
