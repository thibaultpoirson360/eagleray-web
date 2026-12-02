import type { Collection } from "tinacms";
import { doNotTranslate, seoField, textarea } from "../shared/fields";

/**
 * The Activities page (`/<locale>/activities/`): a short intro, one card per
 * activity (same card design as the expedition cards on Sail with Us) and a
 * WhatsApp button. One document per language (content/activitiesPage/en.json);
 * a language without one shows the English text until /translate drafts it.
 *
 * `hideFromSearch` is the "draft" switch, read from the English document only:
 * while it is on, the page is `noindex`, stays out of the sitemap, and the
 * "See activities" links on Sail with Us are not shown. Turn it off when the
 * Wind and Water pages are ready.
 */
const activitiesPage: Collection = {
  name: "activitiesPage",
  label: "Activities page",
  path: "content/activitiesPage",
  format: "json",
  ui: {
    allowedActions: { delete: false },
  },
  fields: [
    {
      type: "boolean",
      name: "hideFromSearch",
      label: "Draft: hide this page",
      description:
        'Leave on until the Wind and Water pages are ready. While it is on, the page is hidden from Google and the "See activities" links on Sail with Us do not show. Only the English document\'s switch counts.',
      ui: doNotTranslate,
    },
    { type: "string", name: "title", label: "Title (h1)", required: true },
    { type: "string", name: "intro", label: "Intro (2 sentences)", ui: textarea },
    {
      type: "object",
      name: "cards",
      label: "Activity cards (Wind, Water…)",
      list: true,
      ui: {
        itemProps: (item: Record<string, any>) => ({ label: item?.name || "Activity" }),
      },
      fields: [
        { type: "string", name: "name", label: "Name", required: true },
        { type: "string", name: "description", label: "Short description (1-2 lines)", ui: textarea },
        { type: "image", name: "image", label: "Card photo" },
        { type: "string", name: "imageAlt", label: "Card photo alt text" },
        {
          type: "string",
          name: "imageNote",
          label: "Placeholder text while there is no photo",
          description: 'Shown in the photo space until a photo is added, e.g. "[FOTO PENDIENTE]".',
          ui: doNotTranslate,
        },
        {
          type: "object",
          name: "items",
          label: "Activities inside this card",
          description: 'The activities listed on the card, e.g. "Kite" and "Wing Foil" under Wind.',
          list: true,
          ui: {
            itemProps: (item: Record<string, any>) => ({ label: item?.name || "Activity" }),
          },
          fields: [
            { type: "string", name: "name", label: "Name", required: true },
            {
              type: "boolean",
              name: "comingSoon",
              label: "Coming soon",
              description: 'Shows the "Coming soon" label next to it and dims it.',
            },
          ],
        },
        {
          type: "string",
          name: "href",
          label: "Link to the activity page",
          description: 'e.g. "/en/activities/wind/". Leave empty for a card that is not clickable.',
        },
        {
          type: "boolean",
          name: "comingSoon",
          label: "Coming soon",
          description: "Shows the “Coming soon” label and a dimmed card. The card is not clickable.",
        },
      ],
    },
    { type: "string", name: "linkLabel", label: "Button on each clickable card", description: 'e.g. "Learn more".' },
    { type: "string", name: "comingSoonLabel", label: '"Coming soon" label', description: 'Shown on the photo of a card marked "Coming soon".' },
    { type: "string", name: "ctaTitle", label: "Final section: heading" },
    { type: "string", name: "ctaText", label: "Final section: text", ui: textarea },
    { type: "string", name: "ctaButton", label: "Final section: WhatsApp button text" },
    {
      type: "string",
      name: "ctaMessage",
      label: "Final section: WhatsApp message",
      description: "The message that is already written when the visitor opens WhatsApp. The number is set in Site settings.",
      ui: textarea,
    },
    seoField(),
  ],
};

export default activitiesPage;
