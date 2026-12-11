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
        { type: "string", name: "conciergeButton", label: "Presentation mode: concierge button" },
        { type: "string", name: "directionButton", label: "Presentation mode: management button" },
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
      name: "datos",
      label: "Facts used across the page (fill in here, once)",
      description: "Change a fact here and it changes everywhere it appears. An empty field hides the line that uses it. The WhatsApp number and the e-mail are the company ones (Site settings).",
      fields: [
        { type: "string", name: "responseHours", label: "Response hours", description: "e.g. 'de 8:00 a 21:00, todos los días'." },
        { type: "string", name: "departure", label: "Departure point", ui: textarea },
        { type: "string", name: "daySchedule", label: "Day schedule", ui: textarea },
        { type: "string", name: "leadTime", label: "Booking lead time", ui: textarea },
        { type: "string", name: "children", label: "Children", ui: textarea },
        { type: "string", name: "included", label: "Day trip: included", list: true },
        { type: "string", name: "notIncluded", label: "Day trip: not included", list: true },
        { type: "string", name: "whatToBring", label: "What to bring", ui: textarea },
        { type: "string", name: "weatherPolicy", label: "Weather policy", ui: textarea },
        { type: "string", name: "cancellationPolicy", label: "Guest cancellation policy", ui: textarea },
        { type: "string", name: "payment", label: "Payment", ui: textarea },
        { type: "string", name: "onboardComms", label: "Communication on board" },
        { type: "string", name: "hotelCodeExample", label: "Example hotel code (for the card only)" },
        {
          type: "object",
          name: "testimonials",
          label: "Testimonials (leave empty: the section is hidden)",
          list: true,
          ui: { itemProps: (item: Record<string, string>) => ({ label: item?.name || "New testimonial" }) },
          fields: [
            { type: "string", name: "quote", label: "Quote", ui: textarea },
            { type: "string", name: "name", label: "First name" },
            { type: "string", name: "country", label: "Country" },
          ],
        },
      ],
    },
    {
      type: "object",
      name: "hotels",
      label: "3. What the hotel gains",
      description: "Write {responseHours} where the response hours go.",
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
        { type: "string", name: "finalLine", label: "Closing line" },
      ],
    },
    {
      type: "object",
      name: "card",
      label: "4. Concierge quick card",
      description: "Lines that use a fact from 'Facts used across the page' disappear when that fact is empty. Write {responseHours}, {hotelCode} where needed.",
      fields: [
        { type: "string", name: "title", label: "Title" },
        { type: "string", name: "priceNote", label: "Under the boats" },
        { type: "string", name: "scheduleLabel", label: "Label: schedule" },
        { type: "string", name: "departureLabel", label: "Label: departure" },
        { type: "string", name: "bookingLabel", label: "Label: booking" },
        { type: "string", name: "bookingText", label: "Booking line", description: "Write {leadTime} for the booking lead time." },
        { type: "string", name: "responseLabel", label: "Label: response" },
        { type: "string", name: "responseText", label: "Response line" },
        { type: "string", name: "paymentLabel", label: "Label: payment" },
        { type: "string", name: "weatherLabel", label: "Label: weather" },
        { type: "string", name: "codeLabel", label: "Label: hotel code" },
        { type: "string", name: "codeText", label: "Hotel code line" },
        { type: "image", name: "qr", label: "Mini QR code to WhatsApp (SVG)" },
        { type: "string", name: "qrAlt", label: "QR description (alt text)" },
        { type: "string", name: "qrCaption", label: "Text under the QR code" },
      ],
    },
    {
      type: "object",
      name: "dayTrips",
      label: "5. Private Day Trips",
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
        { type: "string", name: "includedTitle", label: "Title: included" },
        { type: "string", name: "notIncludedTitle", label: "Title: not included" },
        { type: "string", name: "bringTitle", label: "Title: what to bring" },
        { type: "string", name: "childrenTitle", label: "Title: children" },
        { type: "string", name: "cancellationTitle", label: "Title: cancellation" },
        { type: "string", name: "equivalentNote", label: "Equivalent boat note" },
      ],
    },
    {
      type: "object",
      name: "alexis",
      label: "6. Alexis",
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
      name: "safety",
      label: "7. Safety",
      description: "Write {onboardComms} where the on-board communication line goes; it disappears when that fact is empty.",
      fields: [
        { type: "string", name: "title", label: "Title" },
        { type: "string", name: "items", label: "Lines", list: true },
      ],
    },
    {
      type: "object",
      name: "onboard",
      label: "8. Service on board",
      fields: [
        { type: "string", name: "title", label: "Title" },
        { type: "string", name: "text", label: "Text", ui: textarea },
        {
          type: "object",
          name: "photos",
          label: "Photos (shown from 3 photos)",
          list: true,
          ui: { itemProps: (item: Record<string, string>) => ({ label: item?.alt || item?.image || "Photo" }) },
          fields: photo(),
        },
      ],
    },
    {
      type: "object",
      name: "testimonials",
      label: "9. Testimonials (section title)",
      fields: [{ type: "string", name: "title", label: "Title" }],
    },
    {
      type: "object",
      name: "itineraries",
      label: "10. Itineraries",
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
        { type: "string", name: "dayNote", label: "Day trip: note" },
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
      name: "fleet",
      label: "11. The fleet",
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
      name: "gallery",
      label: "12. Espíritu Santo gallery",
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
      name: "experiences",
      label: "13. Experiences",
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
      name: "how",
      label: "14. How it works, and a trip with the hotel's name",
      fields: [
        { type: "string", name: "title", label: "How it works: title" },
        { type: "string", name: "steps", label: "How it works: 4 steps", list: true },
        { type: "string", name: "brandTitle", label: "Co-branding: title" },
        { type: "string", name: "brandText", label: "Co-branding: text", ui: textarea },
        { type: "string", name: "brandExample", label: "Co-branding: example (text only)" },
      ],
    },
    {
      type: "object",
      name: "invitation",
      label: "15. Invitation",
      fields: [{ type: "string", name: "text", label: "Text", ui: textarea }],
    },
    {
      type: "object",
      name: "contact",
      label: "16. Contact",
      fields: [
        { type: "string", name: "title", label: "Title" },
        { type: "string", name: "alexisLabel", label: "Alexis button text" },
        { type: "string", name: "alexisMessage", label: "Alexis message (pre-filled)", ui: textarea },
        { type: "image", name: "qr", label: "QR code of this page (SVG)" },
        { type: "string", name: "qrAlt", label: "QR code description (alt text)" },
        { type: "string", name: "qrCaption", label: "Text next to the QR code", ui: textarea },
      ],
    },
  ],
};

export default hotelPartner;
