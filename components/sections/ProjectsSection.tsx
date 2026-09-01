import Image from 'next/image'
import { Reveal } from '@/components/sections/Reveal'
import { PROJECTS } from '@/lib/profile-data'

export function ProjectsSection() {
  return (
    <section id="projects" className="relative flex min-h-dvh w-full flex-col bg-veil">
      <div className="mx-auto flex w-full max-w-7xl grow flex-col justify-center px-gutter py-block">
        <Reveal as="h2" className="text-[1.8rem] font-bold text-text sm:text-[2.2rem]">
          Projects
        </Reveal>

        <div className="mt-stack grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <Reveal
              key={project.name}
              delay={i * 90}
              className="overflow-hidden rounded-xl border border-line"
            >
              <div className="relative aspect-[16/9] w-full bg-black/20">
                <Image
                  src={project.image}
                  alt={`${project.name} 배너`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[1.1rem] font-semibold text-text">{project.name}</h3>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-[0.8rem] text-accent hover:text-text"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden
                        className="h-4 w-4 shrink-0 fill-current"
                      >
                        <path d="M12 .5C5.73.5.75 5.48.75 11.75c0 5.02 3.26 9.28 7.78 10.78.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.11-3.17.69-3.84-1.34-3.84-1.34-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.72-1.53-2.53-.29-5.19-1.27-5.19-5.64 0-1.25.44-2.27 1.18-3.07-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.18 1.17.92-.26 1.9-.38 2.88-.39.98 0 1.96.13 2.88.39 2.2-1.49 3.17-1.17 3.17-1.17.63 1.59.24 2.76.12 3.05.74.8 1.18 1.82 1.18 3.07 0 4.38-2.66 5.34-5.2 5.63.41.36.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.66.79.55 4.51-1.51 7.77-5.76 7.77-10.78C23.25 5.48 18.27.5 12 .5Z" />
                      </svg>
                      view →
                    </a>
                  )}
                </div>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">{project.description}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-line px-2.5 py-1 text-[0.72rem] text-faint"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
