import { ArrowRight, Mail, Phone } from 'lucide-react'
import { focus, profile, ticker } from '../data'

export default function Hero() {
  return (
    <>
      <section id="top" className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-28">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[min(760px,90vw)] -translate-x-1/2 rounded-full bg-copper/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p
              className="rise mb-6 flex items-center gap-3 text-[0.72rem] font-semibold tracking-[0.24em] text-copper uppercase"
              style={{ animationDelay: '40ms' }}
            >
              <span className="h-px w-8 bg-copper" aria-hidden="true" />
              {profile.role}
            </p>
            <h1
              className="rise font-display text-[clamp(3.25rem,6vw+1.2rem,5.6rem)] leading-[0.95] font-semibold tracking-[-0.035em] text-cream"
              style={{ animationDelay: '110ms' }}
            >
              Shaikh
              <br />
              <span className="italic text-copper">Mohsin</span>
            </h1>
            <p
              className="rise mt-6 max-w-xl text-lg leading-relaxed text-pretty text-cream-dim sm:text-xl"
              style={{ animationDelay: '180ms' }}
            >
              I build web applications that still make sense after launch day — the interface, the API,
              and the data underneath.
            </p>
            <p
              className="rise mt-4 max-w-xl text-base leading-relaxed text-mute"
              style={{ animationDelay: '230ms' }}
            >
              More than five years of this. Most recently at MJB Technology Solutions, with earlier
              roles at Rysun Labs and Umitas Technologies.
            </p>
            <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: '280ms' }}>
              <a
                href="#projects"
                className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-copper px-5 text-sm font-semibold text-ink transition hover:bg-copper-2 active:translate-y-px"
              >
                Selected work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-line px-5 text-sm font-semibold text-cream transition hover:border-copper/60 hover:bg-cream/5 active:translate-y-px"
              >
                Contact
              </a>
            </div>
            <div
              className="rise mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-cream-dim"
              style={{ animationDelay: '340ms' }}
            >
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 break-all hover:text-copper">
                <Mail className="h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
                {profile.email}
              </a>
              <a href={profile.phoneHref} className="inline-flex items-center gap-2 hover:text-copper">
                <Phone className="h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
                {profile.phoneDisplay}
              </a>
              <span className="inline-flex items-center">{profile.location}</span>
            </div>
          </div>

          <aside
            className="rise relative overflow-hidden rounded-2xl border border-line bg-panel p-6 sm:p-8"
            style={{ animationDelay: '200ms' }}
          >
            <div
              className="spin-slow pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full border border-dashed border-copper/35"
              aria-hidden="true"
            />
            <div className="relative">
              <div className="flex items-center justify-between gap-4 text-[11px] font-semibold tracking-[0.18em] text-mute uppercase">
                <span>In practice</span>
                <span className="text-copper">2021 — 2026</span>
              </div>
              <p className="mt-6 font-display text-3xl leading-tight font-semibold text-cream sm:text-4xl">
                What I usually <span className="italic text-copper">own</span>
              </p>
              <ul className="mt-6 space-y-3">
                {focus.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-cream sm:text-base">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-copper" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-line pt-6">
                <div>
                  <p className="font-display text-4xl font-semibold text-cream">5+</p>
                  <p className="mt-1 text-xs tracking-[0.14em] text-mute uppercase">Years building</p>
                </div>
                <div>
                  <p className="font-display text-4xl font-semibold text-cream">3</p>
                  <p className="mt-1 text-xs tracking-[0.14em] text-mute uppercase">Product teams</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <div className="ticker-wrap overflow-hidden border-y border-line bg-ink-2" aria-hidden="true">
        <div className="ticker flex py-4">
          <TickerRow />
          <TickerRow copy />
        </div>
      </div>
    </>
  )
}

function TickerRow({ copy = false }) {
  return (
    <div className={`flex shrink-0 ${copy ? 'ticker-copy' : ''}`}>
      {ticker.map((item) => (
        <span key={`${copy ? 'b' : 'a'}-${item}`} className="flex items-center">
          <span className="px-5 text-sm tracking-wide whitespace-nowrap text-cream-dim">{item}</span>
          <span className="text-copper/80">/</span>
        </span>
      ))}
    </div>
  )
}
