import { useState } from 'react'
import { Check, Copy, MapPin, Phone } from 'lucide-react'
import { profile, sections } from '../data'
import Container from './Container'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const fieldClass =
  'w-full rounded-xl border border-line bg-ink px-4 py-3 text-base text-cream outline-none transition placeholder:text-mute/70 focus:border-copper'

export default function Contact() {
  const heading = sections.contact
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')
  const [copied, setCopied] = useState(false)

  function clearError(key) {
    setErrors((prev) => {
      if (!prev[key]) return prev
      return { ...prev, [key]: undefined }
    })
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
      setStatus('Could not copy automatically. Select the email address above.')
    }
  }

  function onSubmit(event) {
    event.preventDefault()
    const cleanName = name.trim().replace(/\s+/g, ' ')
    const cleanEmail = email.trim()
    const cleanMessage = message.trim()
    const next = {}

    if (!cleanName) next.name = 'Add your name so I know who is writing.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      next.email = 'That email does not look complete.'
    }
    if (cleanMessage.length < 8) next.message = 'A sentence is enough — tell me a little about the work.'

    setErrors(next)
    if (Object.keys(next).length) {
      setStatus('')
      const first = ['name', 'email', 'message'].find((key) => next[key])
      document.getElementById(`contact-${first}`)?.focus()
      return
    }

    const subject = encodeURIComponent(`Note from ${cleanName}`)
    const body = encodeURIComponent(`${cleanMessage}\n\nFrom: ${cleanName}\n${cleanEmail}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('Your email app should open with this note. If nothing happens, use the address above.')
  }

  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            index={heading.index}
            kicker={heading.kicker}
            title={heading.title}
            text={heading.text}
          />
        </Reveal>

        <div className="mt-12 grid items-start gap-10 lg:mt-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div>
              <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-copper uppercase">Email</p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-3 block font-display text-2xl leading-snug font-semibold break-words text-cream underline decoration-copper/35 decoration-1 underline-offset-[7px] hover:decoration-copper sm:text-3xl"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-copper hover:text-copper-2"
                aria-live="polite"
              >
                {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                {copied ? 'Copied' : 'Copy address'}
              </button>
            </div>
            <div className="mt-8">
              <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-copper uppercase">Phone</p>
              <a
                href={profile.phoneHref}
                className="mt-3 inline-flex items-center gap-2 text-xl text-cream hover:text-copper"
              >
                <Phone className="h-4 w-4 text-copper" aria-hidden="true" />
                {profile.phoneDisplay}
              </a>
            </div>
            <p className="mt-8 flex items-center gap-2 text-sm text-mute">
              <MapPin className="h-4 w-4 text-copper" aria-hidden="true" />
              Based in {profile.location}.
            </p>
          </Reveal>

          <Reveal delay={90}>
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-2xl border border-line bg-panel p-5 sm:p-8"
            >
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-cream">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  maxLength={120}
                  placeholder="Your name"
                  value={name}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  onChange={(event) => {
                    setName(event.target.value)
                    clearError('name')
                  }}
                  className={fieldClass}
                />
                {errors.name ? (
                  <p id="contact-name-error" className="mt-2 text-sm text-clay">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-cream">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={160}
                  placeholder="you@company.com"
                  value={email}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    clearError('email')
                  }}
                  className={fieldClass}
                />
                {errors.email ? (
                  <p id="contact-email-error" className="mt-2 text-sm text-clay">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-cream">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  maxLength={4000}
                  placeholder="What are you working on?"
                  value={message}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  onChange={(event) => {
                    setMessage(event.target.value)
                    clearError('message')
                  }}
                  className={`${fieldClass} min-h-36 resize-y`}
                />
                {errors.message ? (
                  <p id="contact-message-error" className="mt-2 text-sm text-clay">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-full bg-copper px-5 text-sm font-semibold text-ink transition hover:bg-copper-2 active:translate-y-px sm:w-auto"
              >
                Open email draft
              </button>
              {status ? (
                <p className="mt-4 text-sm leading-relaxed text-cream-dim" role="status">
                  {status}
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
