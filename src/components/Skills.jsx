import { Cloud, Database, LayoutGrid, Workflow } from 'lucide-react'
import { sections, skillGroups } from '../data'
import Container from './Container'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const icons = {
  frontend: LayoutGrid,
  backend: Database,
  cloud: Cloud,
  ai: Workflow,
}

export default function Skills() {
  const heading = sections.skills

  return (
    <section id="skills" className="scroll-mt-24 border-y border-line bg-ink-2 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            index={heading.index}
            kicker={heading.kicker}
            title={heading.title}
            text={heading.text}
          />
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-14">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.icon]
            return (
              <Reveal key={group.id} delay={index * 70} className="h-full">
                <article className="h-full rounded-2xl border border-line bg-panel p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-copper/10 text-copper">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-cream">{group.title}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-pretty text-cream-dim sm:text-base">
                    {group.text}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line bg-ink px-3 py-1.5 text-sm text-cream"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
