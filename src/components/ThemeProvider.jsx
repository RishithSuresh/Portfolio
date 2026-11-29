import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { SEASON_META, SEASONS, detectSystemSeason } from '../utils/season'

const THEME_STORAGE_KEY = 'portfolio-theme'
const SEASON_STORAGE_KEY = 'portfolio-season'

const getInitialTheme = () => {
  if (typeof window === 'undefined') return 'light'
  try {
    const attr = document.documentElement.dataset.theme
    if (attr === 'dark' || attr === 'light') return attr
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'dark' || saved === 'light') return saved
    if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) return 'dark'
  } catch {
    // Ignore storage errors
  }
  return 'light'
}

const getInitialSeasonMode = () => {
  if (typeof window === 'undefined') return 'auto'
  try {
    const saved = window.localStorage.getItem(SEASON_STORAGE_KEY)
    if (saved === 'auto' || SEASONS.includes(saved)) return saved
  } catch {
    // Ignore storage errors
  }
  return 'auto'
}

const ThemeContext = createContext({
  theme: 'light',
  setTheme: () => {},
  toggleTheme: () => {},
  season: 'autumn',
  seasonMode: 'auto',
  seasonInfo: { season: 'autumn', hemisphere: 'north', timeZone: 'UTC', localDateLabel: '' },
  setSeasonMode: () => {},
  cycleSeason: () => {}
})

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(getInitialTheme)
  const [seasonMode, setSeasonModeState] = useState(getInitialSeasonMode)
  const [systemInfo, setSystemInfo] = useState(() => detectSystemSeason())

  const season = seasonMode === 'auto' ? systemInfo.season : seasonMode

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.dataset.season = season

    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      const sMeta = SEASON_META[season] || SEASON_META.autumn
      meta.setAttribute('content', theme === 'dark' ? sMeta.themeColorDark : sMeta.themeColorLight)
    }
  }, [theme, season])

  // Re-check system clock periodically so auto season stays accurate across midnight
  useEffect(() => {
    const refresh = () => setSystemInfo(detectSystemSeason())
    refresh()
    const timer = window.setInterval(refresh, 60000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)')
    if (!mq) return
    const onChange = e => {
      try {
        const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
        if (!saved) setThemeState(e.matches ? 'dark' : 'light')
      } catch {
        // Ignore storage errors
      }
    }
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])

  const setTheme = useCallback(next => {
    const resolved = next === 'dark' ? 'dark' : 'light'
    setThemeState(resolved)
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, resolved)
    } catch {
      // Ignore storage errors
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setThemeState(prev => {
      const next = prev === 'dark' ? 'light' : 'dark'
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next)
      } catch {
        // Ignore storage errors
      }
      return next
    })
  }, [])

  const setSeasonMode = useCallback(next => {
    const resolved = next === 'auto' || SEASONS.includes(next) ? next : 'auto'
    setSeasonModeState(resolved)
    try {
      window.localStorage.setItem(SEASON_STORAGE_KEY, resolved)
    } catch {
      // Ignore storage errors
    }
  }, [])

  const cycleSeason = useCallback(() => {
    const order = ['auto', ...SEASONS]
    setSeasonModeState(prev => {
      const idx = order.indexOf(prev)
      const next = order[(idx + 1) % order.length]
      try {
        window.localStorage.setItem(SEASON_STORAGE_KEY, next)
      } catch {
        // Ignore storage errors
      }
      return next
    })
  }, [])

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      season,
      seasonMode,
      seasonInfo: systemInfo,
      setSeasonMode,
      cycleSeason
    }),
    [theme, setTheme, toggleTheme, season, seasonMode, systemInfo, setSeasonMode, cycleSeason]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}
