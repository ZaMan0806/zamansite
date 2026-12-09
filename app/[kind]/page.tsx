import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { KINDS, getPosts, isKind } from '@/lib/posts'

type Props = { params: Promise<{ kind: string }> }

export function generateStaticParams() {
  return KINDS.map((kind) => ({ kind }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kind } = await params
  return { title: kind === 'diary' ? 'Diary' : 'Blog' }
}

export default async function ListPage({ params }: Props) {
  const { kind } = await params
  if (!isKind(kind)) notFound()
  const posts = getPosts(kind)

  return (
    <ul className="divide-y divide-text/10">
      {posts.map((post) => (
        <li key={post.slug} className="py-5 first:pt-0">
          <Link href={`/${kind}/${post.slug}`} className="group block">
            <time className="text-sm text-faint">{post.date}</time>
            <h2 className="text-lg font-semibold group-hover:underline underline-offset-4">
              {post.title}
            </h2>
            {post.description && <p className="text-muted">{post.description}</p>}
          </Link>
        </li>
      ))}
      {posts.length === 0 && <li className="text-muted">아직 글이 없습니다.</li>}
    </ul>
  )
}
