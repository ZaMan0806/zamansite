'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { marked } from 'marked'
import { BackArrow, PostView, backClass } from '@/components/PostView'

const STORAGE_KEY = 'write-draft'

type Draft = { kind: 'blog' | 'diary'; slug: string; title: string; date: string; description: string; body: string }

const fresh = (): Draft => ({
  kind: 'blog',
  slug: '',
  title: '',
  date: new Date().toLocaleDateString('sv-SE'),
  description: '',
  body: '',
})

function load(): Draft {
  try {
    return { ...fresh(), ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') }
  } catch {
    return fresh()
  }
}

const field =
  'w-full rounded-md border border-text/15 bg-transparent px-3 py-2 outline-none focus:border-text/40'

// Client-only so the draft can be read from localStorage on first render.
export const Editor = dynamic(() => Promise.resolve(EditorInner), { ssr: false })

function EditorInner() {
  const [draft, setDraft] = useState(load)
  const [copied, setCopied] = useState(false)
  const [preview, setPreview] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft))
  }, [draft])

  const set = (key: keyof Draft) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setDraft((d) => ({ ...d, [key]: e.target.value }))

  const markdown = `---\ntitle: ${JSON.stringify(draft.title)}\ndate: ${draft.date}\ndescription: ${JSON.stringify(draft.description)}\n---\n\n${draft.body}\n`

  async function copy() {
    await navigator.clipboard.writeText(markdown)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  function download() {
    const url = URL.createObjectURL(new Blob([markdown], { type: 'text/markdown' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `${draft.slug || 'untitled'}.md`
    a.click()
    URL.revokeObjectURL(url)
  }

  function reset() {
    if (confirm('작성 중인 내용을 모두 지울까요?')) {
      setDraft(fresh())
    }
  }

  function togglePreview(on: boolean) {
    setPreview(on)
    window.scrollTo(0, 0)
  }

  if (preview) {
    return (
      <PostView
        back={
          <button onClick={() => togglePreview(false)} className={backClass}>
            <BackArrow />
            편집으로
          </button>
        }
        title={draft.title}
        date={draft.date}
        html={marked.parse(draft.body, { async: false })}
      />
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm text-muted">
          분류
          <select className={field + ' text-text'} value={draft.kind} onChange={set('kind')}>
            <option value="blog">Blog</option>
            <option value="diary">Diary</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm text-muted">
          날짜
          <input type="date" className={field + ' text-text'} value={draft.date} onChange={set('date')} />
        </label>
        <label className="flex flex-col gap-1 text-sm text-muted">
          제목
          <input className={field + ' text-text'} value={draft.title} onChange={set('title')} />
        </label>
        <label className="flex flex-col gap-1 text-sm text-muted">
          파일명 (주소)
          <input
            className={field + ' text-text'}
            value={draft.slug}
            onChange={set('slug')}
            placeholder={`my-post → content/${draft.kind}/my-post.md`}
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-muted sm:col-span-2">
          한 줄 요약
          <input className={field + ' text-text'} value={draft.description} onChange={set('description')} />
        </label>
      </div>

      <label className="flex flex-col gap-1 text-sm text-muted">
        본문 (마크다운)
        <textarea
          className={field + ' min-h-[60vh] resize-y font-mono text-sm leading-relaxed text-text'}
          value={draft.body}
          onChange={set('body')}
        />
      </label>

      <div className="flex gap-2 text-sm">
        <button onClick={() => togglePreview(true)} className="rounded-md border border-text/15 px-4 py-2">
          미리보기
        </button>
        <button onClick={copy} className="rounded-md bg-text px-4 py-2 font-semibold text-bg">
          {copied ? '복사됨' : '마크다운 복사'}
        </button>
        <button onClick={download} className="rounded-md border border-text/15 px-4 py-2">
          .md 다운로드
        </button>
        <button onClick={reset} className="ml-auto rounded-md px-4 py-2 text-muted hover:text-text">
          초기화
        </button>
      </div>
    </div>
  )
}
