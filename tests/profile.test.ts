import { describe, expect, it } from "vitest";
import { EDUCATION, GITHUB_ECOSYSTEM, PROFILE, PUBLICATIONS, RESEARCH_LINES, SUPERVISIONS, TIMELINE, VENTURES } from "../src/data/profile";

describe("Profile & Academic Data Integrity", () => {
  it("contains valid verified researcher identity and canonical Lattes ID", () => {
    expect(PROFILE.name).toContain("Francisco");
    expect(PROFILE.links.orcid).toContain("0000-0003-4258-369X");
    expect(PROFILE.links.lattes).toBe("http://lattes.cnpq.br/0017254712870479");
    expect(PROFILE.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it("reflects updated PhD advisors, official Lattes MBA details, and IFCE degree", () => {
    const phd = EDUCATION.find((e) => e.degree.pt.includes("Doutorado"));
    expect(phd?.details.pt).toContain("Frederico Freitas");
    expect(phd?.details.pt).toContain("Rinaldo Lima");
    expect(phd?.details.pt).not.toContain("Robson Fidalgo");

    const mba = EDUCATION.find((e) => e.degree.pt.includes("MBA"));
    expect(mba?.period).toBe("2015 – 2017");
    expect(mba?.details.pt).toContain("Cícera Beatriz Baratta Pinheiro");

    const ifce = EDUCATION.find((e) => e.degree.pt.includes("Automação Industrial"));
    expect(ifce?.degree.pt).toContain("Graduação");
    expect(ifce?.period).toBe("2015 – 2017");
  });

  it("matches official Lattes dates for ventures, supervisions, and has no stale NExTI AI", () => {
    const serialized = JSON.stringify({ EDUCATION, RESEARCH_LINES, TIMELINE, VENTURES });
    expect(serialized).not.toContain("NExTI AI");

    expect(VENTURES.find((v) => v.slug === "octor")?.period).toBe("2023 – Atual");
    expect(VENTURES.find((v) => v.slug === "realm")?.period).toBe("2020 – 2024");
    expect(VENTURES.find((v) => v.slug === "cowatch")?.period).toBe("2024 – 2026");
    expect(SUPERVISIONS.length).toBe(6);
  });

  it("has valid unique publications including 2024 IP sensor and complete coauthors", () => {
    const ids = new Set(PUBLICATIONS.map((p) => p.id));
    expect(ids.size).toBe(PUBLICATIONS.length);
    expect(PUBLICATIONS.some((p) => p.id === "cabral-2024-pressure-sensor")).toBe(true);
    expect(PUBLICATIONS.find((p) => p.id === "rodrigues-2013-davi")?.authors.length).toBe(5);
    expect(PUBLICATIONS.find((p) => p.id === "rodrigues-2015-jean")?.authors.length).toBe(4);
    for (const pub of PUBLICATIONS) {
      expect(pub.year).toBeGreaterThanOrEqual(2011);
      expect(pub.authors.length).toBeGreaterThan(0);
      expect(pub.bibtex).toMatch(/^@[a-z]+\{/);
      expect(pub.abstract.pt.length).toBeGreaterThan(20);
      expect(pub.abstract.en.length).toBeGreaterThan(20);
    }
  });

  it("curates GitHub ecosystem with unique IDs and never links private-only repos", () => {
    expect(GITHUB_ECOSYSTEM.length).toBeGreaterThanOrEqual(20);
    const ids = new Set(GITHUB_ECOSYSTEM.map((g) => g.id));
    expect(ids.size).toBe(GITHUB_ECOSYSTEM.length);

    const privateOnly = GITHUB_ECOSYSTEM.filter((g) => g.visibility === "private");
    expect(privateOnly.length).toBeGreaterThan(0);
    for (const item of privateOnly) {
      expect(item.url).toBeUndefined();
    }
  });
});
