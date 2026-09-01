import { Reveal } from '@/components/sections/Reveal'
import { EMAIL, SOCIAL_LINKS } from '@/lib/profile-data'

export function ContactSection() {
  return (
    <section id="contact" className="relative flex min-h-dvh w-full flex-col bg-veil">
      <div className="mx-auto flex w-full max-w-7xl grow flex-col justify-center px-gutter py-block text-center">
        <Reveal as="h2" className="text-[1.8rem] font-bold text-text sm:text-[2.2rem]">
          Contact
        </Reveal>

        <Reveal delay={80} className="mt-stack">
          <a
            href={`mailto:${EMAIL}`}
            className="text-[1.1rem] font-medium text-accent underline decoration-dotted hover:text-text"
          >
            {EMAIL}
          </a>
        </Reveal>

        <Reveal delay={160} className="mt-stack flex justify-center gap-6">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[0.9rem] text-muted underline decoration-dotted hover:text-text"
            >
              {link.label}
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
