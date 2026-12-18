import { about } from '../data'
import Container from './Container'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading index={about.index} kicker={about.kicker} title={about.title} />
        </Reveal>
        <div className="mt-12 grid items-start gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="space-y-5 lg:col-span-7">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-base leading-relaxed text-pretty text-cream-dim sm:text-lg">
                {paragraph}
              </p>
            ))}
          </Reveal>

          <div className="space-y-5 lg:col-span-5">
            <Reveal delay={80}>
              <article className="rounded-2xl border border-line bg-panel p-6 sm:p-7">
                <h3 className="font-display text-2xl font-semibold text-cream">Education</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{about.education.school}</p>
                <ul className="mt-5 space-y-3">
                  {about.education.degrees.map((degree) => (
                    <li key={degree} className="border-l-2 border-copper pl-4 text-cream">
                      {degree}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
            <Reveal delay={140}>
              <article className="rounded-2xl border border-line bg-panel p-6 sm:p-7">
                <h3 className="font-display text-2xl font-semibold text-cream">How I tend to work</h3>
                <ol className="mt-5 space-y-5">
                  {about.principles.map((item, index) => (
                    <li key={item.title}>
                      <p className="text-[0.72rem] font-semibold tracking-[0.16em] text-copper uppercase">
                        0{index + 1}
                      </p>
                      <p className="mt-1 font-medium text-cream">{item.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-cream-dim">{item.text}</p>
                    </li>
                  ))}
                </ol>
              </article>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}
