import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Download, Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data'
import { useActiveSection } from '../hooks/useActiveSection'

export default function Navbar() {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(() => window.scrollY > 8)

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 8
      setScrolled((prev) => (prev === next ? prev : next))
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined

    const stopScroll = (event) => {
      if (event.target.closest('#mobile-nav')) return
      event.preventDefault()
    }

    document.addEventListener('wheel', stopScroll, { passive: false })
    document.addEventListener('touchmove', stopScroll, { passive: false })
    return () => {
      document.removeEventListener('wheel', stopScroll)
      document.removeEventListener('touchmove', stopScroll)
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined

    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }

    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const linkClass = (id) =>
    `relative text-sm transition-colors ${
      active === id ? 'text-cream' : 'text-mute hover:text-cream'
    }`

  return (
    <>
    <header className="fixed inset-x-0 top-0 z-[80]">
      <div
        className={`border-b transition-colors duration-300 ${
          open
            ? 'border-line bg-ink'
            : scrolled
              ? 'border-line bg-ink/80 backdrop-blur-xl'
              : 'border-transparent bg-ink/45 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
          <a href="#top" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-copper/40 bg-copper/10 font-display text-sm font-semibold text-cream">
              SM
            </span>
            <span className="hidden min-w-0 sm:block">
              <span className="block truncate text-sm font-semibold leading-none tracking-wide text-cream">
                Shaikh Mohsin
              </span>
              <span className="mt-1 hidden text-[11px] tracking-wide text-mute lg:block">
                {profile.role}
              </span>
            </span>
          </a>

          <nav className="hidden lg:block" aria-label="Sections">
            <ul className="flex items-center gap-7">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={linkClass(link.id)}
                    aria-current={active === link.id ? 'location' : undefined}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-1.5 left-0 h-px bg-copper transition-all duration-300 ${
                        active === link.id ? 'w-full' : 'w-0'
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            {/* Resume file lives at public/Shaikh_Mohsin_Resume.pdf */}
            <a
              href={profile.resumeUrl}
              download={profile.resumeFilename}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-copper px-3.5 text-sm font-semibold text-ink transition hover:bg-copper-2 active:translate-y-px sm:px-4"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Resume
            </a>
            <button
              type="button"
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line text-cream lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open
        ? createPortal(
            <div className="lg:hidden">
              <button
                type="button"
                className="fixed inset-0 top-16 z-[60] bg-black/55"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              />
              <nav
                id="mobile-nav"
                aria-label="Sections"
                className="menu-in fixed inset-x-0 top-16 z-[70] border-b border-line bg-ink/95 px-5 py-3 backdrop-blur-xl sm:px-8"
              >
                <ul className="flex flex-col">
                  {navLinks.map((link) => (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        className={`block rounded-xl px-3 py-3 text-base ${
                          active === link.id ? 'bg-copper/10 text-copper' : 'text-cream'
                        }`}
                        aria-current={active === link.id ? 'location' : undefined}
                        onClick={() => setOpen(false)}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>,
            document.body,
          )
        : null}
    </header>
    <div className="h-16" aria-hidden="true" />
    </>
  )
}
