import { Reveal } from '@/components/sections/Reveal'
import { BIO, NAME, TEAMS } from '@/lib/profile-data'

/** Who I am, laid over a 60%-black veil so the particle field keeps
 * drifting behind the text instead of competing with it. */
export function AboutSection() {
  const bioLines = BIO.split('\n')

  return (
    <section id="about" className="relative flex min-h-dvh w-full flex-col bg-veil">
      <div className="mx-auto flex w-full max-w-7xl grow flex-col justify-center px-gutter py-block">
        <Reveal as="h2" className="text-[1.8rem] font-bold text-text sm:text-[2.2rem]">
          About
        </Reveal>

        <Reveal delay={80} className="mt-stack">
          <p className="text-[1.05rem] font-semibold text-accent">{NAME}</p>
          {bioLines.map((line, i) =>
            line ? (
              <p key={i} className="mt-3 text-[0.95rem] leading-relaxed text-muted">
                {line}
              </p>
            ) : (
              <div key={i} className="h-3" />
            ),
          )}
        </Reveal>

        <Reveal delay={160} className="mt-stack">
          <ul className="space-y-5 border-t border-line pt-6">
            {TEAMS.map((team) => (
              <li key={team.name}>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                  <span className="w-32 shrink-0 text-[0.8rem] text-faint">{team.period}</span>
                  <span className="font-medium text-text">{team.name}</span>
                  <span className="text-[0.85rem] text-muted">{team.role}</span>
                </div>
                <p className="mt-1.5 text-[0.85rem] text-faint sm:ml-36">{team.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
