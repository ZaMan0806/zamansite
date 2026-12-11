import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { getPost, isKind } from '@/lib/posts'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Link preview card (Discord, Slack, ...): kind top-left, date top-right, title bottom-left.
export default async function Image({ params }: { params: Promise<{ kind: string; slug: string }> }) {
  const { kind, slug } = await params
  const post = isKind(kind) ? getPost(kind, slug) : undefined
  // Literal paths so Vercel's file tracing bundles the fonts with the function.
  const [regular, semibold] = await Promise.all([
    readFile(join(process.cwd(), 'assets/Pretendard-Regular.otf')),
    readFile(join(process.cwd(), 'assets/Pretendard-SemiBold.otf')),
  ])

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#191919',
          fontFamily: 'Pretendard',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 34, color: '#8a8a8a' }}>
          <span>{kind === 'diary' ? 'Diary' : 'Blog'}</span>
          <span>{post?.date}</span>
        </div>
        <div style={{ display: 'flex', fontSize: 68, fontWeight: 600, lineHeight: 1.3, color: '#f2f2f2', wordBreak: 'keep-all' }}>
          {post?.title ?? 'ZaMan'}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Pretendard', data: regular, weight: 400 },
        { name: 'Pretendard', data: semibold, weight: 600 },
      ],
    },
  )
}
