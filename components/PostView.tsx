// Shared by the post page and the /write preview so the preview matches the real post.

export const backClass =
  'group mb-8 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-text'

export function BackArrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-4 transition-transform group-hover:-translate-x-0.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  )
}

export function PostView({
  back,
  title,
  date,
  html,
}: {
  back: React.ReactNode
  title: string
  date: string
  html: string
}) {
  return (
    <article>
      {back}
      <header className="mb-10">
        <time className="text-sm text-faint">{date}</time>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">{title}</h1>
      </header>
      <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  )
}
