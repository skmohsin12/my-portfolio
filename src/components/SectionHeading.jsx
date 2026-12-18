export default function SectionHeading({ index, kicker, title, text }) {
  return (
    <div className="max-w-2xl">
      <p className="mb-4 flex items-center gap-3 text-[0.72rem] font-semibold tracking-[0.22em] text-copper uppercase">
        <span className="tabular-nums">{index}</span>
        <span className="h-px w-8 bg-copper/70" aria-hidden="true" />
        {kicker}
      </p>
      <h2 className="font-display text-[2.05rem] leading-[1.12] font-semibold tracking-[-0.02em] text-balance text-cream sm:text-5xl">
        {title}
      </h2>
      {text ? (
        <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-cream-dim sm:text-lg">
          {text}
        </p>
      ) : null}
    </div>
  )
}
