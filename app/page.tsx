import Link from 'next/link'
import { getPosts } from '@/lib/posts'

export default function Page() {
  const posts = getPosts()

  return (
    <ul className="divide-y divide-text/10">
      {posts.map((post) => (
        <li key={post.slug} className="py-5 first:pt-0">
          <Link href={`/posts/${post.slug}`} className="group block">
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
