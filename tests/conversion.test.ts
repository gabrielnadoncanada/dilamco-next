import { it, expect, vi, afterEach } from "vitest";
import { totals, difference, floorDifference } from "@/lib/kitchen-quotes";
import { localizePath, CASE_EN } from "@/seo/i18n-path";
import { submitQuickLead } from "@/lib/contact-actions";
import { leadAttributionLines } from "@/lib/lead-attribution-email";
const send = vi.hoisted(() => vi.fn<(input: { text: string }) => Promise<{ error: null }>>(async () => ({ error: null })));
vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));
afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});
it("reconcilie les deux devis de cuisine", () => {
  expect(totals).toEqual([29250, 49225]);
  expect(difference).toBe(19975);
  expect(floorDifference).toBe(7800);
});
it("a une traduction unique par chantier", () => {
  expect(new Set(Object.values(CASE_EN)).size).toBe(Object.keys(CASE_EN).length);
  for (const [fr, en] of Object.entries(CASE_EN))
    expect(localizePath("/chantiers/" + fr, "en")).toBe("/en/case-studies/" + en);
});
it("transmet le contexte commercial au courriel simule", async () => {
  vi.stubEnv("RESEND_API_KEY", "test");
  vi.stubEnv("RESEND_FROM_EMAIL", "test@example.invalid");
  const form = new FormData();
  for (const [k, v] of Object.entries({
    nom: "Essai",
    telephone: "5145550101",
    espace: "agrandissement",
    ville: "Kirkland",
    page: "/zones/kirkland",
    reference: "Garage · 350 pi²",
  }))
    form.set(k, v);
  const response = await submitQuickLead({ status: "idle" }, form);
  expect(response.leadId).toMatch(/^DIL-/);
  for (const part of ["Kirkland", "Garage · 350 pi²", response.leadId!])
    expect(send.mock.calls[0][0].text).toContain(part);
  send.mockRejectedValueOnce(new Error("test"));
  expect((await submitQuickLead({ status: "idle" }, form)).status).toBe("error");
  form.set("site_web", "robot");
  expect((await submitQuickLead({ status: "idle" }, form)).leadId).toBeUndefined();
  expect(send).toHaveBeenCalledTimes(2);
});
it("reconnait Gemini", () => {
  expect(
    leadAttributionLines(
      JSON.stringify({
        session: {
          referrer: "https://gemini.google.com/",
          landing: "/",
          at: "2026-12-15",
          params: {},
        },
      }),
    )[0],
  ).toContain("Gemini");
});
