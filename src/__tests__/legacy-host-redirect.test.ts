/** @jest-environment node */
import nextConfig from "../../next.config";

async function getRule() {
  const rules = (await nextConfig.redirects?.()) ?? [];
  expect(rules).toHaveLength(1);
  return rules[0];
}

// Next.js matches a `host` condition against the Host header (lower-cased, without the port)
// and anchors the value as ^value$.
function hostMatches(pattern: string, host: string) {
  return new RegExp(`^${pattern}$`).test(host);
}

describe("redirect from the legacy Vercel host", () => {
  it("is a permanent redirect to the canonical domain that keeps the path", async () => {
    const rule = await getRule();

    expect(rule.permanent).toBe(true);
    expect(rule.source).toBe("/:path*");
    expect(rule.destination).toBe("https://rab.my.id/:path*");
  });

  it("applies to the legacy host and nothing else", async () => {
    const rule = await getRule();

    expect(rule.has).toHaveLength(1);
    const condition = rule.has?.[0];
    expect(condition?.type).toBe("host");
    const pattern = String(condition?.value);

    expect(hostMatches(pattern, "mohammad-raihan-rabbani.vercel.app")).toBe(true);

    // The canonical host must never match: that would redirect it to itself in a loop.
    expect(hostMatches(pattern, "rab.my.id")).toBe(false);
    expect(hostMatches(pattern, "www.rab.my.id")).toBe(false);
    expect(hostMatches(pattern, "localhost")).toBe(false);

    // Vercel preview deployments and look-alike hosts are left alone.
    expect(hostMatches(pattern, "portofolio-web-git-feature-rab781.vercel.app")).toBe(false);
    expect(hostMatches(pattern, "mohammad-raihan-rabbani.vercel.app.example.com")).toBe(false);
    // An unescaped dot would let this one through.
    expect(hostMatches(pattern, "mohammad-raihan-rabbani-vercel-app")).toBe(false);
  });
});
