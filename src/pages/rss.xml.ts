import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { PROFILE, PUBLICATIONS } from "../data/profile";

export async function GET(context: APIContext) {
  const cases = await getCollection("engineering");
  const talks = await getCollection("talks");

  const items = [
    ...PUBLICATIONS.map((p) => ({
      title: `[Publication · ${p.venueShort}] ${p.title}`,
      pubDate: new Date(`${p.year}-06-01`),
      description: p.abstract.pt,
      link: p.url?.startsWith("/") ? p.url : "/publications",
    })),
    ...cases.map((c) => ({
      title: `[Engineering] ${c.data.title}`,
      pubDate: new Date("2026-01-01"),
      description: c.data.subtitle,
      link: `/engineering/${c.id}`,
    })),
    ...talks.map((t) => ({
      title: `[Talk / Event] ${t.data.title}`,
      pubDate: t.data.date,
      description: t.data.summary || t.data.title,
      link: `/talks/${t.id}`,
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: `${PROFILE.shortName} — Research, Engineering & Notes`,
    description: "AI research, software engineering case studies, publications, and community events.",
    site: context.site ?? PROFILE.siteUrl,
    items,
  });
}
