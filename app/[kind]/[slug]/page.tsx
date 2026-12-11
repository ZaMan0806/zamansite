import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BackArrow, PostView, backClass } from '@/components/PostView'
import { toHtml } from '@/lib/markdown'
import { KINDS, getPost, getPosts, isKind } from '@/lib/posts'

type Props = { params: Promise<{ kind: string; slug: string }> }

export function generateStaticParams() {
  return KINDS.flatMap((kind) => getPosts(kind).map((p) => ({ kind, slug: p.slug })))
}

async function load(params: Props['params']) {
  const { kind, slug } = await params
  return isKind(kind) ? { kind, post: getPost(kind, slug) } : { kind, post: undefined }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { post } = await load(params)
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
    // Replaces the layout's openGraph as a whole, so siteName is repeated here.
    openGraph: {
      type: 'article',
      siteName: 'ZaMan',
      locale: 'ko_KR',
      title: post.title,
      description: post.description || undefined,
      publishedTime: post.date || undefined,
    },
  }
}

export default async function PostPage({ params }: Props) {
  const { kind, post } = await load(params)
  if (!post) notFound()

  return (
    <PostView
      back={
        <Link href={`/${kind}`} className={backClass}>
          <BackArrow />
          돌아가기
        </Link>
      }
      title={post.title}
      date={post.date}
      html={toHtml(post.content)}
    />
  )
}
