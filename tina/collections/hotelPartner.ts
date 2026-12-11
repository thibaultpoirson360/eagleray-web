import type { Collection, TinaField } from "tinacms";
import { textarea } from "../shared/fields";

/**
 * The partner page for La Paz hotels ("Eagle Ray × Hoteles de La Paz"), shown
 * by Alexis on an iPad at a concierge desk. One document per language:
 * content/hotelPartner/<locale>/<slug>.json, shown at
 * `/<locale>/proposals/<slug>/`. Private like the proposals: `noindex`, no
 * menu entry, not in the sitemap, and a long random file name as the only key.
 * Spanish is the main version; the English document has the same slug.
 */
const photo = (description?: string): TinaField[] => [
  { type: "image", name: "image", label: "Photo", description },
  { type: "string", name: "alt", label: "Photo description (alt text)" },
];

const labelFrom = (key: string) => ({ itemProps: (item: Record<string, string>) => ({ label: item?.[key] || "New item" }) });

const hotelPartner: Collection = {
  name: "hotelPartner",
  label: "Hotel partner page",
  path: "content/hotelPartner",
  format: "json",
  ui: {
    router: ({ document }) => {
      const [locale, slug] = document._sys.breadcrumbs;
      return `/${locale}/proposals/${slug}`;
    },
  },
  fields: [
    { type: "string", name: "title", label: "Page title (browser tab)", required: true },
    {
      type: "object",
      name: "nav",
      label: "Top bar: anchors and buttons",
      fields: [
        {
          type: "object",
          name: "items",
          label: "Anchor buttons",
          list: true,
          ui: labelFrom("label"),
          fields: [
            { type: "string", name: "label", label: "Button text" },
            { type: "string", name: "target", label: "Section id", description: "video, eagle-ray, alexis, experiencias, day-trips, itinerarios, flota, hoteles, contacto." },
          ],
        },
        { type: "string", name: "videoButton", label: "Floating video button text" },
        { type: "string", name: "topWhatsappLabel", label: "Header WhatsApp button text" },
        { type: "string", name: "topWhatsappMessage", label: "Header WhatsApp message", ui: textarea },
      ],
    },
    {
      type: "object",
      name: "hero",
      label: "1. Opening",
      fields: [
        ...photo("A real photo of Espíritu Santo or a boat at anchor."),
        { type: "string", name: "title", label: "Title", required: true },
        { type: "string", name: "subtitle", label: "Subtitle", ui: textarea },
        { type: "string", name: "button", label: "Video button text" },
      ],
    },
    {
      type: "object",
      name: "video",
      label: "2. Video",
      fields: [
        { type: "string", name: "title", label: "Line above the video" },
        { type: "string", name: "url", label: "YouTube link" },
        { type: "string", name: "videoTitle", label: "Video title (for screen readers)" },
      ],
    },
    {
      type: "object",
      name: "points",
      label: "3. Eagle Ray in 4 points",
      fields: [
        { type: "string", name: "title", label: "Title" },
        {
          type: "object",
          name: "items",
          label: "Cards",
          list: true,
          ui: labelFrom("title"),
          fields: [
            { type: "string", name: "title", label: "Title" },
            { type: "string", name: "text", label: "Text", ui: textarea },
          ],
        },
      ],
    },
    {
      type: "object",
      name: "alexis",
      label: "4. Alexis",
      fields: [
        { type: "string", name: "eyebrow", label: "Small line above the title" },
        { type: "string", name: "title", label: "Title" },
        { type: "string", name: "opening", label: "Opening sentence", ui: textarea },
        ...photo("Portrait of Alexis."),
        { type: "string", name: "languages", label: "Language badges", list: true },
        {
          type: "object",
          name: "figures",
          label: "Key figures",
          list: true,
          ui: labelFrom("label"),
          fields: [
            { type: "string", name: "value", label: "Figure" },
            { type: "string", name: "label", label: "What it counts" },
          ],
        },
        {
          type: "object",
          name: "groups",
          label: "Short lists (hospitality, diving, sea, role)",
          list: true,
          ui: labelFrom("title"),
          fields: [
            { type: "string", name: "title", label: "Title" },
            { type: "string", name: "items", label: "Items", list: true },
          ],
        },
        {
          type: "object",
          name: "photos",
          label: "More photos of Alexis",
          list: true,
          ui: { itemProps: (item: Record<string, string>) => ({ label: item?.alt || item?.image || "Photo" }) },
          fields: photo(),
        },
      ],
    },
    {
      type: "object",
      name: "experiences",
      label: "5. Experiences",
      fields: [
        { type: "string", name: "title", label: "Title" },
        {
          type: "object",
          name: "items",
          label: "Cards",
          list: true,
          ui: labelFrom("title"),
          fields: [{ type: "string", name: "title", label: "Title" }, { type: "string", name: "text", label: "Text", ui: textarea }, ...photo()],
        },
        { type: "string", name: "note", label: "Note under the cards", ui: textarea },
      ],
    },
    {
      type: "object",
      name: "dayTrips",
      label: "6. Private Day Trips",
      fields: [
        { type: "string", name: "title", label: "Title" },
        { type: "string", name: "intro", label: "Intro", ui: textarea },
        {
          type: "object",
          name: "tiers",
          label: "Bronze / Silver / Gold",
          list: true,
          ui: labelFrom("tier"),
          fields: [
            { type: "string", name: "tier", label: "Tier" },
            { type: "string", name: "boat", label: "Boat" },
            { type: "string", name: "type", label: "Boat type" },
            { type: "string", name: "guests", label: "Guests" },
            { type: "string", name: "price", label: "Price per boat" },
            ...photo(),
          ],
        },
        { type: "string", name: "priceNote", label: "Under the cards" },
        { type: "string", name: "coupleLine", label: "Line for a couple" },
        { type: "string", name: "includesTitle", label: "Includes: title" },
        { type: "string", name: "includes", label: "Includes: list", list: true },
        { type: "string", name: "includesTodo", label: "Includes: TODO (shown only while building locally)", ui: textarea },
        { type: "string", name: "equivalentNote", label: "Equivalent boat note" },
        { type: "string", name: "paidExtras", label: "Paid extras note", ui: textarea },
      ],
    },
    {
      type: "object",
      name: "service",
      label: "7. Private service",
      fields: [
        { type: "string", name: "title", label: "Title" },
        { type: "string", name: "items", label: "Points", list: true },
      ],
    },
    {
      type: "object",
      name: "itineraries",
      label: "8. Itineraries",
      fields: [
        { type: "string", name: "title", label: "Title" },
        { type: "string", name: "dayTitle", label: "Day trip: title" },
        {
          type: "object",
          name: "daySteps",
          label: "Day trip: steps",
          list: true,
          ui: labelFrom("when"),
          fields: [{ type: "string", name: "when", label: "When" }, { type: "string", name: "text", label: "Text", ui: textarea }],
        },
        { type: "string", name: "dayTodo", label: "Day trip: TODO (shown only while building locally)", ui: textarea },
        { type: "string", name: "nightsTitle", label: "Multi-day: title" },
        {
          type: "object",
          name: "nightsDays",
          label: "Multi-day: one line per day",
          list: true,
          ui: labelFrom("when"),
          fields: [{ type: "string", name: "when", label: "Day" }, { type: "string", name: "text", label: "Text", ui: textarea }],
        },
        { type: "string", name: "note", label: "Note under the itineraries" },
      ],
    },
    {
      type: "object",
      name: "gallery",
      label: "9. Espíritu Santo gallery",
      fields: [
        { type: "string", name: "title", label: "Title" },
        {
          type: "object",
          name: "photos",
          label: "Photos (swipe)",
          list: true,
          ui: { itemProps: (item: Record<string, string>) => ({ label: item?.alt || item?.image || "Photo" }) },
          fields: photo(),
        },
      ],
    },
    {
      type: "object",
      name: "fleet",
      label: "10. The fleet",
      fields: [
        { type: "string", name: "title", label: "Title" },
        {
          type: "object",
          name: "items",
          label: "Categories",
          list: true,
          ui: labelFrom("name"),
          fields: [
            { type: "string", name: "category", label: "Category (S, M, L, XL)" },
            { type: "string", name: "name", label: "Boat" },
            { type: "string", name: "cabins", label: "Cabins" },
            { type: "string", name: "guests", label: "Guests" },
            ...photo(),
          ],
        },
        { type: "string", name: "note", label: "Note", ui: textarea },
      ],
    },
    {
      type: "object",
      name: "hotels",
      label: "11. What the hotel gains",
      fields: [
        { type: "string", name: "title", label: "Title" },
        {
          type: "object",
          name: "columns",
          label: "Three columns",
          list: true,
          ui: labelFrom("title"),
          fields: [{ type: "string", name: "title", label: "Title" }, { type: "string", name: "text", label: "Text", ui: textarea }],
        },
        { type: "string", name: "howTitle", label: "How it works: title" },
        { type: "string", name: "steps", label: "How it works: 4 steps", list: true },
        { type: "string", name: "finalLine", label: "Closing line" },
      ],
    },
    {
      type: "object",
      name: "invitation",
      label: "12. Invitation",
      fields: [{ type: "string", name: "text", label: "Text", ui: textarea }],
    },
    {
      type: "object",
      name: "contact",
      label: "13. Contact",
      fields: [
        { type: "string", name: "title", label: "Title" },
        { type: "string", name: "alexisNumber", label: "Alexis WhatsApp number (digits only, with country code)" },
        { type: "string", name: "alexisLabel", label: "Alexis button text" },
        { type: "string", name: "alexisMessage", label: "Alexis message", ui: textarea },
        { type: "string", name: "alexisTodo", label: "TODO for the number (shown only while building locally)" },
        { type: "string", name: "thibaultLabel", label: "Thibault button text" },
        { type: "string", name: "thibaultMessage", label: "Thibault message", ui: textarea },
        { type: "image", name: "qr", label: "QR code (SVG)" },
        { type: "string", name: "qrAlt", label: "QR code description (alt text)" },
        { type: "string", name: "qrCaption", label: "Text next to the QR code", ui: textarea },
      ],
    },
  ],
};

export default hotelPartner;
