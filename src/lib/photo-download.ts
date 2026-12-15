/**
 * The link for a photo's small download button (private proposals with "Download buttons on photos" on).
 * A Cloudinary photo downloads the original through `fl_attachment` (the file is only fetched when the button is pressed);
 * a photo kept in the site's own files uses the browser's `download` name. `name` is the file name without its extension:
 * only the topic and a number (e.g. "catamaran-4-cabins-01"), never a boat or company name.
 */
export function photoDownload(src: string, name: string): { href: string; download: string } {
  const cloud = src.match(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.*)$/);
  if (cloud) {
    const rest = cloud[2];
    const slash = rest.indexOf("/");
    const first = slash > 0 ? rest.slice(0, slash) : "";
    // A first segment such as "f_auto,q_auto" is a transformation (dropped, so the original is served); "v123" or a folder is kept.
    const keep = /^[a-z]{1,3}_[^/]*$/.test(first) ? rest.slice(slash + 1) : rest;
    return { href: `${cloud[1]}fl_attachment:${name}/${keep}`, download: name };
  }
  const ext = (src.split("?")[0].match(/\.([a-z0-9]+)$/i)?.[1] ?? "jpg").toLowerCase();
  return { href: src, download: `${name}.${ext}` };
}

/** "Scuba diving" -> "scuba-diving" */
export const downloadSlug = (text: string) => text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
