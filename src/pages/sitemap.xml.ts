import type { APIRoute } from "astro";
import { site } from "../content";

export const GET: APIRoute = () => {
  const urls = ["/", "/cv"].map(
    (path) =>
      `<url><loc>${site.url}${path === "/" ? "/" : path}</loc><changefreq>monthly</changefreq></url>`,
  );
  const body = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
