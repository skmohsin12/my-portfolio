import { projects, sections } from '../data'
import Container from './Container'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const art = {
  soil: SoilArt,
  network: NetworkArt,
  card: CardArt,
  wave: WaveArt,
}

export default function Projects() {
  const heading = sections.projects
  const featured = projects.find((project) => project.featured)
  const rest = projects.filter((project) => !project.featured)
  const FeaturedArt = art[featured.visual]

  return (
    <section id="projects" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            index={heading.index}
            kicker={heading.kicker}
            title={heading.title}
            text={heading.text}
          />
        </Reveal>

        <Reveal className="mt-12 lg:mt-14">
          <article className="group overflow-hidden rounded-2xl border border-line bg-panel transition-colors duration-300 hover:border-copper/40 lg:grid lg:grid-cols-2">
            <div className="relative h-64 sm:h-80 lg:h-auto lg:min-h-[28rem]">
              <div className="absolute inset-0">
                <FeaturedArt />
              </div>
            </div>
            <div className="p-6 sm:p-8 lg:p-10">
              <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-copper uppercase">
                {featured.index} · Featured
              </p>
              <h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-cream sm:text-4xl">
                {featured.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-pretty text-cream-dim">{featured.summary}</p>
              <ul className="mt-6 space-y-3">
                {featured.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-cream-dim sm:text-[0.95rem]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <TagList items={featured.stack} />
            </div>
          </article>
        </Reveal>

        <div className="mt-4 grid gap-4 lg:mt-5 lg:grid-cols-3">
          {rest.map((project, index) => {
            const Visual = art[project.visual]
            return (
              <Reveal key={project.id} delay={index * 80} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel transition-colors duration-300 hover:border-copper/40">
                  <div className="relative h-44 shrink-0">
                    <Visual />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-copper uppercase">
                      {project.index} · {project.eyebrow}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-cream">{project.title}</h3>
                    <p className="mt-2 text-sm font-medium text-cream">{project.summary}</p>
                    <p className="mt-3 text-sm leading-relaxed text-pretty text-cream-dim">{project.body}</p>
                    <TagList items={project.stack} />
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

function TagList({ items }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-line bg-ink px-2.5 py-1 text-xs tracking-wide text-cream-dim">
          {item}
        </li>
      ))}
    </ul>
  )
}

function SoilArt() {
  return (
    <svg
      viewBox="0 0 640 480"
      className="block h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="640" height="480" fill="#1c1713" />
      <path d="M0 100c90 28 150-24 240 4s160 48 230 8 110-28 170 12v70H0Z" fill="#3a2b22" />
      <path d="M0 190c100 18 160-36 270-6s160 54 250 16 80-36 120 4v80H0Z" fill="#5c4030" />
      <path d="M0 280c80 26 170-18 260 12s160 36 240-4 90-24 140 18v80H0Z" fill="#8d5a34" />
      <path d="M0 360c110 12 180-28 290 6s150 36 230 4 70-16 120 18V480H0Z" fill="#c4843c" />
      <path d="M20 130c120 20 180-20 300 10" fill="none" stroke="#f3ecdf" strokeOpacity="0.28" strokeWidth="1.4" />
      <path d="M30 250c140 24 210-40 340 8s170 28 230-10" fill="none" stroke="#f3ecdf" strokeOpacity="0.22" strokeWidth="1.4" />
      <circle cx="478" cy="148" r="52" fill="none" stroke="#f3ecdf" strokeOpacity="0.3" />
      <circle cx="478" cy="148" r="4" fill="#f3ecdf" />
    </svg>
  )
}

function NetworkArt() {
  const nodes = [
    [48, 58],
    [140, 36],
    [230, 78],
    [330, 44],
    [78, 150],
    [168, 128],
    [258, 168],
    [348, 140],
    [200, 210],
  ]
  const links = [
    [0, 1],
    [1, 2],
    [2, 3],
    [0, 4],
    [4, 5],
    [5, 2],
    [5, 6],
    [6, 7],
    [5, 8],
    [6, 8],
    [1, 5],
  ]

  return (
    <svg viewBox="0 0 400 250" className="block h-full w-full bg-[#1c1713]" aria-hidden="true">
      {links.map(([from, to], index) => (
        <line
          key={index}
          x1={nodes[from][0]}
          y1={nodes[from][1]}
          x2={nodes[to][0]}
          y2={nodes[to][1]}
          stroke="#e2a04a"
          strokeOpacity="0.45"
        />
      ))}
      {nodes.map(([x, y], index) => (
        <circle key={index} cx={x} cy={y} r={index % 3 === 0 ? 6.5 : 3.5} fill={index % 3 === 0 ? '#e2a04a' : '#f3ecdf'} />
      ))}
    </svg>
  )
}

function CardArt() {
  return (
    <div className="flex h-full items-center justify-center bg-[#1c1713] px-6">
      <div className="w-full max-w-[230px] -rotate-6 rounded-2xl border border-cream/10 bg-[#2a241e] p-4 shadow-[0_24px_50px_-28px_rgba(0,0,0,0.85)] transition duration-700 group-hover:rotate-0">
        <div className="mb-4 h-1.5 w-14 rounded-full bg-copper" />
        <div className="flex gap-3">
          <div className="h-14 w-12 shrink-0 rounded-md bg-copper/25" />
          <div className="flex flex-1 flex-col justify-center gap-2">
            <div className="h-2 w-4/5 rounded-full bg-cream/85" />
            <div className="h-1.5 w-3/5 rounded-full bg-cream/30" />
            <div className="h-1.5 w-2/5 rounded-full bg-cream/20" />
          </div>
        </div>
        <div className="mt-4 space-y-2">
          <div className="h-1.5 rounded-full bg-cream/15" />
          <div className="h-1.5 w-11/12 rounded-full bg-cream/15" />
          <div className="h-1.5 w-2/3 rounded-full bg-cream/15" />
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div className="h-6 w-16 rounded-md bg-copper/75" />
          <div className="h-6 w-6 rounded-full border border-cream/20" />
        </div>
      </div>
    </div>
  )
}

function WaveArt() {
  const heights = [28, 52, 36, 74, 44, 66, 32, 58, 40, 80, 34, 62, 46, 70, 38, 54]

  return (
    <div className="flex h-full items-center justify-center gap-[6px] bg-[#1c1713] px-5">
      {heights.map((height, index) => (
        <span
          key={index}
          className="wave-bar block w-[5px] rounded-full bg-copper sm:w-[6px]"
          style={{ height: `${height}px`, animationDelay: `${index * 0.07}s` }}
        />
      ))}
    </div>
  )
}
