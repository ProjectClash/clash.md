#!/usr/bin/env node
// Stops a push or a deploy that would publish home-directory paths, private
// words, credentials, AI attribution trailers, or commits by anyone other than
// the project's authors.
//
//   node scripts/check-leaks.mjs               unpushed commits and HEAD's tree
//   node scripts/check-leaks.mjs --dist DIR    the same, plus every file in DIR
//   node scripts/check-leaks.mjs --pre-push    pre-push hook (reads refs from stdin)
//
// Private words (names, e-mail addresses, internal account, directory, and
// repository names) are read from a file outside the repository, one per line,
// so that this script never publishes them: $CLASH_LEAK_WORDS, or
// ~/.config/clash-md/leak-words.txt. Lines starting with # are ignored.

import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, relative } from 'node:path'

const ALLOWED_AUTHORS = new Set([
  'The Clash Authors <TokenPLS@users.noreply.github.com>',
  'dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>',
])
const ALLOWED_COMMITTERS = new Set([
  'The Clash Authors <TokenPLS@users.noreply.github.com>',
  'GitHub <noreply@github.com>',
])

// Some patterns are split into concatenated strings so this file does not match itself.
const GENERIC = [
  ['home-directory path', /(?:\/Users|\/home)\/(?!Shared\/)[A-Za-z0-9._-]+\//g],
  ['Windows user path', /[A-Za-z]:\\Users\\[^\\\s]+\\/gi],
  ['AI attribution trailer', new RegExp('co-authored' + '-by:[^\\n]*(?:claude|anthropic)', 'gi')],
  ['AI session link', new RegExp('claude' + '-session:', 'gi')],
  ['AI generation note', new RegExp('generated with \\[?claude', 'gi')],
  ['Anthropic address', new RegExp('noreply@' + 'anthropic\\.com', 'gi')],
  ['private key', new RegExp('-----BEGIN [A-Z ]*PRIVATE ' + 'KEY-----', 'g')],
  ['GitHub token', /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{40,})/g],
  ['Anthropic API key', /\bsk-ant-[A-Za-z0-9_-]{20,}/g],
  ['OpenAI API key', /\bsk-(?:proj-)?[A-Za-z0-9_-]{32,}/g],
  ['AWS access key', /\bAKIA[0-9A-Z]{16}\b/g],
  ['Google API key', /\bAIza[0-9A-Za-z_-]{35}\b/g],
  ['Slack token', /\bxox[abprs]-[A-Za-z0-9-]{10,}/g],
  ['URL with a password or token', /https?:\/\/[^\s/:@]+:[^\s/@]{8,}@/g],
]
// Labels of the generic patterns that also run on binary files (image metadata, archives).
const BINARY_GENERIC = new Set(['home-directory path', 'Windows user path', 'private key', 'URL with a password or token'])
const SENSITIVE_NAME = /(?:^|\/)(?:\.env(?:\..*)?|\.dev\.vars|\.npmrc|id_(?:rsa|ecdsa|ed25519)|[^/]+\.(?:pem|p12|pfx|key|mobileprovision))$|(?:^|\/)\.wrangler\//

const args = process.argv.slice(2)
const distIndex = args.indexOf('--dist')
const dist = distIndex >= 0 ? args[distIndex + 1] : null
const prePush = args.includes('--pre-push')

const wordsFile = process.env.CLASH_LEAK_WORDS || join(homedir(), '.config/clash-md/leak-words.txt')
if (!existsSync(wordsFile)) {
  console.error(`check-leaks: private word list not found: ${wordsFile}`)
  console.error('Create it with one private word per line, or set CLASH_LEAK_WORDS to its path.')
  process.exit(2)
}
const escape = (word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const privateWords = readFileSync(wordsFile, 'utf8').split('\n').map((line) => line.trim())
  .filter((line) => line && !line.startsWith('#'))
  .map((word, index) => ({
    label: `private word #${index + 1} in the word list`,
    long: word.length >= 6,
    // Whole-word at the ends that are letters or digits, so 'name/' still matches 'name/sub'.
    regex: new RegExp(`${/^[A-Za-z0-9]/.test(word) ? '(?<![A-Za-z0-9])' : ''}${escape(word)}${/[A-Za-z0-9]$/.test(word) ? '(?![A-Za-z0-9])' : ''}`, 'gi'),
  }))

const findings = []
const report = (where, label) => findings.push(`${where}: ${label}`)

function lineOf(text, index) {
  let line = 1
  for (let i = text.indexOf('\n'); i !== -1 && i < index; i = text.indexOf('\n', i + 1)) line++
  return line
}

function scanText(where, text, binary) {
  const checks = [
    ...GENERIC.filter(([label]) => !binary || BINARY_GENERIC.has(label)),
    ...privateWords.filter((word) => !binary || word.long).map((word) => [word.label, word.regex]),
  ]
  for (const [label, regex] of checks) {
    regex.lastIndex = 0
    const match = regex.exec(text)
    if (match) report(binary ? where : `${where}:${lineOf(text, match.index)}`, label)
  }
}

function scanBuffer(where, buffer) {
  const binary = buffer.subarray(0, 8000).includes(0)
  scanText(where, buffer.toString(binary ? 'latin1' : 'utf8'), binary)
}

const git = (...gitArgs) => execFileSync('git', gitArgs, { encoding: 'utf8', maxBuffer: 1 << 28 })
const gitBuffer = (...gitArgs) => execFileSync('git', gitArgs, { maxBuffer: 1 << 28 })
const lines = (text) => text.split('\n').filter(Boolean)

function revList(range) {
  try {
    return lines(git('rev-list', ...range))
  } catch {
    return null
  }
}

function commitsToCheck() {
  if (prePush) {
    const zero = /^0+$/
    const commits = new Set()
    for (const line of lines(readFileSync(0, 'utf8'))) {
      const [, localSha, , remoteSha] = line.split(' ')
      if (!localSha || zero.test(localSha)) continue
      const listed = (!zero.test(remoteSha) && revList([`${remoteSha}..${localSha}`])) ||
        revList([localSha, '--not', '--remotes'])
      for (const commit of listed ?? []) commits.add(commit)
    }
    return [...commits]
  }
  return revList(['@{upstream}..HEAD']) ?? revList(['HEAD', '--not', '--remotes']) ?? []
}

const commits = commitsToCheck()
const trees = prePush ? commits : [...new Set([...commits, git('rev-parse', 'HEAD').trim()])]
const scannedBlobs = new Set()
let fileCount = 0

for (const commit of commits) {
  const short = commit.slice(0, 7)
  const [author, committer, message] = git('show', '-s', '--format=%an <%ae>%x00%cn <%ce>%x00%B', commit).split('\0')
  if (!ALLOWED_AUTHORS.has(author)) report(`commit ${short}`, 'author is not one of the allowed identities')
  if (!ALLOWED_COMMITTERS.has(committer)) report(`commit ${short}`, 'committer is not one of the allowed identities')
  scanText(`commit ${short} message`, message, false)
}

for (const commit of trees) {
  for (const entry of git('ls-tree', '-r', '-z', '--full-tree', commit).split('\0').filter(Boolean)) {
    const [meta, path] = entry.split('\t')
    const [, type, sha] = meta.split(' ')
    if (SENSITIVE_NAME.test(path)) report(`${commit.slice(0, 7)}:${path}`, 'sensitive file name')
    if (type !== 'blob' || scannedBlobs.has(sha)) continue
    scannedBlobs.add(sha)
    fileCount++
    scanBuffer(`${commit.slice(0, 7)}:${path}`, gitBuffer('cat-file', 'blob', sha))
  }
}

let distCount = 0
if (dist) {
  if (!existsSync(dist)) {
    console.error(`check-leaks: ${dist} does not exist; build the site first`)
    process.exit(2)
  }
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name)
      if (statSync(path).isDirectory()) {
        walk(path)
        continue
      }
      const where = `${dist}/${relative(dist, path)}`
      if (SENSITIVE_NAME.test(relative(dist, path))) report(where, 'sensitive file name')
      distCount++
      scanBuffer(where, readFileSync(path))
    }
  }
  walk(dist)
}

const summary = `${commits.length} commit(s), ${fileCount} file(s) in git` + (dist ? `, ${distCount} file(s) in ${dist}` : '')
if (findings.length) {
  console.error(`check-leaks: blocked. ${findings.length} finding(s) in ${summary}:`)
  for (const finding of findings) console.error(`  ${finding}`)
  process.exit(1)
}
console.log(`check-leaks: OK (${summary}; ${privateWords.length} private word(s) checked)`)
