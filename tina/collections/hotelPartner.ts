import type { Collection, TinaField } from "tinacms";
import { textarea } from "../shared/fields";

/**
 * The partner / guest price page for La Paz hotels ("Su barco privado en el mar
 * de Cortés"), shown by Alexis on an iPad and sent to concierges on WhatsApp.
 * One document per language: content/hotelPartner/<locale>/<slug>.json, shown at
 * `/<locale>/proposals/<slug>/`. Private like the proposals: `noindex`, no
 * menu entry, not in the sitemap, and a long random file name as the only key.
 * Prices are numbers (the page formats them); every text lives here.
 */
const photo = (description?: string): TinaField[] => [
  { type: "image", name: "image", label: "Photo", description },
  { type: "string", name: "alt", label: "Photo description (alt text)" },
];

const labelFrom = (key: string) => ({ itemProps: (item: Record<string, string>) => ({ label: item?.[key] || "New item" }) });

const hotelPartner: Collection = {
  name: "hotelPartner",
  label: "Hotel price page",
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
    { type: "string", name: "validUntil", label: "Prices valid until", description: "Shown in the footer text. Example: 30 abr 2027." },
    {
      type: "boolean",
      name: "showPartnerTerms",
      label: "Show the 'For the hotel' section (commissions)",
      description: "Turn on only when the page is for hotels. Leave off when guests may see the link.",
    },
    {
      type: "object",
      name: "topBar",
      label: "Top bar",
      fields: [
        { type: "string", name: "whatsappLabel", label: "WhatsApp button text" },
        { type: "string", name: "whatsappMessage", label: "WhatsApp pre-filled message", ui: textarea },
      ],
    },
    {
      type: "object",
      name: "cover",
      label: "1. Cover",
      fields: [
        ...photo("A real photo of Espíritu Santo or a boat at anchor."),
        { type: "string", name: "title", label: "Title", required: true },
        { type: "string", name: "subtitle", label: "Subtitle", ui: textarea },
        { type: "string", name: "badges", label: "Short badges", list: true },
        { type: "string", name: "button", label: "WhatsApp button text" },
      ],
    },
    {
      type: "object",
      name: "video",
      label: "1b. Video (after the cover)",
      description: "Loads only after the visitor allows embedded content. Leave the link empty to hide the section.",
      fields: [
        { type: "string", name: "title", label: "Line above the video" },
        { type: "string", name: "url", label: "YouTube link" },
        { type: "string", name: "videoTitle", label: "Video title (for screen readers)" },
      ],
    },
    {
      type: "object",
      name: "mainSection",
      label: "2. The two experiences (section texts)",
      fields: [
        { type: "string", name: "title", label: "Title" },
        { type: "string", name: "priceNote", label: "Line under the prices", ui: textarea },
        { type: "string", name: "perPersonLabel", label: "Per-person line", description: "Write {price} where the amount goes. Example: Con 8 invitados: {price} por persona." },
        { type: "string", name: "perBoatLabel", label: "Words after each price", description: "Example: por barco" },
        { type: "string", name: "bookButton", label: "Book button text (one per boat option)" },
        { type: "string", name: "bookMessage", label: "Book button WhatsApp message", description: "Write {experience} and {boat} where they go. Example: Hola, quiero reservar: {experience}, {boat}. Fecha: ___ Invitados: ___", ui: textarea },
        { type: "string", name: "helpTitle", label: "Help to choose: title" },
        { type: "string", name: "help", label: "Help to choose: lines", list: true },
      ],
    },
    {
      type: "object",
      name: "main",
      label: "2. The two experiences (cards)",
      list: true,
      ui: labelFrom("name"),
      fields: [
        { type: "string", name: "id", label: "Id" },
        { type: "string", name: "name", label: "Name" },
        { type: "string", name: "duration", label: "Duration" },
        { type: "string", name: "description", label: "Description", ui: textarea },
        ...photo("Main photo of the experience. Replace it here to change the big photo."),
        {
          type: "object",
          name: "gallery",
          label: "More photos (the first two sit beside the main photo, the rest below)",
          list: true,
          ui: { itemProps: (item: Record<string, string>) => ({ label: item?.alt || item?.image || "Photo" }) },
          fields: photo(),
        },
        {
          type: "object",
          name: "classic",
          label: "Classic range (two prices)",
          fields: [
            { type: "string", name: "range", label: "Range and boat" },
            { type: "string", name: "boat", label: "Boat name for the booking message", description: "Example: velero clásico" },
            { type: "string", name: "boatId", label: "Boat gallery id", description: "velero-clasico, velero-55 or catamaran. Its photos open from this option." },
            {
              type: "object",
              name: "prices",
              label: "Prices",
              list: true,
              ui: labelFrom("guests"),
              fields: [{ type: "string", name: "guests", label: "Guests" }, { type: "number", name: "price", label: "Price per boat (USD)" }],
            },
            { type: "number", name: "perPerson", label: "Per person at 8 guests (USD)" },
          ],
        },
        {
          type: "object",
          name: "eagleRay",
          label: "Eagle Ray range (one price)",
          fields: [
            { type: "string", name: "range", label: "Range and boat" },
            { type: "string", name: "boat", label: "Boat name for the booking message", description: "Example: velero 55" },
            { type: "string", name: "boatId", label: "Boat gallery id", description: "velero-clasico, velero-55 or catamaran. Its photos open from this option." },
            { type: "number", name: "price", label: "Price per boat (USD)" },
            { type: "string", name: "guests", label: "Guests" },
            { type: "number", name: "perPerson", label: "Per person at 8 guests (USD)" },
          ],
        },
      ],
    },
    {
      type: "object",
      name: "boatsSection",
      label: "2b. Our boats (section texts)",
      fields: [
        { type: "string", name: "title", label: "Title" },
        { type: "string", name: "viewPhotos", label: "View photos button", description: "Write {n} for the number of photos. Example: Ver fotos ({n})" },
        { type: "string", name: "carouselLabel", label: "Photo strip label (screen readers)", description: "Write {boat} for the boat name." },
      ],
    },
    {
      type: "object",
      name: "boats",
      label: "2b. Our boats (one block per boat)",
      list: true,
      ui: labelFrom("name"),
      fields: [
        { type: "string", name: "id", label: "Id", description: "velero-clasico, velero-55 or catamaran." },
        { type: "string", name: "name", label: "Boat" },
        { type: "string", name: "range", label: "Range" },
        { type: "string", name: "description", label: "Description", ui: textarea },
        {
          type: "object",
          name: "photos",
          label: "Photos (the first one is the main photo; up to 12)",
          list: true,
          ui: { itemProps: (item: Record<string, string>) => ({ label: item?.alt || item?.image || "Photo" }) },
          fields: photo(),
        },
      ],
    },
    {
      type: "object",
      name: "lightbox",
      label: "Photo viewer texts",
      fields: [
        { type: "string", name: "open", label: "Open photo (screen readers)" },
        { type: "string", name: "close", label: "Close" },
        { type: "string", name: "prev", label: "Previous photo" },
        { type: "string", name: "next", label: "Next photo" },
        { type: "string", name: "dialog", label: "Viewer name (screen readers)" },
      ],
    },
    {
      type: "object",
      name: "nightsSection",
      label: "3. Nights on board (section texts)",
      fields: [
        { type: "string", name: "title", label: "Title" },
        { type: "string", name: "fromLabel", label: "Word before the price", description: "Example: desde" },
        { type: "string", name: "fleetText", label: "Fleet text", ui: textarea },
        { type: "string", name: "button", label: "Proposal button text" },
        { type: "string", name: "message", label: "Proposal WhatsApp message", ui: textarea },
        { type: "string", name: "foundingSeason", label: "Founding season band", ui: textarea },
      ],
    },
    {
      type: "object",
      name: "nights",
      label: "3. Nights on board (cards)",
      list: true,
      ui: labelFrom("name"),
      fields: [
        { type: "string", name: "name", label: "Name" },
        { type: "string", name: "subtitle", label: "Subtitle" },
        { type: "string", name: "description", label: "Description", ui: textarea },
        { type: "number", name: "from", label: "From price (USD)" },
        { type: "string", name: "fromNote", label: "Note under the price" },
        { type: "string", name: "boatId", label: "Boat gallery id", description: "When set, the photo comes from that boat's gallery (no second copy) and opens it." },
        { type: "number", name: "photoIndex", label: "Photo number in that gallery (1 = first)" },
        ...photo("Used only when no boat gallery id is set."),
      ],
    },
    {
      type: "object",
      name: "includedSection",
      label: "4. Always included",
      fields: [
        { type: "string", name: "title", label: "Title" },
        { type: "string", name: "items", label: "Four lines", list: true },
      ],
    },
    {
      type: "object",
      name: "modulesSection",
      label: "5. Modules",
      fields: [
        { type: "string", name: "title", label: "Title" },
        {
          type: "object",
          name: "items",
          label: "Modules",
          list: true,
          ui: labelFrom("name"),
          fields: [{ type: "string", name: "name", label: "Name" }, { type: "string", name: "price", label: "Price text" }],
        },
      ],
    },
    {
      type: "object",
      name: "seaPeople",
      label: "6. Sea People",
      fields: [
        { type: "string", name: "title", label: "Title" },
        {
          type: "object",
          name: "people",
          label: "People",
          list: true,
          ui: labelFrom("name"),
          fields: [{ type: "string", name: "name", label: "Name" }, { type: "string", name: "role", label: "Role" }, ...photo()],
        },
        { type: "string", name: "note", label: "Line under the people", ui: textarea },
      ],
    },
    {
      type: "object",
      name: "fullTable",
      label: "7. All the prices (folded table)",
      fields: [
        { type: "string", name: "title", label: "Button text" },
        { type: "string", name: "firstColumn", label: "First column heading" },
        { type: "string", name: "columns", label: "Boat columns", list: true },
        {
          type: "object",
          name: "rows",
          label: "Rows",
          list: true,
          ui: labelFrom("name"),
          fields: [{ type: "string", name: "name", label: "Experience" }, { type: "string", name: "cells", label: "One cell per column", list: true }],
        },
        { type: "string", name: "note", label: "Note", ui: textarea },
      ],
    },
    {
      type: "object",
      name: "booking",
      label: "8. How to book, and conditions",
      fields: [
        { type: "string", name: "title", label: "How to book: title" },
        { type: "string", name: "steps", label: "Steps", list: true },
        { type: "string", name: "conditionsTitle", label: "Conditions: title" },
        { type: "string", name: "conditions", label: "Conditions", list: true },
        { type: "string", name: "button", label: "WhatsApp button text" },
      ],
    },
    {
      type: "object",
      name: "partnerTerms",
      label: "9. For the hotel (shown only if the switch above is on)",
      fields: [
        { type: "string", name: "title", label: "Title" },
        { type: "string", name: "items", label: "Lines", list: true },
      ],
    },
    {
      type: "object",
      name: "footer",
      label: "10. Footer",
      fields: [
        { type: "string", name: "text", label: "Text", ui: textarea },
        { type: "string", name: "askHotelLabel", label: "Hotel question line (no code in the link)", description: "Added to the WhatsApp message when the link has no ?ref=. Example: Hotel donde me hospedo: ___" },
        { type: "string", name: "refLabel", label: "Hotel code line", description: "Added to the WhatsApp message when the link has ?ref=. Write {code}. Example: Código de hotel: {code}" },
      ],
    },
  ],
};

export default hotelPartner;
