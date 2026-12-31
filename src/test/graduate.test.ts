import { describe, expect, it, vi } from "vitest";
import {
  GRADUATE_CODE_REQUEST_FIELD,
  GRADUATE_ENDPOINT,
  buildGraduatePayload,
  startGraduateSignup,
} from "@/lib/graduate";
import { GRADUATE_COPY } from "@/routes/graduate";

describe("graduate signup", () => {
  it("posts the graduate code in uppercase to the configurable endpoint", async () => {
    const payload = buildGraduatePayload({
      name: "Jane Doe",
      email: "jane@example.com",
      state: "FL",
      county: "collier",
      trades: ["roofing"],
      graduateCode: "  grad01 ",
    });
    expect(payload[GRADUATE_CODE_REQUEST_FIELD as "graduate_code"]).toBe("GRAD01");
    const fetchImpl = vi.fn(async () => Response.json({ ok: true }));
    const result = await startGraduateSignup(payload, {
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });
    expect(result).toEqual({ ok: true });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(GRADUATE_ENDPOINT);
    expect(JSON.parse(String(init.body)).graduate_code).toBe("GRAD01");
  });

  it("shows a Worker JSON error message", async () => {
    const payload = buildGraduatePayload({
      name: "Jane Doe",
      email: "jane@example.com",
      state: "FL",
      county: "collier",
      trades: ["roofing"],
      graduateCode: "BAD",
    });
    const result = await startGraduateSignup(payload, {
      fetchImpl: (async () =>
        Response.json({ error: "That graduate code is not valid." }, { status: 400 })) as typeof fetch,
    });
    expect(result).toEqual({
      ok: false,
      message: "That graduate code is not valid.",
      workerError: true,
    });
  });

  it("page copy matches Terms §4.9, including the 7-day reminder email", () => {
    expect(GRADUATE_COPY.ending).toContain("We'll email you 7 days before the end to tell you it's ending.");
    expect(GRADUATE_COPY.ending).toContain("does not turn into a paid subscription");
    expect(GRADUATE_COPY.success).toContain("We'll email you 7 days before the end to tell you it's ending.");
    expect(GRADUATE_COPY.intro).toContain("We don't ask for a card or bank account.");
  });
});
