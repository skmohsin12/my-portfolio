import { experiences, sections } from '../data'
import Container from './Container'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Experience() {
  const heading = sections.experience

  return (
    <section id="experience" className="scroll-mt-24 border-y border-line bg-ink-2 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            index={heading.index}
            kicker={heading.kicker}
            title={heading.title}
            text={heading.text}
          />
        </Reveal>
        <div className="mt-12 space-y-4 lg:mt-14">
          {experiences.map((job, index) => (
            <Reveal key={job.company} delay={index * 80}>
              <article className="relative overflow-hidden rounded-2xl border border-line bg-panel p-6 sm:p-8 lg:grid lg:grid-cols-[13rem_1fr] lg:gap-10">
                <span className="absolute inset-y-0 left-0 w-0.5 bg-copper" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold tracking-wide text-copper">{job.dates}</p>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-cream sm:text-3xl">{job.role}</h3>
                  <p className="mt-1 text-base text-cream-dim">{job.company}</p>
                  {job.former ? <p className="mt-1 text-sm text-mute">{job.former}</p> : null}
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-pretty text-cream-dim">
                    {job.summary}
                  </p>
                  <ul className="mt-5 space-y-3">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-relaxed text-cream-dim sm:text-[0.95rem]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-sm tracking-wide text-mute">{job.stack}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
