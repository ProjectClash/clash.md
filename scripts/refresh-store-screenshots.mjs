import { copyFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'

// Requires macOS/AppKit, Swift, cwebp, and the original Apple bezel assets.
for (const name of ['HAKO_RELEASE_CANDIDATES', 'HAKO_STORE_ASSETS']) {
  if (!process.env[name]) {
    console.error(`error: ${name} is not set (see README.md, Product screenshots)`)
    process.exit(2)
  }
}
const releaseRoot = process.env.HAKO_RELEASE_CANDIDATES
const output = 'docs/public/screenshots'
const temporary = mkdtempSync(join(tmpdir(), 'clash-store-shots-'))
// Capture dates of the 1.0.22 screenshots; keep in step with compose-apple-lockup.swift.
const shotDates = { ios: '20261221', ipad: '20261221', macos: '20261220' }
const mobileNames = ['01-home', '02-profiles', '03-proxies', '04-rules', '05-more']
const macNames = ['01-home-connected-rule-932mbps', '02-profiles-profile-a-b-c', '03-proxies-policy-groups', '04-rules-routing', '05-more-network-tools']

function webp(source, destination, width) {
  execFileSync('cwebp', ['-quiet', '-q', '88', '-m', '6', '-resize', String(width), '0', source, '-o', destination])
}

try {
  execFileSync('swift', ['scripts/compose-apple-lockup.swift'], {
    env: { ...process.env, HAKO_RELEASE_CANDIDATES: releaseRoot, HAKO_BEZEL_INTERMEDIATES: temporary },
    stdio: 'inherit'
  })
  // LOCALES=ja,ru rebuilds only those languages.
  const only = process.env.LOCALES?.split(',')
  for (const [locale, suffix] of [['en-US', 'en'], ['zh-Hans', 'zh'], ['ja', 'ja'], ['ru', 'ru']]) {
    if (only && !only.includes(suffix)) continue
    const mobileSuffix = suffix === 'en' ? '' : `-${suffix}`
    // The website-only shots exist in English and Chinese; other languages show the English ones.
    const websiteShots = ['en', 'zh'].includes(suffix)
    for (const [device, sourceFolder, width, bezelWidth] of [['iphone', 'ios', 645, 700], ['ipad', 'ipad', 1032, 1200]]) {
      const folder = `${output}/platforms/ios`
      mkdirSync(`${folder}/gallery`, { recursive: true })
      for (const [index, name] of mobileNames.entries()) {
        const destination = `${folder}/gallery/${device}${mobileSuffix}-0${index + 1}.webp`
        webp(`${releaseRoot}/store-shots-${sourceFolder}-${shotDates[sourceFolder]}/${locale}/${name}.png`, destination, width)
        if (index === 0) copyFileSync(destination, `${folder}/${device}-home${mobileSuffix}.webp`)
      }
      // The website-only shots sit in website/<locale>/ next to the store shots; 07 and 08 are older captures.
      if (device === 'iphone' && websiteShots) webp(`${releaseRoot}/store-shots-ios-${shotDates.ios}/website/${locale}/modules.png`, `${folder}/gallery/iphone${mobileSuffix}-06.webp`, width)
      webp(`${temporary}/device-${device}-${suffix}.png`, `${folder}/device-${device}${mobileSuffix}.webp`, bezelWidth)
    }
    const macFolder = `${output}/platforms/macos`
    for (const [index, name] of macNames.entries()) {
      const destination = `${macFolder}/gallery/${suffix}-0${index + 1}.webp`
      webp(`${releaseRoot}/store-shots-macos-${shotDates.macos}/${locale}/${name}.png`, destination, 1920)
      if (index === 0) copyFileSync(destination, `${macFolder}/home-${suffix}.webp`)
    }
    if (websiteShots) webp(`${releaseRoot}/store-shots-macos-${shotDates.macos}/website/${locale}/06-activity-connections.png`, `${macFolder}/gallery/${suffix}-06.webp`, 1920)
    webp(`${temporary}/device-mac-${suffix}.png`, `${macFolder}/device-mac-${suffix}.webp`, 2400)
    for (const mode of ['light', 'dark']) {
      webp(`${temporary}/apple-product-lockup-official-${mode}-${suffix}.png`, `${output}/hero/apple-product-lockup-official-${mode}${mobileSuffix}.webp`, 3460)
    }
  }
} finally {
  rmSync(temporary, { recursive: true, force: true })
}
