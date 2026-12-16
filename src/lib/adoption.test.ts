import { describe, expect, it } from "vitest";
import { ageBounds, confirmedCare, dogWhatsAppUrl, safeNameSearch, shelter } from "./adoption";
describe("adoption rules", () => {
  it("addresses the shelter and names the selected dog in WhatsApp", () => {
    const url = new URL(dogWhatsAppUrl("Luna & Sol"));
    expect(url.pathname).toBe(`/${shelter.whatsapp}`);
    expect(url.searchParams.get("text")).toContain("Luna & Sol");
    expect(url.searchParams.get("text")).toContain("proceso de adopción");
  });
  it("never turns unconfirmed or pending care into positive badges", () => {
    expect(confirmedCare({ sterilized: null, vaccinated: false, dewormed: true })).toEqual([{ key: "dewormed", label: "Desparasitado/a" }]);
    expect(confirmedCare({})).toEqual([]);
  });
  it("uses nonoverlapping puppy, young, adult, and senior ranges", () => {
    expect(ageBounds("puppy")).toMatchObject({ min: 0, max: 12 });
    expect(ageBounds("young")).toMatchObject({ min: 12, max: 36 });
    expect(ageBounds("adult")).toMatchObject({ min: 36, max: 96 });
    expect(ageBounds("senior")).toMatchObject({ min: 96, max: undefined });
    expect(ageBounds("unknown")).toBeUndefined();
  });
  it("treats name search wildcards as literal characters", () => {
    expect(safeNameSearch("  Luna_%  ")).toBe("Luna\\_\\%");
  });
});
