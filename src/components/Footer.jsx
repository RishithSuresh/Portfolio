import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data/site'
import { SEASON_META } from '../utils/season'
import { useTheme } from './ThemeProvider'
import SectionStickman from './SectionStickman'

export default function Footer() {
  const { season, seasonMode, seasonInfo } = useTheme()
  const seasonLabel = SEASON_META[season]?.label || 'Autumn'

  return (
    <footer className="footer">
      <SectionStickman variant="meditator" className="stickman-footer-meditator" width={40} height={38} />
      <a className="brand" href="#top">
        {profile.shortName}
        <span>✳</span>
      </a>
      <span>
        {seasonLabel} edition · {seasonMode === 'auto' ? `Auto (${seasonInfo.localDateLabel})` : 'Manual'}
      </span>
      <div>
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#top">
          Back to top <ArrowUpRight size={14} />
        </a>
      </div>
      <SectionStickman variant="waver" className="stickman-footer-waver" width={36} height={42} />
    </footer>
  )
}
