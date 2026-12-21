import sanitizeHtml from "sanitize-html";

// The only HTML an article may contain. Anything else (scripts, styles, iframes, event handlers,
// images, fonts/colours pasted from Word) is stripped before it reaches the database.
const OPTIONS = {
  allowedTags: ["p", "br", "h1", "h2", "h3", "h4", "h5", "h6", "strong", "b", "em", "i", "u", "s", "code", "pre", "blockquote", "ul", "ol", "li", "a", "hr", "img"],
  allowedAttributes: { img: ["src", "alt"], a: ["href"], ol: ["start"], p: ["style"], h1: ["style"], h2: ["style"], h3: ["style"], h4: ["style"], h5: ["style"], h6: ["style"] },
  allowedStyles: { "*": { "text-align": [/^(left|right|center|justify)$/] } },
  allowedSchemes: ["http", "https", "mailto"],
  allowProtocolRelative: false,
  // Images must be ones we uploaded to our own Supabase storage bucket.
  exclusiveFilter: (f) => f.tag === "img" && !String(f.attribs.src || "").startsWith(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/articles/`),
  transformTags: { a: sanitizeHtml.simpleTransform("a", { target: "_blank", rel: "noopener noreferrer nofollow" }) },
};
OPTIONS.allowedAttributes.a.push("target", "rel");

export const cleanHtml = (html = "") => sanitizeHtml(html, OPTIONS);
export const htmlToText = (html = "") =>
  sanitizeHtml(html.replace(/<\/(p|h[1-6]|li|blockquote)>/g, " "), { allowedTags: [], allowedAttributes: {} }).replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
