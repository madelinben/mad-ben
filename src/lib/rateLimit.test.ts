import { expect, it } from "vitest";
import { allow } from "./rateLimit";

it("blocks after the limit and refills over time", () => {
  const t = 1_000_000;
  for (let i = 0; i < 3; i++) expect(allow("ip", 3, 60_000, t)).toBe(true);
  expect(allow("ip", 3, 60_000, t)).toBe(false);
  expect(allow("ip", 3, 60_000, t + 30_000)).toBe(true);
});
