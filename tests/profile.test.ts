import { describe, expect, it } from "vitest";
import { EDUCATION, PROFILE, PUBLICATIONS, RESEARCH_LINES, TIMELINE, VENTURES } from "../src/data/profile";

describe("Profile & Academic Data Integrity", () => {
  it("contains valid verified researcher identity and contact", () => {
    expect(PROFILE.name).toContain("Francisco");
    expect(PROFILE.links.orcid).toContain("0000-0003-4258-369X");
    expect(PROFILE.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it("reflects updated PhD advisors and MBA advisor accurately", () => {
    const phd = EDUCATION.find((e) => e.degree.pt.includes("Doutorado"));
    expect(phd?.details.pt).toContain("Frederico Freitas");
    expect(phd?.details.pt).toContain("Rinaldo Lima");
    expect(phd?.details.pt).not.toContain("Robson Fidalgo");

    const mba = EDUCATION.find((e) => e.degree.pt.includes("MBA"));
    expect(mba?.details.pt).toContain("Bia Barata");

    const ifce = EDUCATION.find((e) => e.degree.pt.includes("Automação Industrial"));
    expect(ifce?.degree.pt).toContain("Graduação");
  });

  it("has no stale NExTI AI references and accurate CoWatch period", () => {
    const serialized = JSON.stringify({ EDUCATION, RESEARCH_LINES, TIMELINE, VENTURES });
    expect(serialized).not.toContain("NExTI AI");

    const cowatch = VENTURES.find((v) => v.slug === "cowatch");
    expect(cowatch?.period).toBe("2024 – 2026");
  });

  it("has valid unique publications with BibTeX entries", () => {
    const ids = new Set(PUBLICATIONS.map((p) => p.id));
    expect(ids.size).toBe(PUBLICATIONS.length);
    for (const pub of PUBLICATIONS) {
      expect(pub.year).toBeGreaterThanOrEqual(2011);
      expect(pub.authors.length).toBeGreaterThan(0);
      expect(pub.bibtex).toMatch(/^@[a-z]+\{/);
      expect(pub.abstract.pt.length).toBeGreaterThan(20);
      expect(pub.abstract.en.length).toBeGreaterThan(20);
    }
  });
});
