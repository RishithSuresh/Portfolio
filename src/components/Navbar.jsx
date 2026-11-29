import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  Menu,
  X,
  ArrowUpRight,
  Search,
  Sun,
  Moon,
  Snowflake,
  Flower2,
  Leaf,
  Sparkles,
  Check
} from 'lucide-react'
import { profile } from '../data/site'
import { SEASON_META, SEASONS } from '../utils/season'
import { useTheme } from './ThemeProvider'
import SectionStickman from './SectionStickman'

const links = [
  ['About', '#about'],
  ['Work', '#work'],
  ['Research', '#research'],
  ['Experience', '#experience'],
  ['Certificates', '#certifications'],
  ['Contact', '#contact']
]

const SEASON_ICONS = {
  winter: Snowflake,
  spring: Flower2,
  summer: Sun,
  autumn: Leaf
}

export default function Navbar({ onOpenSearch }) {
  const [open, setOpen] = useState(false)
  const [seasonOpen, setSeasonOpen] = useState(false)
  const seasonMenuRef = useRef(null)
  const { theme, toggleTheme, season, seasonMode, seasonInfo, setSeasonMode } = useTheme()
  const location = useLocation()
  const navigate = useNavigate()

  const ActiveSeasonIcon = SEASON_ICONS[season] || Leaf
  const activeSeasonMeta = SEASON_META[season] || SEASON_META.autumn

  useEffect(() => {
    if (!seasonOpen) return
    const onPointerDown = e => {
      if (!seasonMenuRef.current?.contains(e.target)) {
        setSeasonOpen(false)
      }
    }
    const onKeyDown = e => {
      if (e.key === 'Escape') setSeasonOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [seasonOpen])

  const go = id => {
    setOpen(false)
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 120)
    } else {
      document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="navbar-wrap">
      <header className="navbar">
        <Link className="brand" to="/" aria-label="Rishith home">
          {profile.shortName}
          <span>✳</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, id]) => (
            <a
              key={label}
              href={`/${id}`}
              onClick={e => {
                e.preventDefault()
                go(id)
              }}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="season-picker" ref={seasonMenuRef}>
            <button
              type="button"
              className="season-pill-btn"
              onClick={() => setSeasonOpen(v => !v)}
              aria-expanded={seasonOpen}
              aria-label={`Season theme: ${activeSeasonMeta.label} (${seasonMode === 'auto' ? 'Auto' : 'Manual'})`}
              title={`${activeSeasonMeta.label} · ${seasonMode === 'auto' ? `Auto (${seasonInfo.timeZone})` : 'Manual'} — Click to switch season`}
            >
              <ActiveSeasonIcon size={14} />
              <span className="season-pill-label">{activeSeasonMeta.label}</span>
              {seasonMode === 'auto' && <span className="season-auto-dot" aria-hidden="true" />}
            </button>

            {seasonOpen && (
              <div className="season-menu" role="menu" aria-label="Choose season theme">
                <div className="season-menu-head">
                  <span>SEASON ATMOSPHERE</span>
                  <small>
                    {seasonInfo.localDateLabel} · {seasonInfo.hemisphere === 'south' ? 'S. Hemisphere' : 'N. Hemisphere'}
                  </small>
                </div>

                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={seasonMode === 'auto'}
                  className={`season-menu-item ${seasonMode === 'auto' ? 'is-selected' : ''}`}
                  onClick={() => {
                    setSeasonMode('auto')
                    setSeasonOpen(false)
                  }}
                >
                  <span className="season-item-left">
                    <Sparkles size={14} />
                    <span>
                      <strong>Auto (System)</strong>
                      <small>{SEASON_META[seasonInfo.season].label} · {seasonInfo.timeZone}</small>
                    </span>
                  </span>
                  {seasonMode === 'auto' && <Check size={14} />}
                </button>

                <div className="season-menu-divider" />

                {SEASONS.map(s => {
                  const Icon = SEASON_ICONS[s]
                  const meta = SEASON_META[s]
                  const isSelected = seasonMode === s
                  return (
                    <button
                      type="button"
                      key={s}
                      role="menuitemradio"
                      aria-checked={isSelected}
                      className={`season-menu-item ${isSelected ? 'is-selected' : ''}`}
                      onClick={() => {
                        setSeasonMode(s)
                        setSeasonOpen(false)
                      }}
                    >
                      <span className="season-item-left">
                        <Icon size={14} />
                        <span>
                          <strong>{meta.label}</strong>
                          <small>{meta.vibe}</small>
                        </span>
                      </span>
                      {isSelected && <Check size={14} />}
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {onOpenSearch && (
            <button
              type="button"
              className="nav-search-btn"
              onClick={onOpenSearch}
              aria-label="Open command palette"
            >
              <Search size={14} />
              <span className="nav-search-label">Quick jump</span>
              <kbd>Ctrl K</kbd>
            </button>
          )}

          <div className="nav-cta-wrap">
            <SectionStickman variant="peeker" className="stickman-nav-peeker" width={26} height={26} />
            <a
              className="nav-cta"
              href="#contact"
              onClick={e => {
                e.preventDefault()
                go('#contact')
              }}
            >
              Let&apos;s talk <ArrowUpRight size={14} />
            </a>
          </div>

          <button
            type="button"
            className="icon-button mobile-menu-button"
            onClick={() => setOpen(v => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>

        {open && (
          <div className="mobile-nav">
            {links.map(([label, id]) => (
              <a
                key={label}
                href={`/${id}`}
                onClick={e => {
                  e.preventDefault()
                  go(id)
                }}
              >
                {label}
                <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        )}
      </header>
    </div>
  )
}
