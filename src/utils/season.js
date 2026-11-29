export const SEASONS = ['winter', 'spring', 'summer', 'autumn']

export const SEASON_META = {
  winter: {
    id: 'winter',
    label: 'Winter',
    vibe: 'Frost & Snowfall',
    hint: 'Snowfall · Snowboard & Cocoa Stickmen',
    themeColorLight: '#edf6fa',
    themeColorDark: '#03111c'
  },
  spring: {
    id: 'spring',
    label: 'Spring',
    vibe: 'Cherry Blossoms',
    hint: 'Floating Petals · Blossom Breeze Stickmen',
    themeColorLight: '#f3faf6',
    themeColorDark: '#051614'
  },
  summer: {
    id: 'summer',
    label: 'Summer',
    vibe: 'Sunburst & Surf',
    hint: 'Golden Sun-Motes · Surf & Shades Stickmen',
    themeColorLight: '#f4f9fb',
    themeColorDark: '#041421'
  },
  autumn: {
    id: 'autumn',
    label: 'Autumn',
    vibe: 'Golden Leaves',
    hint: 'Falling Leaves · Harvest & Latte Stickmen',
    themeColorLight: '#fbf5ef',
    themeColorDark: '#121017'
  }
}

const SOUTH_PREFIXES = ['Australia/', 'Antarctica/']
const SOUTH_TIMEZONES = new Set([
  'Pacific/Auckland',
  'Pacific/Chatham',
  'Pacific/Fiji',
  'Pacific/Tahiti',
  'Pacific/Apia',
  'Pacific/Tongatapu',
  'Pacific/Noumea',
  'Pacific/Port_Moresby',
  'America/Argentina/Buenos_Aires',
  'America/Argentina/Cordoba',
  'America/Argentina/Mendoza',
  'America/Buenos_Aires',
  'America/Sao_Paulo',
  'America/Santiago',
  'America/Montevideo',
  'America/Asuncion',
  'America/La_Paz',
  'Africa/Johannesburg',
  'Africa/Windhoek',
  'Africa/Gaborone',
  'Africa/Maputo',
  'Africa/Harare',
  'Africa/Lusaka',
  'Indian/Mauritius',
  'Indian/Reunion',
  'Indian/Antananarivo'
])

export function getUserTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
  } catch {
    return 'UTC'
  }
}

export function detectHemisphere(timeZone = getUserTimeZone()) {
  if (!timeZone) return 'north'
  if (
    SOUTH_PREFIXES.some(prefix => timeZone.startsWith(prefix)) ||
    timeZone.startsWith('America/Argentina/') ||
    SOUTH_TIMEZONES.has(timeZone)
  ) {
    return 'south'
  }
  return 'north'
}

function flipSeason(season) {
  switch (season) {
    case 'winter':
      return 'summer'
    case 'summer':
      return 'winter'
    case 'spring':
      return 'autumn'
    case 'autumn':
    default:
      return 'spring'
  }
}

/**
 * Resolves the visitor's real-time season using their system Date/Time and
 * browser IANA timezone (inferring Northern vs. Southern Hemisphere).
 */
export function detectSystemSeason(date = new Date(), timeZone = getUserTimeZone()) {
  const month = date.getMonth() // 0 = Jan ... 11 = Dec
  let northSeason = 'autumn'
  if (month === 11 || month === 0 || month === 1) northSeason = 'winter'
  else if (month >= 2 && month <= 4) northSeason = 'spring'
  else if (month >= 5 && month <= 7) northSeason = 'summer'
  else northSeason = 'autumn'

  const hemisphere = detectHemisphere(timeZone)
  const season = hemisphere === 'south' ? flipSeason(northSeason) : northSeason

  let localDateLabel = ''
  try {
    localDateLabel = date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
  } catch {
    localDateLabel = `${month + 1}/${date.getDate()}`
  }

  return {
    season,
    hemisphere,
    timeZone,
    localDateLabel,
    hour: date.getHours()
  }
}
