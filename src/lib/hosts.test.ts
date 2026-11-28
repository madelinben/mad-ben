import { describe, expect, it } from "vitest";
import { decideHost } from "./hosts";

describe("decideHost", () => {
  it("passes the apex and local hosts", () => {
    expect(decideHost("https://mad-ben.dev/projects")).toEqual({ kind: "pass" });
    expect(decideHost("http://localhost:3000/")).toEqual({ kind: "pass" });
  });
  it("redirects www to apex", () => {
    expect(decideHost("https://www.mad-ben.dev/about?x=1")).toEqual({
      kind: "redirect",
      location: "https://mad-ben.dev/about?x=1",
    });
  });
  it("redirects known project aliases", () => {
    expect(decideHost("https://paddle-tracker.mad-ben.dev/")).toEqual({
      kind: "redirect",
      location: "https://get-out-there.app/packages/paddle",
    });
  });
  it("404s unknown subdomains and own-worker projects", () => {
    expect(decideHost("https://nope.mad-ben.dev/")).toEqual({ kind: "not-found" });
    expect(decideHost("https://music-studio.mad-ben.dev/")).toEqual({ kind: "not-found" });
  });
});
