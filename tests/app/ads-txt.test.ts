import { afterEach, expect, it, vi } from "vitest";
import { GET } from "@/app/ads.txt/route";

afterEach(() => vi.unstubAllEnvs());

it("does not publish an unconfigured or malformed publisher", () => {
  for (const value of [undefined, "", "ca-pub-invalid"]) {
    vi.stubEnv("NEXT_PUBLIC_ADSENSE_CLIENT", value);
    expect(GET().status).toBe(404);
  }
});

it("publishes only the configured direct seller record", async () => {
  vi.stubEnv("NEXT_PUBLIC_ADSENSE_CLIENT", "ca-pub-1234567890123456");
  const response = GET();
  expect(response.headers.get("content-type")).toContain("text/plain");
  expect(await response.text()).toBe("google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0\n");
});
