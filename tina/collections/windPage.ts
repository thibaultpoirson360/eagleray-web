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
      type: "string",
      name: "intro",
      label: "Intro",
      ui: textarea,
      description: "Leave an empty line between paragraphs.",
    },
    { type: "string", name: "startTitle", label: "Table: heading" },
    {
      type: "object",
      name: "startColumns",
      label: "Table: column titles",
      fields: [
        { type: "string", name: "level", label: "First column" },
        { type: "string", name: "kite", label: "Second column" },
        { type: "string", name: "wing", label: "Third column" },
      ],
    },
    {
      type: "object",
      name: "startRows",
      label: "Table: rows",
      list: true,
      ui: { itemProps: (item: Record<string, any>) => ({ label: item?.level || "Row" }) },
      fields: [
        { type: "string", name: "level", label: "Level" },
        { type: "string", name: "kite", label: "Kite", ui: textarea },
        { type: "string", name: "wing", label: "Wing foil", ui: textarea },
      ],
    },
    { type: "string", name: "startNote", label: "Text under the table", ui: textarea },
    { type: "string", name: "ventanaTitle", label: "La Ventana: heading" },
    { type: "string", name: "ventanaText", label: "La Ventana: text", ui: textarea },
    { ...photo("ventanaPhotoA", "La Ventana: first photo") },
    { ...photo("ventanaPhotoB", "La Ventana: second photo") },
    { type: "string", name: "weekendTitle", label: "Weekend: heading" },
    { type: "string", name: "weekendIntro", label: "Weekend: opening text", ui: textarea },
    {
      type: "object",
      name: "weekendDays",
      label: "Weekend: days",
      list: true,
      ui: { itemProps: (item: Record<string, any>) => ({ label: item?.day || "Day" }) },
      fields: [
        { type: "string", name: "day", label: "Day", description: 'Shown in bold before the text, e.g. "Friday."' },
        { type: "string", name: "text", label: "Text", ui: textarea },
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
    { type: "string", name: "beforeTitle", label: "Before you sail: heading" },
    { type: "string", name: "beforeText", label: "Before you sail: text", ui: textarea },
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
