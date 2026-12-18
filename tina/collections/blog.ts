import type { Collection } from "tinacms";
import { doNotTranslate, seoField, textarea } from "../shared/fields";

/**
 * `/en/blog` (listing) + `/en/blog/<slug>` (post). No source markup for
 * either — built from a design mockup ("Wayfarer Journal.dc.html", pasted
 * directly since /design-login couldn't run in this session), same
 * situation as the Contact page.
 *
 * Split in two collections, same shape as crewSection/crew and
 * boatsSection/boats: blogSection is the listing page's own header copy
 * (one per locale); blogPost is one document per post,
 * content/blogPost/<locale>/<slug>.json.
 *
 * The mockup's demo content hard-codes every post as exactly 4 paragraphs
 * + 1 pull-quote + 1 mid-article image — clearly just prototype filler,
 * not a rule real posts should be forced into. `body` is real Tina
 * rich-text instead (confirmed direction): editors write however many
 * paragraphs a post needs, a blockquote becomes the pull-quote treatment,
 * and Tina's rich-text image nodes already carry an optional caption, so
 * a captioned mid-article image is just an inline image — no separate
 * "midImage" field needed.
 *
 * `featured` is a deliberate addition beyond the mockup: it always shows
 * `posts[0]` (whichever post happens to be first in an unordered array)
 * as the featured story, with no real editorial control over which post
 * that is. A real listing page should let an editor choose; the loader
 * (src/lib/content.ts) falls back to the newest post if none is marked.
 */
export const blogSection: Collection = {
  name: "blogSection",
  label: "Home / Blog listing page",
  path: "content/blogSection",
  format: "json",
  fields: [
    {
      type: "string",
      name: "metaLine",
      label: "Coordinates line (small kicker above the title)",
      description: 'e.g. "24°12′37.6″ N · LA PAZ · B.C.S." — matches Hero/Footer/Nav\'s own copies of this line; not derived from them, same as those.',
    },
    { type: "string", name: "title", label: "Heading", required: true },
    { type: "string", name: "lede", label: "Lede", ui: textarea },
    // Small labels the listing and post pages print around the posts'
    // own content. Per-locale like everything else in this collection.
    { type: "string", name: "featuredLabel", label: 'Label before the featured story\'s category', description: 'e.g. "Featured"' },
    { type: "string", name: "readMoreLabel", label: "Featured story button", description: 'e.g. "Read the story →"' },
    { type: "string", name: "backLabel", label: "Link back to the listing (top of a post)", description: 'e.g. "← All Stories"' },
    { type: "string", name: "relatedHeading", label: "Heading above the related posts", description: 'e.g. "More from the Journal"' },
    {
      type: "string",
      name: "authorSuffix",
      label: "Text after the author's role (end of a post)",
      description: 'Printed as "<role> <text>", e.g. "at Eagle Ray Expeditions" -> "Naturalist Guide at Eagle Ray Expeditions".',
    },
    seoField(),
  ],
};

export const blogPost: Collection = {
  name: "blogPost",
  label: "Blog posts",
  path: "content/blogPost",
  format: "json",
  ui: {
    router: ({ document }) => {
      const [locale, slug] = document._sys.breadcrumbs;
      return `/${locale}/blog/${slug}`;
    },
    filename: { slugify: (values) => (values?.title ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-") },
  },
  fields: [
    { type: "string", name: "title", label: "Title", required: true, isTitle: true },
    {
      type: "string",
      name: "category",
      label: "Category",
      description: 'e.g. "Wildlife", "Life Aboard", "Travel" — freeform, not a fixed list.',
      required: true,
    },
    { type: "datetime", name: "date", label: "Publish date", required: true },
    { type: "string", name: "readTime", label: "Read time", description: 'e.g. "6 min read"' },
    {
      type: "boolean",
      name: "featured",
      label: "Show as the featured story on the listing page",
      description: "Only one post should be featured at a time — if several are marked, the most recent wins.",
    },
    seoField(),
    { type: "image", name: "coverImage", label: "Cover photo" },
    { type: "string", name: "coverImageAlt", label: "Cover photo alt text" },
    {
      type: "string",
      name: "excerpt",
      label: "Excerpt (listing card + featured summary)",
      ui: textarea,
      required: true,
    },
    {
      type: "string",
      name: "subtitle",
      label: "Subtitle (shown under the title on the post page)",
      ui: textarea,
    },
    {
      type: "string",
      name: "author",
      label: "Author name",
      required: true,
      ui: doNotTranslate,
      description: "A proper noun — the translation Action copies this through untouched instead of sending it to DeepL.",
    },
    { type: "string", name: "authorRole", label: "Author role", description: 'e.g. "Naturalist Guide"' },
    { type: "image", name: "authorAvatar", label: "Author photo" },
    {
      type: "string",
      name: "summary",
      label: "Opening summary (\"In short\")",
      description: "Optional. Large text just under the title: two sentences that answer the post's main question. If it starts with a short label and a colon, e.g. \"In short:\", the label is shown small above the text.",
      ui: textarea,
    },
    {
      type: "object",
      name: "offer",
      label: "Offer banner (under the summary)",
      description: "Optional. A visible banner for a time-limited offer. It disappears by itself on the date you choose, and so does the note under the final button.",
      fields: [
        { type: "string", name: "label", label: "Label", description: 'e.g. "Holiday offer"' },
        { type: "string", name: "text", label: "Offer text", ui: textarea },
        { type: "datetime", name: "hideFrom", label: "Stop showing it from", description: "The banner and the note under the button stop showing on this date." },
      ],
    },
    {
      type: "rich-text",
      name: "body",
      label: "Body",
      required: true,
      parser: { type: "mdx" },
      templates: [
        {
          name: "Split",
          label: "Photo beside text",
          ui: { defaultItem: { imageSide: "right" } },
          fields: [
            { type: "image", name: "image", label: "Photo" },
            { type: "string", name: "imageAlt", label: "Photo alt text" },
            {
              type: "string",
              name: "imageSide",
              label: "Photo on the…",
              options: [
                { value: "right", label: "Right" },
                { value: "left", label: "Left" },
              ],
            },
            { type: "string", name: "heading", label: "Section heading" },
            { type: "rich-text", name: "children", label: "Text" },
          ],
        },
      ],
    },
    { type: "string", name: "faqHeading", label: "Questions: heading", description: 'e.g. "Frequently asked questions". Leave empty for no questions section.' },
    {
      type: "object",
      name: "faq",
      label: "Questions and answers",
      description: "Shown as questions that open on click, after the body. Google and AI search tools also read them as questions and answers.",
      list: true,
      ui: { itemProps: (item) => ({ label: item?.question }) },
      fields: [
        { type: "string", name: "question", label: "Question", required: true },
        { type: "string", name: "answer", label: "Answer", required: true, ui: textarea },
      ],
    },
    { type: "rich-text", name: "closing", label: "Closing text (after the questions, before the button)", description: "Optional. For example a final heading and a short invitation." },
    {
      type: "string",
      name: "ctaLabel",
      label: "Button at the end of the post: words",
      description: 'e.g. "Plan your expedition". The button only appears if both the words and the link are filled in.',
    },
    {
      type: "string",
      name: "ctaHref",
      label: "Button at the end of the post: link",
      description: 'e.g. "/en/customize-your-expedition/", "/en/contact/" or a full address starting with https://',
    },
    {
      type: "string",
      name: "ctaNote",
      label: "Note under the final button",
      description: "Optional small italic line. It stops showing on the offer's end date (see Offer banner).",
      ui: textarea,
    },
  ],
};
