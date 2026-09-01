import { Reveal } from '@/components/sections/Reveal'
import { SKILLS } from '@/lib/profile-data'

export function SkillsSection() {
  return (
    <section id="skills" className="relative flex min-h-dvh w-full flex-col bg-veil">
      <div className="mx-auto flex w-full max-w-7xl grow flex-col justify-center px-gutter py-block">
        <Reveal as="h2" className="text-[1.8rem] font-bold text-text sm:text-[2.2rem]">
          Skills
        </Reveal>

        <div className="mt-stack grid grid-cols-1 gap-8 sm:grid-cols-3">
          {SKILLS.map((group, i) => (
            <Reveal key={group.category} delay={i * 90}>
              <h3 className="text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-accent">
                {group.category}
              </h3>
              <p className="mt-1.5 text-[0.85rem] text-faint">{group.description}</p>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="text-[0.9rem] text-text">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
