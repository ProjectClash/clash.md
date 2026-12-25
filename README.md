# Clash

The public documentation and legal-policy site for Clash, built with
[VitePress](https://vitepress.dev/).

Current site: <https://clash.md/>

## Local development

Requires Node.js 20 or newer.

```sh
npm install
npm run docs:dev
```

Build and preview the production site:

```sh
npm run docs:build
npm run docs:preview
```

## Deployment

VitePress source lives on `main`. The production site at `https://clash.md` is
hosted by the Cloudflare Pages project `clash-md`. Publish a production build:

```sh
npm run deploy
```

This builds the site, runs `scripts/check-leaks.mjs` on the build and on the
commits not yet pushed, and uploads to Cloudflare Pages only when the check
passes. A push to GitHub does not update the Cloudflare deployment. Legacy
`/hako` and `/zh/hako` links redirect to `/core` and `/zh/core` through
`docs/public/_redirects`.

The check blocks home-directory paths, credentials, AI attribution trailers,
commits by anyone other than `The Clash Authors` (or Dependabot), and the
private words listed in `~/.config/clash-md/leak-words.txt` or in the file
named by `CLASH_LEAK_WORDS`. That list stays outside the repository. To run the
same check before every push:

```sh
git config core.hooksPath scripts/hooks
```

## Content

- `docs/guide/` — product documentation
- `docs/privacy.md` — canonical Privacy Policy
- `docs/terms.md` — canonical supplementary Terms of Use

English pages sit in `docs/`, Simplified Chinese in `docs/zh/`, Japanese in
`docs/ja/`, and Russian in `docs/ru/`, with the same file names in each.

### Japanese and Russian pages

These follow the English pages. After changing an English page, update the
matching page in both folders, then run:

```sh
node scripts/l10n.mjs fix
node scripts/l10n.mjs check
```

`fix` points links, screenshots, and example modules at the page's language and
pins each heading to its English anchor. `check` lists pages that are missing or
whose headings, links, code, tables, or settings differ from English. It always
reports the example log line in `guide/modules.md`, the diagram in
`guide/proxy-chain.md`, the links to the English legal text, and two protocol
rows in the Russian `transport.md`; those are intended.

Navigation labels, search text, and the locale list are in
`docs/.vitepress/locales.ts`. Field notes for the configuration index are in
`docs/.vitepress/data/config-field-notes.<locale>.json`. The English Privacy
Policy and Terms of Use prevail over the translations.

## Product screenshots

Run `node scripts/refresh-store-screenshots.mjs` on macOS to rebuild the
1.0.22 iPhone, iPad, and Mac screenshots (December 2026), device frames, and
homepage compositions. This requires Swift/AppKit and `cwebp`, and two environment
variables; the script exits with an error if either is unset:

- `HAKO_RELEASE_CANDIDATES`: the directory containing `store-shots-ios-20261221`,
  `store-shots-ipad-20261221`, and `store-shots-macos-20261220`, each with
  `en-US` and `zh-Hans` folders. The iPhone and Mac folders also hold the
  website-only shots in `website/<locale>/` (`modules.png`,
  `06-activity-connections.png`).
- `HAKO_STORE_ASSETS`: the directory with the Apple product bezels and the
  original tvOS screenshots.

English pages use `en-US` screenshots, Chinese pages `zh-Hans`, Japanese pages
`ja`, and Russian pages `ru`. Set `LOCALES=ja,ru` to rebuild only some languages.
Japanese and Russian pages show the English image where no translated shot
exists: Apple TV, the guide steps except UDP Fallback, and the website-only shots.
The iPhone, iPad, and Mac galleries show Home, Profiles, Proxies, Rules, and More;
the iPhone gallery adds Modules, and the Mac gallery adds Activity.
The tvOS gallery omits the legacy About capture, which contains retired branding.
WebP outputs are generated at display-appropriate sizes; the original captures
remain in the release archive.

The step images in the guide (`connect-*`, `chain-*`, and `udp-*` in
`docs/public/screenshots/guide/`) come from `scripts/compose-guide-steps.py`; its
header lists the shots it reads.

## Source repositories

- [Clash client](https://github.com/ProjectClash/Clash-Client)
- [Clash Core](https://github.com/ProjectClash/Clash)

## License

The website source code is available under the [MIT License](LICENSE).
`docs/privacy.md` and `docs/terms.md` are legal notices and are not licensed as
software under the MIT License.

## Configuration reference maintenance

`npm run docs:config-sync` rebuilds the field index from the reviewed inputs in
`docs/.vitepress/data/config-field-audit.json` and `tun-reference.json`. Update
those inputs after checking a fixed core revision; do not infer behavior from
a separate SDK lock or from field names alone. Source audit revision, SDK lock
revision, and shipped-build verification are recorded separately. Container
entries do not enumerate every nested protocol parameter.

The navigation follows the 13 main sections of the mihomo reference. Protocol
recipes live in `guide/config/outbound/` under each language; keep all four
languages and their sidebar entries in sync. Examples must include
required fields, distinguish complete profiles from node-level fragments, and
use illustrative credentials only. Check examples against the pinned parser and
its constructors, not just upstream documentation or option-struct names.
The September 2026 expansion compares Meta-Docs revision
`e52690240f2e4a70de75002c6cf87e2e7921d29c` with the source audit revision above.
YAML or constructor validation does not establish server or device connectivity.

The September 24 protocol update checks the outbound type list and EasyTier
against public Hako SDK `v1.19.31-hako.1`, revision
`7ea70d15bf8b67257928efe45c12f16d4ffc9f61`. It is separate from the 185-entry
field audit above. Keep the EasyTier platform restriction, DNS notes, protocol
count, sidebar links, and all language versions in sync; the mobile SDK accepts
EasyTier only as a REJECT placeholder.

Public documentation calls this historical build “snapshot 7ea70d1” under the
Clash Core brand. The original tag above is retained as an audit record, not
renamed or presented as a release in the new repository. Preserve the pinned
audit revisions when changing product names. The new source repositories are
`ProjectClash/Clash-Client` and `ProjectClash/Clash`.
