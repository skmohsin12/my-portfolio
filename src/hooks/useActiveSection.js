import { useEffect, useState } from 'react'
import { navLinks } from '../data'

function getActiveSection() {
  const marker = window.scrollY + 120
  let current = ''

  for (const link of navLinks) {
    const el = document.getElementById(link.id)
    if (!el) continue
    const top = el.getBoundingClientRect().top + window.scrollY
    if (top <= marker) current = link.id
  }

  return current
}

export function useActiveSection() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      const next = getActiveSection()
      setActive((prev) => (prev === next ? prev : next))
    }

    const frame = window.requestAnimationFrame(onScroll)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('hashchange', onScroll)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('hashchange', onScroll)
    }
  }, [])

  return active
}
