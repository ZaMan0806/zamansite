import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BackArrow, PostView, backClass } from '@/components/PostView'
import { getPost, getPosts, toHtml } from '@/lib/posts'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug)
  return { title: post?.title, description: post?.description }
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug)
  if (!post) notFound()

  return (
    <PostView
      back={
        <Link href="/" className={backClass}>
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
