# Fonts

The site's three typefaces live here and are loaded with `next/font/local` in `../layout.tsx`.
Nothing contacts Google Fonts, or any other host, while building or running the site.

| File | Family | CSS variable | Size | SHA-256 |
|---|---|---|---|---|
| `bricolage-grotesque-latin-wght.woff2` | Bricolage Grotesque v9 (headings) | `--font-heading` | 41,236 B | `4fd48b2c1ab27220e71f15f990550261b35245c3bdfd8d8025b4bdac0459ee2d` |
| `inter-latin-wght.woff2` | Inter v20 (body text) | `--font-body` | 48,432 B | `c940764593d0fe5d596be327ca7558855e018039fb78509aa21921fd3644c3e4` |
| `jetbrains-mono-latin-wght.woff2` | JetBrains Mono v24 | `--font-mono` | 31,340 B | `2c32b9b3ee358c119e210f6f5195f9bd34894d78a785ff2e95d60e718e400af4` |

All three are variable fonts (`wght` axis) and are licensed under the SIL Open Font License 1.1; the
notices and the licence text are in [`OFL.txt`](OFL.txt).

## Where the files come from

They are the unmodified `latin` subset files that Google Fonts serves, downloaded on 2026-12-02 from
the URLs in the `/* latin */` blocks of the CSS API responses for
`family=Bricolage+Grotesque:wght@600;700;800`, `family=Inter:wght@400;500;600;700` and
`family=JetBrains+Mono:wght@400;500;700`:

- https://fonts.gstatic.com/s/bricolagegrotesque/v9/3y9H6as8bTXq_nANBjzKo3IeZx8z6up5BeSl5jBNz_19PpbpMXuECpwUxJBOm_OJWiawA1XphjhQYg.woff2
- https://fonts.gstatic.com/s/inter/v20/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7W0Q5nw.woff2
- https://fonts.gstatic.com/s/jetbrainsmono/v24/tDbv2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKwBNntkaToggR7BYRbKPxDcwgknk-4.woff2

They are byte-for-byte what the previous `next/font/google` build downloaded, so the rendered text is
unchanged. The `@fontsource-variable/*` npm packages ship different files for the same families (checked
at version 5.3.0: other hashes and sizes, for example 40,404 B instead of 31,340 B for JetBrains Mono),
so they would not be guaranteed to render identically.

## Why they are committed

`next/font/google` downloads the fonts during `next build`. Google sometimes answers with extensionless
`fonts.gstatic.com/l/font?kit=...` URLs, and the loader in Next 15.3 then crashes
(`Cannot read properties of null (reading '1')`, reported upstream as vercel/next.js#99114), so CI and
`docker compose build` failed at random. With the files in the repo the build needs no font download.

## How the weights are declared

Google declares one `@font-face` per weight (Bricolage 600/700/800, Inter 400/500/600/700, JetBrains Mono
400/500/700), all pointing at the same variable file. `../layout.tsx` lists the same weights the same way,
rather than one `font-weight: 400 700` range, so the browser's font matching is unchanged: a weight that is
not listed (for example JetBrains Mono 600) still resolves to the nearest listed one, exactly as before.

## Updating a font

1. Request the CSS the way `next/font/google` did, with a modern browser user agent, for example
   `curl -A "Mozilla/5.0 Chrome/130.0.0.0" "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"`.
2. Download the URL in the `/* latin */` block over the existing file and update the size, SHA-256 and
   URL above.
3. Compare the home page and a project page before and after, at desktop and mobile widths.

Only the `latin` subset is bundled. Characters outside it (Cyrillic, Greek, Vietnamese, Latin Extended)
fall back to the system font. If the site ever needs them, add the matching subset files as extra `src`
entries in `../layout.tsx` with a `unicode-range` declaration.
