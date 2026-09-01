import { HANDLE, TAGLINE } from '@/lib/profile-data'

const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

/** The first screen: navigation in the corner, a scroll cue at the bottom,
 * and nothing else — the word gathering out of the particle field behind
 * this section is the actual subject. */
export function HeroSection() {
  return (
    <section className="relative flex min-h-dvh w-full flex-col overflow-hidden">
      <h1 className="sr-only">
        {HANDLE} — {TAGLINE}
      </h1>

      <header className="relative z-10 px-gutter pt-8">
        <nav aria-label="주요 섹션" className="flex justify-center sm:justify-start">
          <ul className="flex items-stretch gap-2 sm:gap-6">
            {NAV.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="block px-3 py-3 text-[0.85rem] font-medium text-text transition-colors duration-300 hover:text-accent"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <div className="grow" />

      <div className="relative z-10 flex flex-col items-center pb-10">
        <span className="animate-[drift_2.4s_ease-in-out_infinite] text-[0.75rem] uppercase tracking-[0.2em] text-muted">
          Scroll
        </span>
      </div>
    </section>
  )
}
