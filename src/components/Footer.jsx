import { profile } from '../data'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-xl font-semibold text-cream">{profile.name}</p>
          <p className="mt-1 text-sm text-mute">
            {profile.role} · {profile.location}
          </p>
          <p className="mt-2 text-xs text-mute">© {year} {profile.name}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <a href={`mailto:${profile.email}`} className="text-cream-dim hover:text-copper">
            Email
          </a>
          <a href={profile.phoneHref} className="text-cream-dim hover:text-copper">
            Phone
          </a>
          <a
            href={profile.resumeUrl}
            download={profile.resumeFilename}
            className="text-cream-dim hover:text-copper"
          >
            Resume
          </a>
          <a href="#top" className="text-cream-dim hover:text-copper">
            Back to top
          </a>
        </nav>
      </div>
    </footer>
  )
}
