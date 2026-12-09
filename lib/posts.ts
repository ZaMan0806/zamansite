import fs from 'node:fs'
import path from 'node:path'
import { marked } from 'marked'

const CONTENT_DIR = path.join(process.cwd(), 'content')

// Each kind is a tab, a URL prefix (/blog, /diary) and a folder under content/.
export const KINDS = ['blog', 'diary'] as const
export type Kind = (typeof KINDS)[number]
export const isKind = (s: string): s is Kind => (KINDS as readonly string[]).includes(s)

export type Post = {
  slug: string
  title: string
  date: string
  description: string
  content: string
}

// shortcut: frontmatter is flat `key: value` lines only; switch to gray-matter if you need lists/nesting.
function parse(slug: string, raw: string): Post {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  const meta: Record<string, string> = {}
  for (const line of match?.[1].split(/\r?\n/) ?? []) {
    const i = line.indexOf(':')
    if (i < 1) continue
    const value = line.slice(i + 1).trim()
    meta[line.slice(0, i).trim()] = /^".*"$/.test(value) ? JSON.parse(value) : value.replace(/^'|'$/g, '')
  }
  return {
    slug,
    title: meta.title ?? slug,
    date: meta.date ?? '',
    description: meta.description ?? '',
    content: match ? raw.slice(match[0].length) : raw,
  }
}

export function getPosts(kind: Kind): Post[] {
  const dir = path.join(CONTENT_DIR, kind)
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => parse(f.replace(/\.md$/, ''), fs.readFileSync(path.join(dir, f), 'utf8')))
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function getPost(kind: Kind, slug: string): Post | undefined {
  return getPosts(kind).find((p) => p.slug === slug)
}

// Markdown is authored only by the site owner, so rendering raw HTML is fine.
export const toHtml = (md: string) => marked.parse(md, { async: false })
